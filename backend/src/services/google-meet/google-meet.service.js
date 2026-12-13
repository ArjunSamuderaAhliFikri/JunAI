const crypto = require("node:crypto");
const {
  ConferenceRecordsServiceClient,
  protos,
  SpacesServiceClient,
} = require("@google-apps/meet");

const { prisma } = require("../../config/database");
const { createOAuthClient } = require("../../config/google.config");
const {
  AppError,
  ConflictError,
  NotFoundError,
  UnauthorizedError,
  ValidationError,
} = require("../../utils/errors.util");

const OAUTH_SCOPES = [
  "https://www.googleapis.com/auth/meetings.space.created",
];
const OAUTH_STATE_TTL_MS = 10 * 60 * 1000;
const MEETINGS_SPACE_CREATED_SCOPE =
  "https://www.googleapis.com/auth/meetings.space.created";
const TRANSCRIPT_FILE_GENERATED =
  protos.google.apps.meet.v2.Transcript.State.FILE_GENERATED;

const getEncryptionKey = () => {
  const configuredKey = process.env.GOOGLE_TOKEN_ENCRYPTION_KEY;
  const key = configuredKey ? Buffer.from(configuredKey, "base64") : null;

  if (
    !key ||
    key.length !== 32 ||
    key.toString("base64") !== configuredKey
  ) {
    throw new Error(
      "GOOGLE_TOKEN_ENCRYPTION_KEY must be a base64-encoded 32-byte key",
    );
  }

  return key;
};

const encryptTokens = (tokens) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getEncryptionKey(), iv);
  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify(tokens), "utf8"),
    cipher.final(),
  ]);

  return JSON.stringify({
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
    data: encrypted.toString("base64"),
  });
};

const decryptTokens = (encryptedTokens) => {
  const { iv, tag, data } = JSON.parse(encryptedTokens);
  const decipher = crypto.createDecipheriv(
    "aes-256-gcm",
    getEncryptionKey(),
    Buffer.from(iv, "base64"),
  );
  decipher.setAuthTag(Buffer.from(tag, "base64"));
  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(data, "base64")),
    decipher.final(),
  ]);

  return JSON.parse(decrypted.toString("utf8"));
};

const hasOAuthScope = (tokens, scope) => {
  const grantedScopes = Array.isArray(tokens.scope)
    ? tokens.scope
    : String(tokens.scope || "").split(/\s+/);
  return grantedScopes.includes(scope);
};

const toGoogleMeetApiError = (error, action) => {
  console.error(`[Google Meet API] ${action} failed:`, error);
  const code = Number(error?.code);
  const reason =
    error?.reason ||
    error?.statusDetails?.find((detail) => detail.reason)?.reason;
  const featureName = error?.errorInfoMetadata?.feature_name;

  if (code === 16) {
    return new UnauthorizedError(
      "Akses Google kedaluwarsa. Hubungkan ulang akun Google lalu coba lagi.",
    );
  }
  if (
    reason === "FEATURE_UNAVAILABLE_TO_USER" &&
    featureName === "updateAutoTranscriptionGeneration"
  ) {
    return new AppError(
      "Akun Google ini tidak memiliki fitur transkripsi otomatis Meet yang diperlukan. Menghubungkan ulang tidak akan mengaktifkannya. Gunakan akun dengan edisi Google Workspace yang mendukung Transcripts (atau Workspace Individual), dan pastikan admin mengizinkan transkripsi.",
      403,
    );
  }
  if (code === 7) {
    return new AppError(
      `Google Meet menolak permintaan saat ${action.toLowerCase()}. Periksa alasan pada log backend serta akses API dan kebijakan akun Google Workspace.`,
      403,
    );
  }
  if ([3, 9].includes(code)) {
    return new ConflictError(
      "Permintaan Google Meet belum memenuhi persyaratan akun atau status meeting.",
    );
  }

  return new AppError(
    `${action} Google Meet gagal. Silakan coba lagi beberapa saat.`,
    502,
  );
};

const createAuthorizationUrl = async (userId) => {
  getEncryptionKey();
  const state = crypto.randomBytes(32).toString("base64url");
  const stateHash = crypto.createHash("sha256").update(state).digest("hex");
  const expiresAt = new Date(Date.now() + OAUTH_STATE_TTL_MS);

  await prisma.googleMeetCredential.upsert({
    where: { user_id: userId },
    create: {
      user_id: userId,
      oauth_state_hash: stateHash,
      oauth_state_expires_at: expiresAt,
    },
    update: {
      oauth_state_hash: stateHash,
      oauth_state_expires_at: expiresAt,
    },
  });

  return createOAuthClient().generateAuthUrl({
    access_type: "offline",
    scope: OAUTH_SCOPES,
    include_granted_scopes: true,
    prompt: "consent",
    state,
  });
};

const consumeAuthorizationState = async (state) => {
  if (typeof state !== "string" || state.length === 0) return null;

  const stateHash = crypto.createHash("sha256").update(state).digest("hex");
  const credential = await prisma.googleMeetCredential.findUnique({
    where: { oauth_state_hash: stateHash },
    select: { id: true, user_id: true },
  });

  if (!credential) return null;

  const consumed = await prisma.googleMeetCredential.updateMany({
    where: {
      id: credential.id,
      oauth_state_hash: stateHash,
      oauth_state_expires_at: { gt: new Date() },
    },
    data: {
      oauth_state_hash: null,
      oauth_state_expires_at: null,
    },
  });

  return consumed.count === 1 ? credential.user_id : null;
};

const saveTokens = async (userId, tokens) => {
  await prisma.googleMeetCredential.update({
    where: { user_id: userId },
    data: { encrypted_tokens: encryptTokens(tokens) },
  });
};

const storeAuthorizationCode = async (userId, code) => {
  const oauth2Client = createOAuthClient();
  const { tokens } = await oauth2Client.getToken(code);
  const credential = await prisma.googleMeetCredential.findUnique({
    where: { user_id: userId },
    select: { encrypted_tokens: true },
  });
  const previousTokens = credential?.encrypted_tokens
    ? decryptTokens(credential.encrypted_tokens)
    : {};
  const mergedTokens = {
    ...previousTokens,
    ...tokens,
    refresh_token: tokens.refresh_token || previousTokens.refresh_token,
  };

  if (!mergedTokens.refresh_token) {
    throw new Error(
      "Google did not provide a refresh token. Revoke JunAI's Google access and connect again.",
    );
  }

  await saveTokens(userId, mergedTokens);
};

const getConnectionStatus = async (userId) => {
  const credential = await prisma.googleMeetCredential.findUnique({
    where: { user_id: userId },
    select: { encrypted_tokens: true },
  });

  if (!credential?.encrypted_tokens) {
    return { connected: false, spaceCreationScopeGranted: false };
  }

  const tokens = decryptTokens(credential.encrypted_tokens);
  return {
    connected: true,
    spaceCreationScopeGranted: hasOAuthScope(
      tokens,
      MEETINGS_SPACE_CREATED_SCOPE,
    ),
  };
};

const getAuthorizedGoogleClient = async (userId) => {
  const credential = await prisma.googleMeetCredential.findUnique({
    where: { user_id: userId },
    select: { encrypted_tokens: true },
  });

  if (!credential?.encrypted_tokens) return null;

  const storedTokens = decryptTokens(credential.encrypted_tokens);
  const oauth2Client = createOAuthClient();
  oauth2Client.setCredentials(storedTokens);
  await oauth2Client.getAccessToken();

  const refreshedTokens = {
    ...storedTokens,
    ...oauth2Client.credentials,
    refresh_token:
      oauth2Client.credentials.refresh_token || storedTokens.refresh_token,
  };
  await saveTokens(userId, refreshedTokens);

  return { oauth2Client, storedTokens: refreshedTokens };
};

const createMeeting = async (userId, title) => {
  const normalizedTitle = String(title || "Google Meet").trim();
  if (!normalizedTitle || normalizedTitle.length > 255) {
    throw new ValidationError("Judul meeting wajib diisi (maksimal 255 karakter).");
  }

  const authorizedClient = await getAuthorizedGoogleClient(userId);
  if (!authorizedClient) return null;
  if (!hasOAuthScope(authorizedClient.storedTokens, MEETINGS_SPACE_CREATED_SCOPE)) {
    throw new UnauthorizedError(
      "Hubungkan ulang akun Google untuk mengizinkan JunAI membuat ruang Google Meet.",
    );
  }

  const meetClient = new SpacesServiceClient({
    authClient: authorizedClient.oauth2Client,
  });
  let space;
  try {
    [space] = await meetClient.createSpace({});
  } catch (error) {
    throw toGoogleMeetApiError(error, "Membuat ruang");
  }

  if (!space.name || !space.meetingUri) {
    throw new Error("Google Meet did not return meeting space details");
  }

  const session = await prisma.googleMeetSession.create({
    data: {
      user_id: userId,
      space_name: space.name,
      meeting_uri: space.meetingUri,
      meeting_code: space.meetingCode || null,
      title: normalizedTitle,
    },
  });

  return {
    sessionId: session.id,
    meetingUri: space.meetingUri,
    meetingCode: space.meetingCode,
    name: space.name,
    title: session.title,
    createdAt: session.created_at,
  };
};

const listSessions = async (userId) => {
  const sessions = await prisma.googleMeetSession.findMany({
    where: { user_id: userId },
    orderBy: { created_at: "desc" },
    take: 20,
    select: {
      id: true,
      meeting_uri: true,
      meeting_code: true,
      title: true,
      created_at: true,
    },
  });

  return sessions.map((session) => ({
    sessionId: session.id,
    meetingUri: session.meeting_uri,
    meetingCode: session.meeting_code,
    title: session.title,
    createdAt: session.created_at,
  }));
};

const timestampToMillis = (timestamp) => {
  if (timestamp instanceof Date) return timestamp.getTime();
  if (typeof timestamp === "string" || typeof timestamp === "number") {
    return new Date(timestamp).getTime();
  }
  if (timestamp && typeof timestamp === "object") {
    const seconds = Number(timestamp.seconds);
    const nanos = Number(timestamp.nanos || 0);
    if (Number.isFinite(seconds) && Number.isFinite(nanos)) {
      return seconds * 1000 + nanos / 1_000_000;
    }
  }
  return Number.NaN;
};

const formatTimestamp = (timestamp, conferenceStartTime) => {
  const timestampMillis = timestampToMillis(timestamp);
  const conferenceStartMillis = timestampToMillis(conferenceStartTime);
  if (!Number.isFinite(timestampMillis) || !Number.isFinite(conferenceStartMillis)) {
    return "--:--";
  }

  const seconds = Math.max(
    0,
    Math.floor((timestampMillis - conferenceStartMillis) / 1000),
  );
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
};

const getTranscriptForSession = async (userId, sessionId) => {
  const session = await prisma.googleMeetSession.findFirst({
    where: { id: sessionId, user_id: userId },
  });

  if (!session) throw new NotFoundError("Sesi Google Meet");

  const authorizedClient = await getAuthorizedGoogleClient(userId);
  if (!authorizedClient) {
    throw new UnauthorizedError("Akun Google belum terhubung.");
  }
  if (
    !hasOAuthScope(
      authorizedClient.storedTokens,
      MEETINGS_SPACE_CREATED_SCOPE,
    )
  ) {
    throw new UnauthorizedError(
      "Otorisasi Meet belum lengkap. Hubungkan ulang akun Google.",
    );
  }

  const meetClient = new ConferenceRecordsServiceClient({
    authClient: authorizedClient.oauth2Client,
  });
  const records = [];
  try {
    for await (const record of meetClient.listConferenceRecordsAsync({
      filter: `space.name = "${session.space_name}"`,
      pageSize: 100,
    })) {
      records.push(record);
    }
  } catch (error) {
    throw toGoogleMeetApiError(error, "Mengambil data konferensi");
  }

  if (records.length === 0) {
    throw new ConflictError(
      "Google Meet belum mencatat konferensi untuk ruang ini. Pastikan peserta sudah memulai meeting.",
    );
  }

  const completedRecord = records.find((record) => record.endTime);
  if (!completedRecord) {
    throw new ConflictError(
      "Meeting masih berlangsung. Akhiri meeting dan tunggu semua peserta keluar sebelum membuat rangkuman.",
    );
  }

  const transcripts = [];
  try {
    for await (const transcript of meetClient.listTranscriptsAsync({
      parent: completedRecord.name,
      pageSize: 100,
    })) {
      transcripts.push(transcript);
    }
  } catch (error) {
    throw toGoogleMeetApiError(error, "Mengambil daftar transkrip");
  }

  if (transcripts.length === 0) {
    throw new ConflictError(
      "Transkrip Meet belum tersedia. Pastikan transkripsi diizinkan oleh akun atau admin Google Workspace, lalu coba lagi nanti.",
    );
  }

  const transcript = transcripts.find(
    (item) =>
      item.state === "FILE_GENERATED" ||
      item.state === TRANSCRIPT_FILE_GENERATED,
  );
  if (!transcript) {
    throw new ConflictError(
      "Google Meet masih menyiapkan transkrip. Coba proses lagi beberapa saat.",
    );
  }

  const participants = new Map();
  try {
    for await (const participant of meetClient.listParticipantsAsync({
      parent: completedRecord.name,
      pageSize: 100,
    })) {
      const displayName =
        participant.signedinUser?.displayName ||
        participant.anonymousUser?.displayName ||
        participant.phoneUser?.displayName;
      if (participant.name && displayName) {
        participants.set(participant.name, displayName);
      }
    }
  } catch (error) {
    throw toGoogleMeetApiError(error, "Mengambil peserta konferensi");
  }

  const entries = [];
  try {
    for await (const entry of meetClient.listTranscriptEntriesAsync({
      parent: transcript.name,
      pageSize: 100,
    })) {
      if (entry.text?.trim()) entries.push(entry);
    }
  } catch (error) {
    throw toGoogleMeetApiError(error, "Mengambil isi transkrip");
  }

  if (entries.length === 0) {
    throw new ConflictError(
      "Transkrip Meet sudah dibuat tetapi tidak berisi percakapan yang dapat dirangkum.",
    );
  }

  entries.sort((first, second) => {
    const firstMillis = timestampToMillis(first.startTime);
    const secondMillis = timestampToMillis(second.startTime);
    if (!Number.isFinite(firstMillis) || !Number.isFinite(secondMillis)) {
      return 0;
    }
    return firstMillis - secondMillis;
  });

  const transcriptionText = entries
    .map((entry) => {
      const speaker =
        participants.get(entry.participant) || "Peserta tidak diketahui";
      const timestamp = formatTimestamp(
        entry.startTime,
        completedRecord.startTime,
      );
      return `[${timestamp}] ${speaker}: ${entry.text.trim()}`;
    })
    .join("\n");

  return { transcriptionText, title: session.title };
};

module.exports = {
  createAuthorizationUrl,
  consumeAuthorizationState,
  storeAuthorizationCode,
  getConnectionStatus,
  createMeeting,
  listSessions,
  getTranscriptForSession,
};
