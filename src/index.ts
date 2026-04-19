import { Client, GatewayIntentBits, TextChannel } from "discord.js";
import dotenv from "dotenv";
import cron from "node-cron";

import { handleWelcome } from "./events/guildMemberAdd.js";
import {
  fetchCryptoPrice,
  fetchCryptoNews,
  fetchEconomyNews,
  fetchYouTubeVideo,
} from "./services/marketAggregator.js";

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

let lastVideoUrl = "";
let lastCryptoUrl = "";
let lastEcoUrl = "";

client.once("clientReady", () => {
  console.log(`🚀 Bot is online! Logged in as ${client.user?.tag}`);

  cron.schedule("*/30 * * * *", async () => {
    console.log("🔄 Mengecek update market & YouTube...");

    const channelId = process.env.CHANNEL_MARKET_UPDATES;
    if (!channelId) return;

    const channel = client.channels.cache.get(channelId) as TextChannel;
    if (!channel) return;

    const targetYoutubeChannelId = "UCNye-wNBqNL5ZzHSJj3l8Bg";
    const latestVideo = await fetchYouTubeVideo(targetYoutubeChannelId);

    if (latestVideo && latestVideo.link !== lastVideoUrl) {
      lastVideoUrl = latestVideo.link;

      const pings =
        "@everyone <@&1486400148140724484> <@&1492935206343278672> <@&1494695492632973524>";

      channel.send(
        `${pings}\n📺 **${latestVideo.author}** telah merilis video baru!\n${latestVideo.link}`,
      );
    }

    const price = await fetchCryptoPrice();
    const cryptoNews = await fetchCryptoNews();
    const ecoNews = await fetchEconomyNews();

    if (cryptoNews && cryptoNews.link !== lastCryptoUrl) {
      lastCryptoUrl = cryptoNews.link;
      const priceText = price
        ? `**Bitcoin (BTC):** $${price.toLocaleString()}\n\n`
        : "";

      channel.send(
        `🪙 **CRYPTO MARKET UPDATE** 🪙\n\n${priceText}📰 **Latest in Crypto:**\n**${cryptoNews.title}**\n${cryptoNews.link}`,
      );
    }

    if (ecoNews && ecoNews.link !== lastEcoUrl) {
      lastEcoUrl = ecoNews.link;

      channel.send(
        `🌍 **GLOBAL ECONOMY WATCH** 🌍\n\n📰 **Macro/Micro Highlights:**\n**${ecoNews.title}**\n${ecoNews.link}`,
      );
    }
  });
});

handleWelcome(client);

client.login(process.env.DISCORD_TOKEN);
