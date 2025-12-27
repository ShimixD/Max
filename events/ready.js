const { Events, ActivityType } = require("discord.js");

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    client.user.setPresence({
      status: "online",
      activities: [
        {
          name: "Ayudando en Dokiland",
          type: ActivityType.Playing,
        },
      ],
    });

    console.log(`🤖 Bot conectado como ${client.user.tag}`);
  },
};