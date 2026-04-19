import express from "express";
import { Client, TextChannel } from "discord.js";

const app = express();
app.use(express.json());

export const startWebhookServer = (client: Client) => {
  app.post("/tv-alert", (req, res) => {
    const alertData = req.body;
    const marketChannelId = process.env.CHANNEL_MARKET_UPDATES;

    const channel = client.channels.cache.get(marketChannelId!) as TextChannel;

    if (channel) {
      channel.send(`🚨 **TRADINGVIEW ALERT** 🚨\n${alertData.message}`);
    }
    res.status(200).send("Alert Received");
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`📡 Webhook Server berjalan di port ${port}`);
  });
};
