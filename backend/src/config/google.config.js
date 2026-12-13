const { google } = require("googleapis");

const createOAuthClient = () => {
  const missingConfig = [
    "GOOGLE_CLIENT_ID",
    "GOOGLE_CLIENT_SECRET",
    "GOOGLE_REDIRECT_URI",
  ].filter((key) => !process.env[key]);

  if (missingConfig.length > 0) {
    throw new Error(
      `Missing Google OAuth configuration: ${missingConfig.join(", ")}`,
    );
  }

  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );
};

module.exports = { createOAuthClient };
