import express from "express";
import { Client } from "../models/Client.js";
import { Request } from "../models/Request.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const clients = await Client.find({
      userId: req.user._id,
    });
    res.json(clients);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка получения клиента",
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        message: "Заполните имя и телефон",
      });
    }

    const client = await Client.create({
      name,
      phone,
      email,
      userId: req.user._id,
    });
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка создания клиента",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };

    const client = await Client.findOne(filter);

    if (!client) {
      return res.status(404).json({
        message: "Клиент не найден",
      });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка получения клиента",
    });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };

    const { name, phone, email } = req.body;

    const client = await Client.findOneAndUpdate(
      filter,
      { name, phone, email },
      { new: true, runValidators: true },
    );

    if (!client) {
      return res.status(404).json({
        message: "Клиент не найден",
      });
    }
    res.json(client);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка редактирования клиента",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };

    const existingRequest = await Request.findOne({
      clientId: req.params.id,
      userId: req.user._id,
    });

    if (existingRequest) {
      return res.status(400).json({
        message: "Нельзя удалить клиента, у которого есть заявки",
      });
    }
    const client = await Client.findOneAndDelete(filter);

    if (!client) {
      return res.status(404).json({
        message: "Клиент не найден",
      });
    }
    res.json({ message: "Клиент успешно удален" });
  } catch (error) {
    res.status(500).json({
      message: "Ошибка удаления клиента",
    });
  }
});

export default router;
