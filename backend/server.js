import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import clientRoutes from "./routes/clientRoutes.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());
app.use("/api/clients", clientRoutes);

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("mongodb connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server started: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
}

startServer();
