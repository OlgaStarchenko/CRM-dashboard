import express from "express";
import { Client } from "../models/Client.js";
import { Request } from "../models/Request.js";

const router = express.Router();
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find({
      userId: req.user._id,
    })
      .sort({ createdAt: -1 })
      .populate("clientId", "name phone email");

    res.json(requests);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка получения заявок",
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, description, status, clientId } = req.body;

    if (!title || !clientId) {
      return res.status(400).json({
        message: "Укажите название заявки и выберите клиента",
      });
    }
    const filter = {
      _id: clientId,
      userId: req.user._id,
    };
    const client = await Client.findOne(filter);

    if (!client) {
      return res.status(404).json({
        message: "Клиент не найден",
      });
    }

    const request = await Request.create({
      title,
      description,
      clientId,
      status,
      userId: req.user._id,
    });
    res.status(201).json(request);
  } catch (error) {
    console.error("Ошибка создания заявки:", error);

    res.status(500).json({
      message: "Ошибка создания заявки",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };
    const request = await Request.findOne(filter).populate(
      "clientId",
      "name phone email",
    );

    if (!request) {
      return res.status(404).json({
        message: "Заявка не найдена",
      });
    }
    res.json(request);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка получения заявки",
    });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };
    const { title, description, status } = req.body;

    const request = await Request.findOneAndUpdate(
      filter,
      { title, description, status },
      { new: true, runValidators: true },
    ).populate("clientId", "name phone email");

    if (!request) {
      return res.status(404).json({
        message: "Заявка не найдена",
      });
    }
    res.json(request);
  } catch (error) {
    res.status(500).json({
      message: "Ошибка редактирования заявки",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const filter = {
      _id: req.params.id,
      userId: req.user._id,
    };
    const request = await Request.findOneAndDelete(filter);

    if (!request) {
      return res.status(404).json({
        message: "Заявка не найдена",
      });
    }
    res.json({ message: "Заявка успешно удалена" });
  } catch (error) {
    res.status(500).json({
      message: "Ошибка удаления заявки",
    });
  }
});

export default router;
