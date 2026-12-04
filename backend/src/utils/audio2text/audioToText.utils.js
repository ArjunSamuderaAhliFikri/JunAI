/** @format */

const fs = require("fs");

/**
 * Transcribe an audio file into a single plain-text string using Audio2TextJS (Whisper).
 *
 * @param {string} inputFilePath - Absolute or relative path to the audio file.
 * @param {object} [options]
 * @param {string} [options.model="small"] - Whisper model name.
 * @param {string} [options.language="id"] - Language code.
 * @param {number} [options.threads=8] - Number of CPU threads.
 * @param {number} [options.processors=2] - Number of processors.
 * @returns {Promise<string>} Full transcription text joined into a single string.
 */
const transcribeAudioToText = async (inputFilePath, options = {}) => {
  if (!inputFilePath || !fs.existsSync(inputFilePath)) {
    throw new Error(`Audio file not found: ${inputFilePath}`);
  }

  const {
    model = "small",
    language = "id",
    threads = 8,
    processors = 2,
  } = options;

  const { default: Audio2TextJS } = await import("audio2textjs");

  const converter = new Audio2TextJS({
    threads,
    processors,
    outputJson: true,
  });

  const result = await converter.runWhisper(inputFilePath, model, language);

  if (!result.success) {
    throw new Error(result.message || "Transcription failed");
  }

  const jsonOutput = Array.isArray(result.output)
    ? result.output.find((item) => item.type === "json")?.data
    : result.output;

  const transcriptionText = Array.isArray(jsonOutput?.transcription)
    ? jsonOutput.transcription
        .map((item) => item.text?.trim())
        .filter(Boolean)
        .join(" ")
    : typeof jsonOutput === "string"
      ? jsonOutput.trim()
      : "";

  return transcriptionText;
};

module.exports = { transcribeAudioToText };
