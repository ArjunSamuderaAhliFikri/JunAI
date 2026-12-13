/** @format */

const express = require("express");
const router = express.Router();
const notificationController = require("../../controllers/notification/notification.controller");
const { requireWorkspaceManager } = require("../../middleware/requireWorkspaceManager.middleware");

router.get("/", notificationController.getNotifications);
router.get("/unread-count/:userId", notificationController.getUnreadCount);
router.get("/:id", notificationController.getNotificationById);
router.post("/all-active", requireWorkspaceManager, notificationController.createNotificationForAllActiveUsers);
router.post("/", requireWorkspaceManager, notificationController.createNotification);
router.patch("/read-all", notificationController.markAllAsRead);
router.patch("/:id/read", notificationController.markAsRead);
router.delete("/:id", notificationController.deleteNotification);

module.exports = router;
