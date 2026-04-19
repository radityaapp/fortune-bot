import { Client, TextChannel, GuildMember } from "discord.js";

export const handleWelcome = (client: Client): void => {
  client.on("guildMemberAdd", async (member: GuildMember) => {
    try {
      const welcomeChannelId = process.env.CHANNEL_WELCOME;
      if (!welcomeChannelId) return;

      const channel = (member.guild.channels.cache.get(welcomeChannelId) ||
        (await member.guild.channels.fetch(welcomeChannelId))) as TextChannel;

      if (channel) {
        await channel.send(
          `Halo <@${member.id}>, selamat datang di **Fortune Club**! 🚀\nSilakan perkenalkan diri kamu ya.`,
        );
      }
    } catch (error) {
      console.error("❌ Gagal mengirim pesan welcome:", error);
    }
  });
};
