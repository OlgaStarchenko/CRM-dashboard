import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import clientRoutes from "./routes/clientRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { authMiddleware } from "./middlewares/authMiddleware.js";
dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET не настроен");
}

const app = express();

app.use(express.json());

app.use(cors());
app.use("/api/clients", authMiddleware, clientRoutes);
app.use("/api/requests", authMiddleware, requestRoutes);
app.use("/api/auth", authRoutes);

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("mongodb connected");

    app.listen(process.env.PORT, () => {
      console.log(`Server started: http://localhost:${process.env.PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);

    if (error.reason?.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error("Server:", address);
        console.error("Причина:", server.error?.message);
      }
    }
  }
}

startServer();
