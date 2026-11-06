const { joinVoiceChannel, getVoiceConnection } = require("@discordjs/voice");
const { handleUserSpeaking } = require("./recorder.service");

// Track status sesi voice dan pembicara aktif
let currentVoiceSession = null;
const activeSpeakers = new Set();
const sessionSpeakers = new Set();

const connectionVoiceService = async (VOICE_CHANNEL_ID, GUILD_ID, guild) => {
  const existingConnection = getVoiceConnection(GUILD_ID);
  if (existingConnection) {
    console.log("Destroying existing voice connection...");
    existingConnection.destroy();
  }

  const connection = joinVoiceChannel({
    channelId: VOICE_CHANNEL_ID,
    guildId: GUILD_ID,
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: false,
    selfMute: false,
  });

  const targetChannel = guild.channels.cache.get(VOICE_CHANNEL_ID);

  currentVoiceSession = {
    guildId: GUILD_ID,
    guildName: guild.name,
    channelId: VOICE_CHANNEL_ID,
    channelName: targetChannel ? targetChannel.name : VOICE_CHANNEL_ID,
    joinedAt: new Date().toISOString(),
  };

  activeSpeakers.clear();
  sessionSpeakers.clear();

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
