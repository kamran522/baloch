# BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL

A simple, human-like WhatsApp AI chatbot powered by Kimi AI.
No commands. No menus. Just natural conversation.

---

## Install & Run

### Step 1 — Install
```bash
npm install
```

### Step 2 — Add your API key
```bash
cp .env.example .env
```
Edit `.env` and paste your Kimi API key.
Get it from: https://platform.moonshot.cn

### Step 3 — Start
```bash
npm start
```

### Step 4 — Scan QR
Scan the QR code with WhatsApp:
> WhatsApp → Settings → Linked Devices → Link a Device

---

## Fix Chrome error on Linux/EC2

```bash
sudo apt-get update && sudo apt-get install -y \
  libgbm1 libnss3 libatk1.0-0 libatk-bridge2.0-0 \
  libcups2 libdrm2 libxkbcommon0 libxcomposite1 \
  libxdamage1 libxfixes3 libxrandr2 libglib2.0-0 \
  libpango-1.0-0 libcairo2 libasound2 libx11-xcb1
```

---

## Run 24/7 with PM2

```bash
npm install -g pm2
pm2 start index.js --name baloch-cyber-cell-bot
pm2 save && pm2 startup
```

---

**Owner:** Kamran Hasil  
**Bot Name:** BALOCH CYBER CELL AI CHAT BOT BY KAMRAN HASIL
