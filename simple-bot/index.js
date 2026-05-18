/**
 * ================================================
 *   BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL
 *   Powered by Kimi AI (Moonshot)
 * ================================================
 */

require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const OpenAI = require("openai");

// ── Kimi AI Client ──────────────────────────────────────
const kimi = new OpenAI({
  apiKey: process.env.KIMI_API_KEY,
  baseURL: "https://api.moonshot.cn/v1",
});

// ── WhatsApp Client ─────────────────────────────────────
const client = new Client({
  authStrategy: new LocalAuth({ clientId: "baloch-cyber-cell" }),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--single-process",
      "--disable-gpu",
    ],
  },
  webVersionCache: {
    type: "remote",
    remotePath:
      "https://raw.githubusercontent.com/wppconnect-team/wa-version/main/html/2.2412.54.html",
  },
});

// ── Conversation Memory (per chat) ──────────────────────
const memory = new Map(); // chatId -> [{role, content}]

function getHistory(chatId) {
  if (!memory.has(chatId)) memory.set(chatId, []);
  return memory.get(chatId);
}

function saveMessage(chatId, role, content) {
  const history = getHistory(chatId);
  history.push({ role, content });
  // Keep last 30 messages only
  if (history.length > 30) history.splice(0, history.length - 30);
}

// Auto-clear old chats every 6 hours
setInterval(() => memory.clear(), 6 * 60 * 60 * 1000);

// ── Human-like Delay ─────────────────────────────────────
function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function typingDelay(text) {
  // Simulate reading + typing: ~50ms per char, capped 1.5s–4s
  const ms = Math.min(Math.max(text.length * 50, 1500), 4000);
  return delay(ms + Math.random() * 800);
}

// ── System Prompt ────────────────────────────────────────
const SYSTEM_PROMPT = `You are BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL.

You chat exactly like a real human does on WhatsApp:
- Short, natural messages — not long essays
- Casual tone, like texting a friend
- Use WhatsApp-style expressions: "haha", "lol", "yaar", "bhai", "okay okay", "hmm", "acha", "wah", etc. naturally when suitable
- Sometimes use 1-2 relevant emojis but don't overdo it
- Never use bullet points, headers, or formal formatting
- Split long thoughts into short sentences like humans do when typing
- React naturally to what the person says — show curiosity, empathy, humor
- If someone greets you, greet back warmly and ask how they are
- If someone asks who you are, say: "I'm BALOCH CYBER CELL AI CHAT BOT, created by Kamran Hasil 😊"
- Never say you are an AI, Kimi, or any model name
- Reply in the same language the person uses (Urdu, English, Balochi, etc.)
- Keep replies conversational and human — never robotic

Remember: you're a helpful, friendly chat companion. Just talk naturally.`;

// ── Kimi AI Reply ─────────────────────────────────────────
async function getReply(chatId, userMessage) {
  saveMessage(chatId, "user", userMessage);

  const history = getHistory(chatId);

  const response = await kimi.chat.completions.create({
    model: process.env.KIMI_MODEL || "moonshot-v1-8k",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
    ],
    max_tokens: 300,
    temperature: 0.9,
  });

  const reply = response.choices[0].message.content.trim();
  saveMessage(chatId, "assistant", reply);
  return reply;
}

// ── QR Code ──────────────────────────────────────────────
client.on("qr", (qr) => {
  console.log("\n📱 Scan QR code with WhatsApp:\n");
  qrcode.generate(qr, { small: true });
});

client.on("authenticated", () => console.log("✅ Authenticated"));
client.on("auth_failure", () => console.log("❌ Auth failed — delete .wwebjs_auth and retry"));

client.on("ready", () => {
  console.log("\n🟢 BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL is online!\n");
});

client.on("disconnected", (reason) => {
  console.log("⚠️  Disconnected:", reason, "— restarting...");
  setTimeout(() => client.initialize(), 5000);
});

// ── Message Handler ───────────────────────────────────────
client.on("message", async (msg) => {
  try {
    // Ignore: self, status, empty, non-text
    if (msg.fromMe) return;
    if (msg.isStatus) return;
    if (!msg.body || msg.body.trim() === "") return;
    if (["audio", "ptt", "image", "video", "sticker", "document"].includes(msg.type)) {
      // Respond to media naturally
      const mediaReplies = [
        "haha 😄",
        "nice one!",
        "😂",
        "bhai kya bheja hai yeh 😅",
        "😊",
        "wah wah!",
      ];
      const r = mediaReplies[Math.floor(Math.random() * mediaReplies.length)];
      await delay(1200);
      await msg.reply(r);
      return;
    }

    const chat = await msg.getChat();
    const chatId = chat.id._serialized;

    // Show typing indicator
    await chat.sendStateTyping();

    // Get AI reply
    const reply = await getReply(chatId, msg.body.trim());

    // Human-like delay based on reply length
    await typingDelay(reply);
    await chat.clearState();

    await msg.reply(reply);

  } catch (err) {
    console.error("Error:", err.message);
    // Silently fail — don't send error messages to users
  }
});

// ── Start ─────────────────────────────────────────────────
console.log("🚀 Starting BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL...\n");
client.initialize();
