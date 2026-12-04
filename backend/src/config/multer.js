/** @format */

const fs = require("fs");
const path = require("path");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

// Dedicated storage for audio transcription tests so uploads do not overwrite
// each other and generated Whisper outputs stay in one folder.
const audio2textDirectory = path.resolve(
  process.cwd(),
  "uploads",
  "audio2text",
);

const audio2textStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    fs.mkdirSync(audio2textDirectory, { recursive: true });
    cb(null, audio2textDirectory);
  },
  filename: function (req, file, cb) {
    const extension = path.extname(file.originalname);
    cb(
      null,
      `audio-${Date.now()}-${Math.round(Math.random() * 1e6)}${extension}`,
    );
  },
});

const audio2textUpload = multer({
  storage: audio2textStorage,
  limits: { fileSize: 100 * 1024 * 1024 },
});

module.exports = { upload, audio2textUpload };
