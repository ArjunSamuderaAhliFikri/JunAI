const { verifyAccessToken } = require("../utils/JWTToken.util");
const { sendError } = require("../utils/response.util");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;
    const accessToken = req.signedCookies?.accessToken || bearerToken;

    if (!accessToken) {
      return sendError(res, {
        message: "Unauthorized!",
        statusCode: 401,
      });
    }

    const { payload } = verifyAccessToken(accessToken);
    if (!payload) {
      return sendError(res, {
        message: "Unauthorized!",
        statusCode: 401,
      });
    }

    req.user = payload;
    next();
  } catch (error) {
    return sendError(res, {
      message: "Invalid or expired token!",
      statusCode: 401,
    });
  }
};

module.exports = { authMiddleware };
