import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authroutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/users", authRoutes);

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI not defined in .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI) 
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 4000, () => console.log("Server running"));
  })
  .catch(err => console.error("MongoDB connection error:", err));
