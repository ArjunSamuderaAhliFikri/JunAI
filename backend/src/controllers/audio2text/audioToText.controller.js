const fs = require("fs");
const {
  transcribeAudioToText,
} = require("../../utils/audio2text/audioToText.utils");

const transcribe = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Audio file is required!",
      });
    }

    const transcriptionText = await transcribeAudioToText(req.file.path);

    return res.status(200).json({
      success: true,
      message: "Audio transcription successful",
      data: transcriptionText,
    });
  } catch (error) {
    console.error("Transcription Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to transcribe audio",
      error: error.message,
    });
  } finally {
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
  }
};

module.exports = { transcribe };
