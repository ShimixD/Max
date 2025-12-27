const { SlashCommandBuilder, MessageFlags } = require("discord.js");
const ROLES_PERMITIDOS = ["1383489059049046147", "1383489036076843109"];
const ROL_VERIFICADO = "1383491378004365414";
const CANAL_LOGS = "1383488017078947870";

module.exports = {
  data: new SlashCommandBuilder()
    .setName("recordatorio")
    .setDescription("Enviar recordatorio de verificación a un usuario")
    .addUserOption((option) =>
      option
        .setName("usuario")
        .setDescription("Usuario a recordar")
        .setRequired(true)
    ),

  async execute(interaction) {
    const tieneRol = interaction.member.roles.cache.some((role) => ROLES_PERMITIDOS.includes(role.id));
    if (!tieneRol) return interaction.reply({ content: "❌ No tienes permiso para usar este comando.", flags: MessageFlags.Ephemeral });
    
    const usuario = interaction.options.getUser("usuario");
    const miembro = await interaction.guild.members.fetch(usuario.id);
    if (miembro.roles.cache.has(ROL_VERIFICADO)) {
      return interaction.reply({
        content: "✅ Ese usuario ya está verificado. No es necesario enviarle un recordatorio.",
        flags: MessageFlags.Ephemeral,
      });
    }

    try {
      await usuario.send(
        `# ⏰ **Recordatorio de verificación**\n\n` +
        `Aún tienes tiempo para verificarte.\n` +
        `📝 Escribe en el canal: <#1423433759826513970>\n\n` +
        `⚠️ Si no lo haces a tiempo, podrías ser expulsado.`
      );

      const canalLogs = await interaction.guild.channels.fetch(CANAL_LOGS);
      if (canalLogs) {
        canalLogs.send(
          `📩 **Recordatorio enviado**\n` +
          `👤 Usuario: ${usuario} (${usuario.tag})\n` +
          `🛠️ Enviado por: ${interaction.user}`
        );
      }

      await interaction.reply({ content: `✅ Recordatorio enviado a **${usuario.tag}**`, flags: MessageFlags.Ephemeral });
    } catch (error) {
      await interaction.reply({ content: "❌ No se pudo enviar el DM (DMs cerrados).", flags: MessageFlags.Ephemeral });
    }
  },
};