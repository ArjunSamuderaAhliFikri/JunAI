const {
  joinVoiceChannel,
  getVoiceConnection,
  entersState,
  VoiceConnectionStatus,
} = require("@discordjs/voice");
const { handleUserSpeaking } = require("./recorder.service");

// Track status sesi voice dan pembicara aktif
let currentVoiceSession = null;
const activeSpeakers = new Set();
const sessionSpeakers = new Set();

const connectionVoiceService = async (VOICE_CHANNEL_ID, GUILD_ID, guild) => {
  const previousGuildId = currentVoiceSession?.guildId;
  const previousConnection = previousGuildId
    ? getVoiceConnection(previousGuildId)
    : null;
  if (previousConnection) {
    previousConnection.destroy();
  }
  currentVoiceSession = null;
  activeSpeakers.clear();
  sessionSpeakers.clear();

  const existingConnection = getVoiceConnection(GUILD_ID);
  if (existingConnection && existingConnection !== previousConnection) {
    existingConnection.destroy();
  }

  const connection = joinVoiceChannel({
    channelId: VOICE_CHANNEL_ID,
    guildId: GUILD_ID,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: false,
    selfMute: false,
  });

  const receiver = connection.receiver;
  receiver.speaking.on("start", (userId) => {
    activeSpeakers.add(userId);
    sessionSpeakers.add(userId);
    handleUserSpeaking(receiver, userId);
  });

  receiver.speaking.on("end", (userId) => {
    activeSpeakers.delete(userId);
    console.log(`User ${userId} is not speaking`);
  });

  try {
    await entersState(connection, VoiceConnectionStatus.Ready, 15_000);
  } catch (error) {
    connection.destroy();
    const joinError = new Error(
      "Bot gagal terhubung ke voice channel. Periksa izin View Channel dan Connect.",
    );
    joinError.cause = error;
    throw joinError;
  }

  const targetChannel = guild.channels.cache.get(VOICE_CHANNEL_ID);

  currentVoiceSession = {
    guildId: GUILD_ID,
    guildName: guild.name,
    channelId: VOICE_CHANNEL_ID,
    channelName: targetChannel ? targetChannel.name : VOICE_CHANNEL_ID,
    joinedAt: new Date().toISOString(),
  };

  return connection;
};

const getActiveVoiceSession = () => currentVoiceSession;
const getActiveSpeakers = () => Array.from(activeSpeakers);
const getSessionSpeakers = () => Array.from(sessionSpeakers);

module.exports = {
  connectionVoiceService,
  getActiveVoiceSession,
  getActiveSpeakers,
  getSessionSpeakers,
  activeSpeakers,
  sessionSpeakers,
};
