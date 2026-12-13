const { asyncHandler } = require("../../middleware/asyncHandler.middleware");
const { sendSuccess, sendError } = require("../../utils/response.util");

const authService = require("../../services/auth/auth.service");
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require("../../utils/JWTToken.util");

const BASE_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "strict",
  signed: true,
  secure: process.env.NODE_ENV === "production",
};

const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const user = await authService.handleLogin({ username, password });

  const tokenPayload = {
    username: user.username,
    id: user.id,
    role: user.role_id,
  };

  const accessToken = generateAccessToken(tokenPayload);
  const refreshToken = generateRefreshToken(tokenPayload);

  res.cookie("refreshToken", refreshToken, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 hari
  });

  res.cookie("accessToken", accessToken, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: 60 * 60 * 1000, // 1 jam
  });

  return sendSuccess(res, {
    data: { user, accessToken, refreshToken },
    statusCode: 200,
    message: "Successfully logged in!",
  });
});

const register = asyncHandler(async (req, res) => {
  const {
    username,
    email,
    password,
    password_hash,
    role_id,
    status,
    phone_number,
    address,
  } = req.body;

  const newUser = await authService.handleRegister({
    username,
    email,
    password,
    password_hash,
    role_id,
    status,
    phone_number,
    address,
  });

  return sendSuccess(res, {
    data: newUser,
    statusCode: 201,
    message: `Successfully registered user ${username}`,
  });
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshToken = req.signedCookies?.refreshToken;

  if (!refreshToken) {
    return sendError(res, { message: "Unauthorized!", statusCode: 401 });
  }

  let payload;
  try {
    ({ payload } = verifyRefreshToken(refreshToken));
  } catch (error) {
    return sendError(res, {
      message: "Invalid or expired refresh token!",
      statusCode: 401,
    });
  }

  if (!payload) {
    return sendError(res, { message: "Unauthorized!", statusCode: 401 });
  }

  const accessToken = generateAccessToken({
    username: payload.username,
    id: payload.id,
    role: payload.role,
  });

  res.cookie("accessToken", accessToken, {
    ...BASE_COOKIE_OPTIONS,
    maxAge: 60 * 60 * 1000,
  });

  return sendSuccess(res, {
    data: { accessToken },
    statusCode: 200,
    message: "Successfully refreshed access token!",
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken", BASE_COOKIE_OPTIONS);
  res.clearCookie("refreshToken", BASE_COOKIE_OPTIONS);

  return sendSuccess(res, {
    data: null,
    statusCode: 200,
    message: "Successfully logged out!",
  });
});

module.exports = { login, register, refreshAccessToken, logout };
