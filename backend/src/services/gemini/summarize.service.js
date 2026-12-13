const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");
const {
  transcribeAudioToText,
} = require("../../utils/audio2text/audioToText.utils");

const GEMINI_MODEL_FALLBACKS = [
  "gemini-3.1-flash-lite",
  "gemini-3.8-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash",
];

let aiClient = null;

const getAiClient = () => {
  if (!process.env.GEMINI_API_KEY) {
    const error = new Error("GEMINI_API_KEY is not configured");
    error.code = "GEMINI_CONFIG_ERROR";
    error.statusCode = 500;
    error.userMessage =
      "Konfigurasi GEMINI_API_KEY belum tersedia di server. Hubungi administrator.";
    throw error;
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }

  return aiClient;
};

const getModelCandidates = () => {
  const configuredModel = (process.env.GEMINI_MODEL || "").trim();
  return [
    ...new Set([configuredModel, ...GEMINI_MODEL_FALLBACKS].filter(Boolean)),
  ];
};

const formatMeetingDate = (date = new Date()) =>
  date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const summaryJsonSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    date: { type: "string" },
    summary: { type: "string" },
    keyPoints: {
      type: "array",
      items: {
        type: "object",
        properties: {
          topic: { type: "string" },
          description: { type: "string" },
        },
        required: ["topic", "description"],
      },
    },
    actionItems: {
      type: "array",
      items: {
        type: "object",
        properties: {
          task: { type: "string" },
          assignee: { type: "string" },
          deadline: { type: "string" },
          status: { type: "string" },
        },
        required: ["task", "assignee", "deadline", "status"],
      },
    },
  },
  required: ["title", "date", "summary", "keyPoints", "actionItems"],
};

const buildSummarizeGuideline = ({
  meetingDate,
  titleHint,
  transcriptionText,
}) => `
Anda adalah notulen rapat profesional. Analisis transkrip teks rapat berikut dan buat notulensi dalam Bahasa Indonesia berdasarkan HANYA informasi yang jelas dari transkrip tersebut.

Tanggal hari ini: ${meetingDate}.
${
  titleHint
    ? `Judul yang diinput pengguna: "${titleHint}". Gunakan sebagai petunjuk, tetapi jika isi transkrip tidak sesuai dengan judul tersebut, buat judul baru yang benar-benar mencerminkan isi transkrip.`
    : ""
}

Aturan wajib:
- Jangan mengarang topik, nama, angka, tanggal, keputusan, atau tugas yang tidak disebutkan dalam transkrip.
- Jika ada kata, frasa, atau kalimat yang tidak jelas, rancu, terpotong, atau tidak masuk akal akibat kesalahan pengenalan suara (speech-to-text), ABAIKAN saja dan JANGAN mencantumkannya ke dalam rangkuman, poin utama, maupun action items, agar rangkuman tidak membingungkan.
- "title" harus judul spesifik yang mencerminkan topik utama yang benar-benar dibahas, maksimal 10 kata. Jangan gunakan judul generik seperti "Rapat Koordinasi" jika topiknya jelas.
- "summary" berisi 2-3 paragraf yang merangkum inti pembahasan secara jelas dan koheren, bukan menyalin transkrip mentah.
- "keyPoints" berisi 3-7 topik nyata yang dibahas beserta penjelasannya (abaikan bagian transkrip yang tidak jelas).
- "actionItems" hanya diisi jika tugas/tindak lanjut benar-benar dibahas dengan jelas. Jika tidak ada, gunakan array kosong.
- Assignee yang tidak disebutkan: "Belum ditentukan". Deadline yang tidak disebutkan: "-". Status hanya boleh "To Do", "In Progress", atau "Done"; jangan menandai "Done" kecuali transkrip menyatakan tugas sudah selesai.
- Jika tanggal rapat tidak disebutkan, gunakan tanggal hari ini (${meetingDate}).
- Kembalikan HANYA JSON yang sesuai skema, tanpa markdown atau teks tambahan.

Transkrip Rapat:
"""
${transcriptionText}
"""
`;

const parseSummaryJson = (text) => {
  const cleaned = String(text || "")
    .replace(/^\s*```(?:json)?/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Respons Gemini tidak mengandung objek JSON yang valid");
  }

  return JSON.parse(cleaned.slice(start, end + 1));
};

const asText = (value) =>
  typeof value === "string"
    ? value.trim()
    : value == null
      ? ""
      : String(value).trim();

const normalizeStatus = (value) => {
  const status = asText(value).toLowerCase();
  if (/(done|selesai|complete|completed)/.test(status)) return "Done";
  if (/(progress|jalan|sedang|ongoing)/.test(status)) return "In Progress";
  return "To Do";
};

const normalizeSummary = (raw, { meetingDate, titleHint }) => {
  const title = asText(raw.title) || asText(titleHint);
  const summary = asText(raw.summary);

  if (!summary) {
    throw new Error("Gemini tidak menghasilkan ringkasan dari audio meeting");
  }

  const rawDate = asText(raw.date);
  const date =
    !rawDate || /tidak disebut|unknown|n\/a/i.test(rawDate)
      ? meetingDate
      : rawDate;

  const keyPoints = (Array.isArray(raw.keyPoints) ? raw.keyPoints : [])
    .map((item) => ({
      topic: asText(item?.topic),
      description: asText(item?.description),
    }))
    .filter((item) => item.topic || item.description);

  const actionItems = (Array.isArray(raw.actionItems) ? raw.actionItems : [])
    .map((item) => ({
      task: asText(item?.task),
      assignee: asText(item?.assignee) || "Belum ditentukan",
      deadline: asText(item?.deadline) || "-",
      status: normalizeStatus(item?.status),
    }))
    .filter((item) => item.task);

  return {
    title: title || `Notulensi Rapat ${meetingDate}`,
    date,
    summary,
    keyPoints,
    actionItems,
  };
};

const generateSummaryWithFallback = async ({
  guideline,
  meetingDate,
  titleHint,
}) => {
  const ai = getAiClient();
  const models = getModelCandidates();
  const failures = [];
  let lastStatus = null;

  for (const model of models) {
    try {
      const interaction = await ai.interactions.create({
        model,
        input: [{ type: "text", text: guideline }],
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: summaryJsonSchema,
        },
      });

      const outputText = String(interaction.output_text || "").trim();
      const parsed = parseSummaryJson(outputText);
      const data = normalizeSummary(parsed, { meetingDate, titleHint });

      console.log(
        `[Gemini] Summary generated from transcript with model: ${model}`,
      );

      return {
        data,
        rawText: JSON.stringify(data, null, 2),
        model,
      };
    } catch (error) {
      lastStatus = Number(error.status) || lastStatus;
      failures.push(`${model}: ${error.message}`);
      console.warn(`[Gemini] ${model} failed:`, error.message);
    }
  }

  const error = new Error(
    `Semua model Gemini gagal membuat rangkuman. ${failures.join(" | ")}`,
  );
  error.code =
    lastStatus === 429 ? "GEMINI_QUOTA_EXHAUSTED" : "GEMINI_SUMMARY_FAILED";
  error.statusCode = lastStatus === 429 ? 429 : 502;
  error.userMessage =
    lastStatus === 429
      ? "Kuota Gemini API hari ini sudah habis untuk semua model yang tersedia. Coba lagi besok atau gunakan API key dengan kuota lebih tinggi."
      : "Gagal membuat rangkuman dari transkrip meeting karena layanan Gemini sedang tidak tersedia. Silakan coba lagi beberapa saat lagi.";
  throw error;
};

const summarizeMeetingTranscript = async ({ transcriptionText, titleHint }) => {
  if (!transcriptionText || !transcriptionText.trim()) {
    const error = new Error("Hasil transkripsi meeting kosong");
    error.code = "TRANSCRIPTION_EMPTY";
    error.statusCode = 422;
    error.userMessage =
      "Tidak ada percakapan yang dapat dirangkum dari transkrip meeting.";
    throw error;
  }

  const cleanTranscriptionText = transcriptionText.trim();
  const meetingDate = formatMeetingDate();

  const summaryResult = await generateSummaryWithFallback({
    guideline: buildSummarizeGuideline({
      meetingDate,
      titleHint: String(titleHint || "").trim(),
      transcriptionText: cleanTranscriptionText,
    }),
    meetingDate,
    titleHint,
  });

  return {
    ...summaryResult,
    transcriptionText: cleanTranscriptionText,
  };
};

const summarizeMeetingAudio = async ({ audioPath, titleHint }) => {
  if (!audioPath || !fs.existsSync(audioPath)) {
    const error = new Error(
      `File audio meeting tidak ditemukan di ${audioPath || "(path kosong)"}`,
    );
    error.code = "AUDIO_NOT_FOUND";
    error.statusCode = 404;
    error.userMessage =
      "File audio meeting tidak ditemukan. Pastikan rekaman sudah dihentikan dan file WAV tersedia.";
    throw error;
  }

  if (fs.statSync(audioPath).size < 1024) {
    const error = new Error(`File audio meeting kosong: ${audioPath}`);
    error.code = "AUDIO_EMPTY";
    error.statusCode = 422;
    error.userMessage =
      "File audio meeting kosong atau terlalu pendek untuk dirangkum.";
    throw error;
  }

  const transcriptionText = await transcribeAudioToText(audioPath);
  return summarizeMeetingTranscript({ transcriptionText, titleHint });
};

module.exports = { summarizeMeetingAudio, summarizeMeetingTranscript };
