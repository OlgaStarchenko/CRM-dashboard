import express from "express";
import { User } from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Заполните все поля",
      });
    }

    const normalizeEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail)) {
      return res.status(400).json({
        message: "Некорректный email",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Пароль должен содержать минимум 8 символов",
      });
    }
    const existingUser = await User.findOne({
      email: normalizeEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Пользователь уже существует",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: normalizeEmail,
      passwordHash,
    });
    res.status(201).json({
      id: user._id,
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    res.status(500).json({
      message: "Ошибка создания пользователя",
    });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Заполните все поля",
      });
    }

    const normalizeEmail = email.trim().toLowerCase();

    const user = await User.findOne({
      email: normalizeEmail,
    }).select("+passwordHash");

    if (!user) {
      return res.status(401).json({
        message: "Неверный email или пароль",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Неверный email или пароль",
      });
    }

    const token = jwt.sign(
      {
        sub: user._id.toString(),
      },
      process.env.JWT_SECRET,
      {
        algorithm: "HS256",
        expiresIn: "1h",
        issuer: "crm-api",
        audience: "crm-client",
      },
    );

    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Ошибка входа",
    });
  }
});

router.get("/me", authMiddleware, (req, res) => {
  res.json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  });
});

export default router;
