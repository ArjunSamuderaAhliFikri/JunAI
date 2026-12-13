const express = require("express");

const router = express.Router();

const {
  authenticateGoogle,
  googleCallback,
  getAuthorizationUrl,
  getStatus,
  getSessions,
  createMeeting,
  summarizeSession,
} = require("../../controllers/google-meet/google-meet.controller");

const { authMiddleware } = require("../../middleware/auth.middleware");

// Memulai OAuth Google — harus login ke JunAI
router.get("/auth", authMiddleware, authenticateGoogle);
router.post("/auth/url", authMiddleware, getAuthorizationUrl);

// Callback Google — tidak menggunakan authMiddleware
router.get("/auth/callback", googleCallback);

router.get("/status", authMiddleware, getStatus);
router.get("/sessions", authMiddleware, getSessions);

// Membuat Google Meet — harus login ke JunAI
router.post("/create", authMiddleware, createMeeting);
router.post("/sessions/:sessionId/summarize", authMiddleware, summarizeSession);

module.exports = router;
