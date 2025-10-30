import { Client, GatewayIntentBits } from "discord.js";
import fetch from "node-fetch";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const TOKEN = process.env.DISCORD_TOKEN;           
const TARGET_CHANNEL_ID = process.env.TARGET_CHANNEL_ID;  
const WORKER_URL = process.env.WORKER_URL;        

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.channel.id !== TARGET_CHANNEL_ID) return; // ignore other channels
  if (message.author.bot) return; // ignore bots

  console.log(`Sending message: ${message.content} from ${message.author.username}`);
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
