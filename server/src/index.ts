import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/test", (req, res) => {
  res.json({ message: "MERN стек работает!" });
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "working",
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    time: new Date().toLocaleTimeString(),
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI || "")
  .then(() =>
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`)),
  )
  .catch((err) => console.log(err));
