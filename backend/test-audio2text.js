// Standalone smoke test for the audio2textjs integration.
// Run: node test-audio2text.js [path/to/audio.wav]
//
// Without arguments it only checks that the ESM library loads and reports the
// bundled binaries/models. With a file path it also runs a transcription using
// the same options as the API controller.

const fs = require("fs");
const path = require("path");

const MODEL = "tiny";
const LANGUAGE = "id";
const OPTIONS = { threads: 4, processors: 1, outputJson: true };

async function main() {
  const packageJsonPath = require.resolve("audio2textjs/package.json");
  const packageJson = require(packageJsonPath);
  const packageRoot = path.dirname(packageJsonPath);

  console.log(`audio2textjs v${packageJson.version}`);
  console.log(`Location: ${packageRoot}`);

  // audio2textjs is ESM-only, so it must be loaded with dynamic import().
  const { default: Audio2TextJS } = await import("audio2textjs");
  console.log(`Library loaded: ${typeof Audio2TextJS === "function" ? "OK" : "FAILED"}`);

  const binDirectory = path.join(
    packageRoot,
    "src",
    "bin",
    process.platform === "win32" ? "win32" : "linux",
  );

  for (const binary of ["whisper", "ffmpeg", "ffprobe"]) {
    const fileName = process.platform === "win32" ? `${binary}.exe` : binary;
    const binaryPath = path.join(binDirectory, fileName);
    console.log(`Binary ${binary}: ${fs.existsSync(binaryPath) ? "OK" : "MISSING"}`);
  }

  const modelsDirectory = path.join(packageRoot, "src", "models");
  const downloadedModels = fs.existsSync(modelsDirectory)
    ? fs.readdirSync(modelsDirectory).filter((file) => file.endsWith(".bin"))
    : [];

  console.log(
    `Downloaded models: ${downloadedModels.length > 0 ? downloadedModels.join(", ") : "none (will download on first use)"}`,
  );

  console.log("\nAPI endpoints:");
  console.log("  GET  /api/v1/audio2textjs/health");
  console.log("  GET  /api/v1/audio2textjs/models");
  console.log("  POST /api/v1/audio2textjs/test");
  console.log("  POST /api/v1/audio2textjs/transcribe");

  const inputFile = process.argv[2];

  if (!inputFile) {
    console.log("\nTip: node test-audio2text.js path/to/audio.wav");
    return;
  }

  const absolutePath = path.resolve(inputFile);

  if (!fs.existsSync(absolutePath)) {
    throw new Error(`File not found: ${absolutePath}`);
  }

  console.log(`\nTranscribing ${absolutePath} with model "${MODEL}"...`);

  const converter = new Audio2TextJS(OPTIONS);
  const result = await converter.runWhisper(absolutePath, MODEL, LANGUAGE);

  if (!result.success) {
    console.error("Transcription failed:", result.message);
    process.exitCode = 1;
    return;
  }

  const jsonOutput = Array.isArray(result.output)
    ? result.output.find((item) => item.type === "json")?.data
    : null;

  const transcription = jsonOutput?.transcription || [];

  console.log("\nTranscript:");
  transcription.forEach((segment) => {
    console.log(
      `  [${segment.timestamps?.from || "?"} -> ${segment.timestamps?.to || "?"}] ${String(segment.text || "").trim()}`,
    );
  });
  console.log("\nResult:", result.message);
}

main().catch((error) => {
  console.error("Test failed:", error.message);
  process.exitCode = 1;
});
