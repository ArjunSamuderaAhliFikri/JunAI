const { discordClient } = require("../../config/discord");
const { PermissionFlagsBits } = require("discord.js");
const {
  connectionVoiceService,
} = require("../../services/discord/connectionVoice.service");

const joinVoiceController = async (req, res) => {
  try {
    // Cek apakah bot sudah login/ready
    if (!discordClient.isReady()) {
      return res.status(503).json({
        message:
          "Discord bot belum siap. Tunggu beberapa detik lalu coba lagi.",
      });
    }

    // Prioritize the selected server and channel; environment defaults are for legacy clients.
    const guildId = req.body?.guildId || process.env.GUILD_ID;
    const channelId = req.body?.channelId || process.env.VOICE_CHANNEL_ID;

    if (!guildId || !channelId) {
      return res.status(400).json({
        message: "guildId dan channelId wajib ada (via request body atau .env)",
      });
    }

    let guild = discordClient.guilds.cache.get(guildId);

    if (!guild) {
      try {
        guild = await discordClient.guilds.fetch(guildId);
      } catch (error) {
        return res.status(404).json({
          message: `Guild dengan ID "${guildId}" tidak ditemukan. Pastikan bot sudah diundang ke server tersebut.`,
        });
      }
    }

    if (!guild) {
      return res.status(404).json({
        message: `Guild dengan ID "${guildId}" tidak ditemukan. Pastikan bot sudah diundang ke server tersebut.`,
      });
    }

    let channel;
    try {
      channel = await guild.channels.fetch(channelId);
    } catch (error) {
      channel = null;
    }

    if (!channel || !channel.isVoiceBased()) {
      return res.status(404).json({
        message: `Voice channel dengan ID "${channelId}" tidak ditemukan di server "${guild.name}".`,
      });
    }

    const botMember = guild.members.me;
    const permissions = botMember ? channel.permissionsFor(botMember) : null;
    if (
      !permissions?.has(PermissionFlagsBits.ViewChannel) ||
      !permissions.has(PermissionFlagsBits.Connect)
    ) {
      return res.status(403).json({
        message: "Bot memerlukan izin View Channel dan Connect pada voice channel ini.",
      });
    }

    await connectionVoiceService(channelId, guildId, guild);

    return res.status(200).json({
      debug: {
        guildName: guild.name,
        guildId,
        channelId,
      },
      message: "Joined voice channel successfully",
    });
  } catch (error) {
    console.error("Error joining voice channel:", error);
    return res.status(500).json({
      message: `Bot gagal bergabung ke voice channel: ${error.message}`,
    });
  }
};

module.exports = { joinVoiceController };
