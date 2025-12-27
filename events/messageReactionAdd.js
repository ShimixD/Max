const { Events, EmbedBuilder } = require("discord.js");

module.exports = {
  name: Events.MessageReactionAdd,
  async execute(reaction, user) {
    if (user.bot || user.id === "680547329488453882") return;
    if (reaction.partial) await reaction.fetch();
    if (reaction.message.partial) await reaction.message.fetch();

    const mensaje = reaction.message;
    if (mensaje.author?.id === user.id) return;

    const canalLogs = await mensaje.guild.channels.fetch("1383488000146669619");
    if (!canalLogs) return;

    const embed = new EmbedBuilder()
      .setColor(0xFFD700)
      .setTitle("⭐ Nueva reacción")
      .addFields(
        { name: "Emoji", value: `${reaction.emoji}`, inline: true },
        { name: "Enlace", value: `[Ir al mensaje](${mensaje.url})`, inline: true },
        { name: "Reaccionó", value: `${user}` },
        { name: "Autor del mensaje", value: `${mensaje.author}`, inline: true },
      )
      .setTimestamp();

    canalLogs.send({ embeds: [embed] });
  },
};
