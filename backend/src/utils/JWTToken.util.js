const jwt = require("jsonwebtoken");

const generateAccessToken = (payload) => {
  const token = jwt.sign(payload, process.env.ACCESS_TOKEN, {
    expiresIn: "1h",
  });

  return token;
};

const generateRefreshToken = (payload) => {
  const token = jwt.sign(payload, process.env.REFRESH_TOKEN, {
    expiresIn: "30d",
  });

  return token;
};

const verifyAccessToken = (token) => {
  try {
    const payload = jwt.verify(token, process.env.ACCESS_TOKEN);

    return { payload };
  } catch (error) {
    throw new Error(error);
  }
};

const verifyRefreshToken = (token) => {
  try {
    const payload = jwt.verify(token, process.env.REFRESH_TOKEN);

    return { payload };
  } catch (error) {
    throw new Error(error);
  }
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
