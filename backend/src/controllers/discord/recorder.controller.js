const {
  startRecording,
  stopRecording,
  getCurrentSession,
} = require("../../services/discord/recorder.service");

const stopRecordingController = async (req, res) => {
  try {
    const session = getCurrentSession();
    const activeSessionId = session?.sessionId || `session_${Date.now()}`;
    let audio = null;

    try {
      audio = await stopRecording();
    } catch (recErr) {
      console.warn("⚠️ [Recorder] stopRecording notice:", recErr.message);
    }

    return res.status(200).json({
      success: true,
      message: "Recording stopped successfully",
      sessionId: audio?.sessionId || activeSessionId,
      audio: audio
        ? {
            pcmPath: audio.pcmPath,
            wavPath: audio.wavPath,
          }
        : null,
    });
  } catch (error) {
    console.error("Stop recording error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const startRecordingController = (req, res) => {
  try {
    const session = startRecording();

    return res.status(200).json({
      success: true,

      message: "Recording started",

      sessionId: session.sessionId,
    });
  } catch (error) {
    console.error("Start recording error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  startRecordingController,
  stopRecordingController,
};
