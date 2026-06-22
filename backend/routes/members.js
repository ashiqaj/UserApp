import express from "express";
import User from "../models/User.js";
import AuditLog from "../models/AuditLog.js";
import bcrypt from "bcryptjs";
import { verifyToken, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

const logAction = async (userId, action, resource) => {
  await AuditLog.create({ userId, action, resource });
};

router.get(
  "/",
  verifyToken,
  authorizeRoles("Admin", "Manager", "Member"),
  async (req, res) => {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  },
);

router.get(
  "/:id",
  verifyToken,
  authorizeRoles("Admin", "Manager"),
  async (req, res) => {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  },
);

router.post(
  "/",
  verifyToken,
  authorizeRoles("Admin", "Manager"),
  async (req, res) => {
    try {
      const { name, email, password, role, status } = req.body;

      if (req.user.role === "Manager" && role === "Admin") {
        return res
          .status(403)
          .json({
            message: "Managers are not allowed to create Admin accounts",
          });
      }

      const hashed = await bcrypt.hash(password || "defaultPass123", 10);
      const user = await User.create({
        name,
        email,
        password: hashed,
        role,
        status,
      });
      await logAction(req.user.id, `CREATED_MEMBER`, `Member ID: ${user._id}`);

      res.status(201).json(user);
    } catch (error) {
      if (error.code === 11000)
        return res.status(400).json({ message: "Email already in use" });
      res.status(500).json({ message: "Error creating member" });
    }
  },
);

router.put(
  "/:id",
  verifyToken,
  authorizeRoles("Admin", "Manager"),
  async (req, res) => {
    try {
      const targetUser = await User.findById(req.params.id);
      if (!targetUser)
        return res.status(404).json({ message: "User not found" });
      if (req.user.role === "Manager" && targetUser.role === "Admin") {
        return res.status(403).json({ message: "Managers cannot edit Admins" });
      }

      const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      ).select("-password");
      await logAction(
        req.user.id,
        `EDITED_MEMBER`,
        `Member ID: ${req.params.id}`,
      );
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: "Error updating member" });
    }
  },
);

router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  async (req, res) => {
    try {
      await User.findByIdAndDelete(req.params.id);
      await logAction(
        req.user.id,
        `DELETED_MEMBER`,
        `Member ID: ${req.params.id}`,
      );
      res.json({ message: "Member deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting member" });
    }
  },
);

export default router;
