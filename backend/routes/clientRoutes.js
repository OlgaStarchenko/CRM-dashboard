import express from "express";
import { Client } from "../models/Client";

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
    const { name, phone, email } = req.body();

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

export default router;
