import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import User from "./models/User.js";

import authRoutes from "./routes/auth.js";
import memberRoutes from "./routes/members.js";
import dashboardRoutes from "./routes/dashboard.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected Successfully");

    const adminExists = await User.findOne({ email: "admin@test.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("password123", 10);
      await User.create({
        name: "Default Admin",
        email: "admin@test.com",
        password: hashedPassword,
        role: "Admin",
        status: true,
      });
      console.log("Seeded Default Admin: admin@test.com / password123");
    }
  })
  .catch((err) => console.error("Database connection failed:", err));

app.use("/auth", authRoutes);
app.use("/members", memberRoutes);
app.use("/dashboard", dashboardRoutes);

app.use((err, req, res, next) => {
  console.error("Critical Error:", err.stack);
  res.status(500).json({ message: "An unexpected server error occurred!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend securely running on port ${PORT}`);
});
