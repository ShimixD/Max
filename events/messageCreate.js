const { Events } = require("discord.js");

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;

    const canalesPermitidos = ["1383490552917528749", "1383487700920697144", "1428940704243126325"];
    if (!canalesPermitidos.includes(message.channel.id)) return;

    const tieneImagen = message.attachments.some(att => att.contentType?.startsWith("image/"));
    if (tieneImagen) {
      try {
        await message.react("⭐");
      } catch (err) {
        console.error("No se pudo reaccionar:", err);
      }
    }
  },
};
