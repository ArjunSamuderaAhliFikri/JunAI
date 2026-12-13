/** @format */

const express = require("express");
const router = express.Router();
const reminderController = require("../../controllers/reminder/reminder.controller");
const { requireWorkspaceManager } = require("../../middleware/requireWorkspaceManager.middleware");

router.get("/", reminderController.getReminders);
router.get("/:id", reminderController.getReminderById);
router.post("/", requireWorkspaceManager, reminderController.createReminder);
router.put("/:id", reminderController.updateReminder);
router.delete("/:id", reminderController.deleteReminder);

module.exports = router;
