import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User } from "../models/User.js";

export async function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;

  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Отсутствует токен",
    });
  }

  const token = auth.split(" ")[1];

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
      issuer: "crm-api",
      audience: "crm-client",
    });
  } catch (error) {
    return res.status(401).json({
      message: "Недействителен или просрочен токен",
    });
  }

  if (!mongoose.isObjectIdOrHexString(decoded.sub)) {
    return res.status(401).json({
      message: "Некорректный токен",
    });
  }

  try {
    const user = await User.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({
        message: "Пользователь не найден",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Ошибка сервера",
    });
  }
}
