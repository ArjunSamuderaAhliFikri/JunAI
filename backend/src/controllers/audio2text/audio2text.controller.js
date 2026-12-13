/** @format */

const fs = require("fs");
const os = require("os");
const path = require("path");

const { sendSuccess, sendError } = require("../../utils/response.util");
const { asyncHandler } = require("../../middleware/asyncHandler.middleware");

const LIBRARY_NAME = "audio2textjs";

// Model yang didukung audio2textjs (lihat downloadWhisperModels.js).
const SUPPORTED_MODELS = [
  "tiny",
  "tiny.en",
  "base",
  "base.en",
  "small",
  "small.en",
  "medium",
  "medium.en",
  "large-v1",
  "large",
];

const DEFAULT_MODEL = "tiny";
const DEFAULT_LANGUAGE = "id";
const DEFAULT_OPTIONS = {
  threads: 4,
  processors: 1,
  outputJson: true,
};

// audio2textjs adalah package ESM, jadi harus dimuat lewat dynamic import()
// agar file ini tetap aman di-require oleh Express (CommonJS).
let audio2textModule = null;
let audio2textModulePromise = null;

function loadAudio2TextJS() {
  if (audio2textModule) {
    return Promise.resolve(audio2textModule);
  }

  if (!audio2textModulePromise) {
    audio2textModulePromise = import("audio2textjs")
      .then((module) => {
        audio2textModule = module.default || module;
        return audio2textModule;
      })
      .catch((error) => {
        audio2textModulePromise = null;
        throw error;
      });
  }

  return audio2textModulePromise;
}

function getPackageInfo() {
  try {
    const packageJsonPath = require.resolve("audio2textjs/package.json");
    const packageJson = require(packageJsonPath);

    return {
      name: packageJson.name || LIBRARY_NAME,
      version: packageJson.version || null,
      root: path.dirname(packageJsonPath),
      error: null,
    };
  } catch (error) {
    return {
      name: LIBRARY_NAME,
      version: null,
      root: null,
      error: error.message,
    };
  }
}

function getRuntimeInfo(packageRoot) {
  const platform = os.platform();
  const arch = os.arch();
  const supportedPlatform = ["win32", "linux", "android"].includes(platform);
  const binarySuffix = platform === "win32" ? ".exe" : "";
  const archSuffix =
    platform !== "win32" && ["arm64", "arm"].includes(arch) ? "-aarch64" : "";

  const runtime = {
    platform,
    arch,
    supportedPlatform,
    ready: false,
    binaries: {
      whisper: { available: false, path: null },
      ffmpeg: { available: false, path: null },
      ffprobe: { available: false, path: null },
    },
    models: {
      directory: null,
      downloaded: [],
      downloadedCount: 0,
    },
  };

  if (!packageRoot) {
    return runtime;
  }

  const binDirectory = path.join(
    packageRoot,
    "src",
    "bin",
    platform === "win32" ? "win32" : "linux",
  );

  const binaryPaths = {
    whisper: path.join(binDirectory, `whisper${archSuffix}${binarySuffix}`),
    ffmpeg: path.join(binDirectory, `ffmpeg${archSuffix}${binarySuffix}`),
    ffprobe: path.join(binDirectory, `ffprobe${archSuffix}${binarySuffix}`),
  };

  for (const [name, binaryPath] of Object.entries(binaryPaths)) {
    runtime.binaries[name] = {
      available: fs.existsSync(binaryPath),
      path: binaryPath,
    };
  }

  const modelsDirectory = path.join(packageRoot, "src", "models");
  runtime.models.directory = modelsDirectory;

  if (fs.existsSync(modelsDirectory)) {
    runtime.models.downloaded = fs
      .readdirSync(modelsDirectory)
      .filter((file) => file.startsWith("ggml-") && file.endsWith(".bin"))
      .map((file) => {
        const stats = fs.statSync(path.join(modelsDirectory, file));

        return {
          name: file.replace(/^ggml-/, "").replace(/\.bin$/, ""),
          file,
          sizeBytes: stats.size,
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name));

    runtime.models.downloadedCount = runtime.models.downloaded.length;
  }

  runtime.ready =
    runtime.supportedPlatform &&
    Object.values(runtime.binaries).every((binary) => binary.available);

  return runtime;
}

function normalizeModel(model) {
  return String(model || DEFAULT_MODEL)
    .trim()
    .toLowerCase();
}

function normalizeLanguage(language) {
  const normalized = String(language || DEFAULT_LANGUAGE)
    .trim()
    .toLowerCase();

  if (normalized === "auto") {
    return "auto";
  }

  return normalized.split(/[-_]/)[0] || DEFAULT_LANGUAGE;
}

function resolveInputFile(inputFile) {
  if (!inputFile || typeof inputFile !== "string") {
    return null;
  }

  const candidates = path.isAbsolute(inputFile)
    ? [inputFile]
    : [
        path.resolve(process.cwd(), inputFile),
        path.resolve(process.cwd(), "uploads", inputFile),
      ];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return candidate;
      }
    } catch {
      // Abaikan path yang tidak dapat diakses lalu coba kandidat berikutnya.
    }
  }

  return null;
}

function extractTranscription(output) {
  const emptyResult = { text: "", segments: [], language: null };

  if (typeof output === "string") {
    return { ...emptyResult, text: output };
  }

  if (!Array.isArray(output)) {
    return emptyResult;
  }

  const entry =
    output.find((item) => item && item.type === "json") || output[0];

  if (!entry) {
    return emptyResult;
  }

  const data = entry.data;

  if (typeof data === "string") {
    return { ...emptyResult, text: data };
  }

  if (!data || typeof data !== "object") {
    return emptyResult;
  }

  const language = data.result?.language || data.params?.language || null;

  if (!Array.isArray(data.transcription)) {
    return {
      ...emptyResult,
      text: JSON.stringify(data),
      language,
    };
  }

  const segments = data.transcription
    .map((segment) => ({
      from: segment?.timestamps?.from || null,
      to: segment?.timestamps?.to || null,
      text: String(segment?.text || "").trim(),
    }))
    .filter((segment) => segment.text);

  const text = segments
    .map((segment) => segment.text)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  return { text, segments, language };
}

async function runTranscription(inputPath, model, language) {
  const Audio2TextJS = await loadAudio2TextJS();
  const converter = new Audio2TextJS(DEFAULT_OPTIONS);
  const startedAt = Date.now();
  const result = await converter.runWhisper(inputPath, model, language);
  const durationMs = Date.now() - startedAt;

  return {
    result,
    transcript: result.success ? extractTranscription(result.output) : null,
    durationMs,
  };
}

/**
 * @desc    Cek status library audio2textjs (binary, model, versi)
 * @route   GET /api/v1/audio2textjs/health
 */
const health = asyncHandler(async (req, res) => {
  const packageInfo = getPackageInfo();
  const runtime = getRuntimeInfo(packageInfo.root);

  let libraryLoaded = false;
  let loadError = null;

  try {
    await loadAudio2TextJS();
    libraryLoaded = true;
  } catch (error) {
    loadError = error.message;
  }

  const ready = libraryLoaded && runtime.ready;

  return sendSuccess(res, {
    message: ready
      ? "audio2textjs siap digunakan untuk transkripsi"
      : "audio2textjs terpasang tetapi belum siap digunakan",
    data: {
      status: ready ? "ready" : "not_ready",
      library: LIBRARY_NAME,
      version: packageInfo.version,
      installed: Boolean(packageInfo.root) && libraryLoaded,
      libraryLoaded,
      ...(loadError ? { loadError } : {}),
      platform: runtime.platform,
      arch: runtime.arch,
      supportedPlatform: runtime.supportedPlatform,
      binaries: runtime.binaries,
      models: {
        supported: SUPPORTED_MODELS,
        downloaded: runtime.models.downloaded,
        downloadedCount: runtime.models.downloadedCount,
        directory: runtime.models.directory,
      },
      defaultOptions: DEFAULT_OPTIONS,
      endpoints: {
        health: "GET /api/v1/audio2textjs/health",
        models: "GET /api/v1/audio2textjs/models",
        test: "POST /api/v1/audio2textjs/test",
        transcribe: "POST /api/v1/audio2textjs/transcribe",
      },
    },
  });
});

/**
 * @desc    Daftar model Whisper yang didukung & yang sudah diunduh
 * @route   GET /api/v1/audio2textjs/models
 */
const getModels = asyncHandler(async (req, res) => {
  const packageInfo = getPackageInfo();
  const runtime = getRuntimeInfo(packageInfo.root);

  return sendSuccess(res, {
    message: "Daftar model audio2textjs berhasil diambil",
    data: {
      supported: SUPPORTED_MODELS,
      downloaded: runtime.models.downloaded,
      downloadedCount: runtime.models.downloadedCount,
      directory: runtime.models.directory,
      note: "Model akan diunduh otomatis oleh audio2textjs saat pertama kali dipakai.",
    },
  });
});

/**
 * @desc    Uji library audio2textjs (opsional langsung transkripsi jika ada audio)
 * @route   POST /api/v1/audio2textjs/test
 * @body    multipart: audioFile (opsional), model, language
 */
const test = asyncHandler(async (req, res) => {
  let Audio2TextJS;

  try {
    Audio2TextJS = await loadAudio2TextJS();
  } catch (error) {
    return sendError(res, {
      statusCode: 503,
      message: "Gagal memuat library audio2textjs",
      errors: { detail: error.message },
    });
  }

  const packageInfo = getPackageInfo();
  const runtime = getRuntimeInfo(packageInfo.root);
  const converter = new Audio2TextJS(DEFAULT_OPTIONS);

  const inputFile =
    req.file?.path || req.body?.inputFile || req.body?.audioFile || null;
  const model = normalizeModel(req.body?.model);
  const language = normalizeLanguage(req.body?.language);

  const libraryInfo = {
    library: {
      name: LIBRARY_NAME,
      version: packageInfo.version,
      loaded: true,
      exportType: typeof Audio2TextJS,
    },
    runtime,
    options: converter.options,
    input: inputFile,
    model,
    language,
  };

  if (!inputFile) {
    return sendSuccess(res, {
      message:
        "Library audio2textjs berhasil dimuat. Kirim field 'audioFile' (multipart) atau 'inputFile' untuk menguji transkripsi.",
      data: {
        ...libraryInfo,
        transcription: null,
      },
    });
  }

  if (!SUPPORTED_MODELS.includes(model)) {
    return sendError(res, {
      statusCode: 400,
      message: `Model '${model}' tidak didukung oleh audio2textjs`,
      errors: { supportedModels: SUPPORTED_MODELS },
    });
  }

  const inputPath = resolveInputFile(inputFile);

  if (!inputPath) {
    return sendError(res, {
      statusCode: 404,
      message: `File audio tidak ditemukan: ${inputFile}`,
    });
  }

  try {
    const { result, transcript, durationMs } = await runTranscription(
      inputPath,
      model,
      language,
    );

    if (!result.success) {
      return sendError(res, {
        statusCode: 422,
        message: result.message || "Uji transkripsi audio2textjs gagal",
        errors: { file: inputPath, model, language },
      });
    }

    return sendSuccess(res, {
      message: "Uji library audio2textjs berhasil",
      data: {
        ...libraryInfo,
        input: inputPath,
        transcription: {
          text: transcript.text,
          segments: transcript.segments,
          language: transcript.language || language,
          durationMs,
        },
      },
    });
  } catch (error) {
    return sendError(res, {
      statusCode: 500,
      message: "Uji library audio2textjs gagal",
      errors: { detail: error.message },
    });
  }
});

/**
 * @desc    Transkripsi audio menggunakan audio2textjs
 * @route   POST /api/v1/audio2textjs/transcribe
 * @body    multipart: audioFile | JSON: { inputFile, model, language }
 */
const transcribe = asyncHandler(async (req, res) => {
  const inputFile =
    req.file?.path || req.body?.inputFile || req.body?.audioFile || null;
  const model = normalizeModel(req.body?.model);
  const language = normalizeLanguage(req.body?.language);

  if (!inputFile) {
    return sendError(res, {
      statusCode: 400,
      message:
        "Tidak ada audio yang dikirim. Gunakan multipart field 'audioFile', atau JSON: { inputFile: 'uploads/file.wav', model: 'tiny', language: 'id' }",
    });
  }

  if (!SUPPORTED_MODELS.includes(model)) {
    return sendError(res, {
      statusCode: 400,
      message: `Model '${model}' tidak didukung oleh audio2textjs`,
      errors: { supportedModels: SUPPORTED_MODELS },
    });
  }

  const inputPath = resolveInputFile(inputFile);

  if (!inputPath) {
    return sendError(res, {
      statusCode: 404,
      message: `File audio tidak ditemukan: ${inputFile}`,
    });
  }

  let transcription;

  try {
    transcription = await runTranscription(inputPath, model, language);
  } catch (error) {
    return sendError(res, {
      statusCode: 500,
      message: "Gagal menjalankan audio2textjs untuk transkripsi",
      errors: { detail: error.message || String(error) },
    });
  }

  const { result, transcript, durationMs } = transcription;

  if (!result.success) {
    return sendError(res, {
      statusCode: 422,
      message: result.message || "Transkripsi audio gagal",
      errors: { file: inputPath, model, language },
    });
  }

  return sendSuccess(res, {
    message: "Transkripsi audio berhasil",
    data: {
      output: transcript.text,
      text: transcript.text,
      segments: transcript.segments,
      language: transcript.language || language,
      model,
      file: inputPath,
      durationMs,
    },
  });
});

module.exports = {
  health,
  getModels,
  test,
  transcribe,
};
