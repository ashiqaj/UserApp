import express from "express";
import User from "../models/User.js";
import AuditLog from "../models/AuditLog.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAdmins = await User.countDocuments({ role: "Admin" });
    const totalManagers = await User.countDocuments({ role: "Manager" });
    const totalMembers = await User.countDocuments({ role: "Member" });

    const recentActivity = await AuditLog.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("userId", "name email");

    res.json({
      totalUsers,
      totalAdmins,
      totalManagers,
      totalMembers,
      recentActivity,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching dashboard stats" });
  }
});

export default router;
