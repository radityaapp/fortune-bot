import axios from "axios";
import Parser from "rss-parser";

const parser = new Parser();

export const fetchCryptoPrice = async (): Promise<number | null> => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd",
    );
    return response.data.bitcoin.usd;
  } catch (error) {
    console.error("❌ Gagal mengambil harga crypto:", error);
    return null;
  }
};

export const fetchCryptoNews = async (): Promise<any | null> => {
  try {
    const feed = await parser.parseURL("https://cointelegraph.com/rss");
    return feed.items[0];
  } catch (error) {
    console.error("❌ Gagal mengambil berita Crypto:", error);
    return null;
  }
};

export const fetchEconomyNews = async (): Promise<any | null> => {
  try {
    const feed = await parser.parseURL("https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20910258");
    return feed.items[0]; 
  } catch (error) {
    console.error("❌ Gagal mengambil berita Ekonomi:", error);
    return null;
  }
};

export const fetchYouTubeVideo = async (channelId: string): Promise<any | null> => {
  try {
    const feed = await parser.parseURL(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`);
    return feed.items[0];
  } catch (error) {
    console.error("❌ Gagal mengambil data YouTube:", error);
    return null;
  }
};