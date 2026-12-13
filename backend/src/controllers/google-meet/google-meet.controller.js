/** @format */

const { asyncHandler } = require("../../middleware/asyncHandler.middleware");
const { sendError, sendSuccess } = require("../../utils/response.util");
const googleMeetService = require("../../services/google-meet/google-meet.service");
const {
  summarizeMeetingController,
} = require("../gemini/summarizeMeeting.controller");

const getFrontendRedirectUrl = (status) => {
  const frontendUrl = process.env.FRONTEND_URL || process.env.CORS_ORIGIN;
  if (!frontendUrl) {
    throw new Error("FRONTEND_URL or CORS_ORIGIN must be configured");
  }

  const redirectUrl = new URL(frontendUrl);
  redirectUrl.searchParams.set("googleMeet", status);
  return redirectUrl.toString();
};

const getAuthorizationUrl = asyncHandler(async (req, res) => {
  const authorizationUrl = await googleMeetService.createAuthorizationUrl(
    req.user.id,
  );

  return sendSuccess(res, {
    data: { authorizationUrl },
    message: "Google authorization URL created",
  });
});

const authenticateGoogle = asyncHandler(async (req, res) => {
  const authorizationUrl = await googleMeetService.createAuthorizationUrl(
    req.user.id,
  );
  return res.redirect(authorizationUrl);
});

const googleCallback = asyncHandler(async (req, res) => {
  const { code, state, error } = req.query;
  const userId = await googleMeetService.consumeAuthorizationState(state);

  if (!userId) {
    return sendError(res, {
      message: "Google authorization state is invalid or expired",
      statusCode: 403,
    });
  }

  if (error) {
    return res.redirect(getFrontendRedirectUrl("denied"));
  }

  if (!code || typeof code !== "string") {
    return sendError(res, {
      message: "Google authorization code is missing",
      statusCode: 400,
    });
  }

  await googleMeetService.storeAuthorizationCode(userId, code);
  return res.redirect(getFrontendRedirectUrl("connected"));
});

const getStatus = asyncHandler(async (req, res) => {
  const status = await googleMeetService.getConnectionStatus(req.user.id);
  return sendSuccess(res, {
    data: status,
    message: "Google Meet status loaded",
  });
});

const getSessions = asyncHandler(async (req, res) => {
  const sessions = await googleMeetService.listSessions(req.user.id);
  return sendSuccess(res, {
    data: sessions,
    message: "Google Meet sessions loaded",
  });
});

const createMeeting = asyncHandler(async (req, res) => {
  const meeting = await googleMeetService.createMeeting(
    req.user.id,
    req.body?.title,
  );

  if (!meeting) {
    return sendError(res, {
      message: "Google account has not been connected",
      statusCode: 401,
    });
  }

  return sendSuccess(res, {
    data: meeting,
    message: "Google Meet meeting created",
    statusCode: 201,
  });
});

const summarizeSession = asyncHandler(async (req, res) => {
  const transcript = await googleMeetService.getTranscriptForSession(
    req.user.id,
    req.params.sessionId,
  );

  req.meetingTranscriptText = transcript.transcriptionText;
  req.requireMeetingPdf = true;
  req.body = {
    sessionId: req.params.sessionId,
    title: transcript.title,
    userId: req.user.id,
  };

  return summarizeMeetingController(req, res);
});

module.exports = {
  createMeeting,
  authenticateGoogle,
  getAuthorizationUrl,
  googleCallback,
  getStatus,
  getSessions,
  summarizeSession,
};
