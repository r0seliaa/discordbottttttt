const { Client, GatewayIntentBits } = require("discord.js");
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const TOKEN = process.env.DISCORD_TOKEN;           // Discord bot token
const TARGET_CHANNEL_ID = process.env.TARGET_CHANNEL_ID;  // Channel to monitor
const WORKER_URL = process.env.WORKER_URL;         // Cloudflare Worker endpoint

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.channel.id !== TARGET_CHANNEL_ID) return;
  if (message.author.bot) return; // ignore bots

  await fetch(WORKER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      author: message.author.username,
      content: message.content,
    }),
  });
});

client.login(TOKEN);
