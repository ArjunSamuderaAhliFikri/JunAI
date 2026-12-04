require("dotenv").config();
const fs = require("fs");
const {
  summarizeMeetingController,
} = require("./src/controllers/gemini/summarizeMeeting.controller");

const req = {
  body: {
    sessionId: "session_1796044234040",
    title: "Brainstorming Aplikasi Cari Lomba",
    meetingTitle: "Brainstorming Aplikasi Cari Lomba",
  },
  file: {
    path: "D:\\Work\\JunAI\\backend\\uploads\\meetings\\sessions\\session_1796044234040\\meeting.wav",
  },
  query: {},
  headers: {},
};

const res = {
  statusCode: 200,
  status(code) {
    this.statusCode = code;
    return this;
  },
  json(payload) {
    console.log("HTTP", this.statusCode);
    console.log(JSON.stringify(payload, null, 2).slice(0, 3000));
    return this;
  },
  setHeader() {},
  download() {
    console.log("DOWNLOAD");
  },
};

summarizeMeetingController(req, res)
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("TEST ERROR:", error);
    process.exit(1);
  });
