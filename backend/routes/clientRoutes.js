import express from "express";
import { Client } from "../models/Client.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const clients = await Client.find();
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

    const client = await Client.create({ name, phone, email });
    res.status(201).json(client);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка создания клиента",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const client = await Client.findById(id);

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
    const id = req.params.id;
    const { name, phone, email } = req.body;

    const client = await Client.findByIdAndUpdate(
      id,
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
    const id = req.params.id;
    const client = await Client.findByIdAndDelete(id);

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
