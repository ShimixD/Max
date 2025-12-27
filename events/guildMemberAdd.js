const { Events } = require("discord.js");

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    try {
      await member.send(
        `# 👋 **Bienvenido/a a ${member.guild.name}**\n\n` +
        `⏰ Tienes **1 semana** para verificarte.\n` +
        `📝 Escribe en el canal: <#1423433759826513970>\n\n` +
        `⚠️ Si no te verificas a tiempo, podrías ser expulsado.`
      );
    } catch {
      console.log(`No se pudo enviar DM a ${member.user.tag}`);
    }
  },
};
