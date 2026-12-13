const { discordClient } = require("../../config/discord");
const {
  activeSpeakers,
  sessionSpeakers,
  getActiveVoiceSession,
} = require("../../services/discord/connectionVoice.service");

/**
 * Format GuildMember object into safe JSON DTO with speaking status
 */
const formatVoiceMember = (m) => {
  const isSpeaking = activeSpeakers.has(m.id);
  const hasSpoken = sessionSpeakers.has(m.id);
  const highestRole = m.roles?.highest?.name;
  const roleName =
    highestRole && highestRole !== "@everyone"
      ? highestRole
      : m.user?.bot
      ? "Bot"
      : "Peserta";

  return {
    id: m.id,
    name: m.displayName || m.user?.username || m.id,
    username: m.user?.username || m.displayName || m.id,
    avatar: m.displayAvatarURL
      ? m.displayAvatarURL({ size: 64 })
      : m.user?.displayAvatarURL
      ? m.user.displayAvatarURL({ size: 64 })
      : null,
    isBot: Boolean(m.user?.bot),
    role: roleName,
    isMuted: Boolean(m.voice?.selfMute || m.voice?.serverMute),
    isDeaf: Boolean(m.voice?.selfDeaf || m.voice?.serverDeaf),
    isSpeaking,
    hasSpoken,
  };
};

/**
 * Helper to extract voice channels and their current members from a guild
 */
const getGuildVoiceChannels = async (guild) => {
  const channels = await guild.channels.fetch();
  const voiceChannels = [];
  channels.forEach((ch) => {
    if (ch && (ch.isVoiceBased?.() || ch.type === 2)) {
      const channelMembers = ch.members ? ch.members.map(formatVoiceMember) : [];
      voiceChannels.push({
        id: ch.id,
        name: ch.name,
        type: ch.type,
        memberCount: channelMembers.length,
        members: channelMembers,
      });
    }
  });

  return voiceChannels;
};

/**
 * GET /discord/status
 * Returns bot online state, user tag, client ID, guilds with auto-scanned voice channels
 */
const discordStatusController = async (req, res) => {
  try {
    const isReady = discordClient.isReady();
    const REQUIRED_PERMISSIONS = "3146752";
    const clientId =
      discordClient.user?.id ??
      process.env.DISCORD_CLIENT_ID ??
      process.env.DISCORD_APPLICATION_ID ??
      null;

    const inviteUrl = clientId
      ? `https://discord.com/oauth2/authorize?client_id=${clientId}&permissions=${REQUIRED_PERMISSIONS}&scope=bot`
      : null;

    const guilds = isReady
      ? discordClient.guilds.cache.map((guild) => ({
          id: guild.id,
          name: guild.name,
          memberCount: guild.memberCount,
        }))
      : [];

    return res.json({
      online: isReady,
      user: discordClient.user?.tag ?? null,
      clientId,
      guilds,
      activeVoiceSession: getActiveVoiceSession(),
      inviteUrl,
    });
  } catch (error) {
    console.error("discordStatusController error:", error);
    return res.status(500).json({
      message: "Gagal mengambil status Discord",
      error: error.message,
    });
  }
};

/**
 * GET /discord/channels?guildId=...
 * Scans and returns all voice channels in a specific guild
 */
const getVoiceChannelsController = async (req, res) => {
  try {
    if (!discordClient.isReady()) {
      return res.status(503).json({
        message: "Discord bot belum siap atau offline",
        channels: [],
      });
    }

    const guildId =
      req.query.guildId ||
      discordClient.guilds.cache.first()?.id ||
      process.env.GUILD_ID;

    if (!guildId) {
      return res.status(400).json({
        message: "guildId diperlukan untuk memindai voice channels",
        channels: [],
      });
    }

    let guild = discordClient.guilds.cache.get(guildId);
    if (!guild) {
      try {
        guild = await discordClient.guilds.fetch(guildId);
      } catch (err) {
        return res.status(404).json({
          message: `Server/Guild dengan ID ${guildId} tidak ditemukan`,
          channels: [],
        });
      }
    }

    const channels = await getGuildVoiceChannels(guild);

    return res.json({
      guildId,
      guildName: guild.name,
      channels,
    });
  } catch (error) {
    console.error("getVoiceChannelsController error:", error);
    return res.status(500).json({
      message: "Gagal memindai channel Discord",
      error: error.message,
      channels: [],
    });
  }
};

/**
 * GET /discord/voice-members?guildId=...&channelId=...
 * Returns real members currently present in the voice channel with real-time speaking status
 */
const getVoiceMembersController = async (req, res) => {
  try {
    if (!discordClient.isReady()) {
      return res.status(503).json({
        message: "Discord bot offline",
        count: 0,
        members: [],
      });
    }

    const activeSession = getActiveVoiceSession();
    const guildId =
      req.query.guildId || activeSession?.guildId || process.env.GUILD_ID;
    const channelId =
      req.query.channelId ||
      activeSession?.channelId ||
      process.env.VOICE_CHANNEL_ID;

    if (!guildId || !channelId) {
      return res.status(400).json({
        message: "guildId dan channelId diperlukan untuk melihat peserta voice channel",
        count: 0,
        members: [],
      });
    }

    let guild = discordClient.guilds.cache.get(guildId);
    if (!guild) {
      try {
        guild = await discordClient.guilds.fetch(guildId);
      } catch (error) {
        return res.status(404).json({
          message: `Server/Guild dengan ID "${guildId}" tidak ditemukan`,
          count: 0,
          members: [],
        });
      }
    }

    let channel = guild.channels.cache.get(channelId);
    if (!channel) {
      try {
        channel = await guild.channels.fetch(channelId);
      } catch (error) {
        channel = null;
      }
    }

    if (!channel || !channel.isVoiceBased()) {
      return res.status(404).json({
        message: `Voice channel dengan ID "${channelId}" tidak ditemukan di server yang dipilih`,
        count: 0,
        members: [],
      });
    }

    const members = channel.members
      ? channel.members.map(formatVoiceMember)
      : [];

    return res.json({
      channelId,
      channelName: channel.name,
      guildId: channel.guild?.id || guildId,
      guildName: channel.guild?.name || "",
      count: members.length,
      members,
    });
  } catch (error) {
    console.error("getVoiceMembersController error:", error);
    return res.status(500).json({
      message: "Gagal mengambil daftar peserta voice channel",
      error: error.message,
      count: 0,
      members: [],
    });
  }
};

module.exports = {
  discordStatusController,
  getVoiceChannelsController,
  getVoiceMembersController,
};
