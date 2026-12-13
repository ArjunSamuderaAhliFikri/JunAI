/** @format */

const express = require("express");
const router = express.Router();

const userRoutes = require("./user/user.routes");
const roleRoutes = require("./role/role.routes");
const meetwiseRoutes = require("./meetwise/meetwise.routes");
const reminderRoutes = require("./reminder/reminder.routes");
const followUpRoutes = require("./followUp/followUp.routes");
const taskRoutes = require("./task/task.routes");
const notificationRoutes = require("./notification/notification.routes");
const chatRoutes = require("./chat/chat.routes");
const audio2textRoutes = require("./audio2text/audio2text.routes");

const googleMeetRoutes = require("./google-meet/google-meet.routes");

const authRoutes = require("./auth/auth.routes");
const { authMiddleware } = require("../middleware/auth.middleware");

// Register resource routes
router.use("/users", authMiddleware, userRoutes);
router.use("/roles", authMiddleware, roleRoutes);
router.use("/documents", authMiddleware, meetwiseRoutes);
router.use("/reminders", authMiddleware, reminderRoutes);
router.use("/follow-ups", authMiddleware, followUpRoutes);
router.use("/tasks", authMiddleware, taskRoutes);
router.use("/notifications", authMiddleware, notificationRoutes);
router.use("/chats", authMiddleware, chatRoutes);
router.use("/audio2textjs", authMiddleware, audio2textRoutes);

router.use("/google-meet", googleMeetRoutes);

router.use("/auth", authRoutes);

// Health check endpoint
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
