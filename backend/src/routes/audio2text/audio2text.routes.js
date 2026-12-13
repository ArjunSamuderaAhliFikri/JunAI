/** @format */

const express = require("express");

const { audio2textUpload } = require("../../config/multer");
const audio2textController = require("../../controllers/audio2text/audio2text.controller");
const {
  transcribe,
} = require("../../controllers/audio2text/audioToText.controller");

const router = express.Router();

router.get("/health", audio2textController.health);
router.get("/models", audio2textController.getModels);
router.post(
  "/test",
  audio2textUpload.single("audioFile"),
  audio2textController.test,
);
router.post("/transcribe", audio2textUpload.single("audioFile"), transcribe);

module.exports = router;
