const express = require("express");
const {
  login,
  register,
  refreshAccessToken,
  logout,
} = require("../../controllers/auth/auth.controller");

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.post("/refresh-token", refreshAccessToken);
router.post("/logout", logout);

module.exports = router;
