/** @format */

const { getIO } = require("../../config/socket");
const notificationService = require("./notification.service");
const { sendDiscordNotification } = require("./discordNotification.service");

/**
 * Dispatcher that coordinates saving notification to DB,
 * emitting real-time via Socket.IO, and sending to Discord.
 *
 * @param {Object} params
 * @param {string} params.title
 * @param {string} params.message
 * @param {'MEETING_REMINDER'|'MEETING_STARTED'|'MEETING_ENDED'} params.type
 * @param {number} params.userId
 * @param {boolean} [params.sendDiscord=true]
 */
const dispatchNotifications = async ({
  title,
  message,
  type = "MEETING_REMINDER",
  userIds,
  sendDiscord = true,
}) => {
  const notifications = await notificationService.createNotificationsForUsers({
    title,
    message,
    type,
    userIds,
  });

  const io = getIO();
  if (io) {
    notifications.forEach((notification) => {
      const userRoom = `user_${notification.user_id}`;
      io.to(userRoom).emit("notification:new", notification);
      io.emit("notification:broadcast", {
        id: notification.id,
        title: notification.title,
        type: notification.type,
        userId: notification.user_id,
        created_at: notification.created_at,
      });
    });
  }

  if (sendDiscord) {
    sendDiscordNotification({
      title,
      message,
      type,
    }).catch((err) => {
      console.error("❌ Failed to send Discord notification:", err.message);
    });
  }

  return notifications;
};

const dispatchNotification = async ({ userId, ...notification }) => {
  const [createdNotification] = await dispatchNotifications({
    ...notification,
    userIds: [userId],
  });

  return createdNotification;
};

module.exports = { dispatchNotification, dispatchNotifications };
