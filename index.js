const express = require('express');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// BotFather bergan tokeningiz
const BOT_TOKEN = '9118079370:AAGGT2RRLHLvvBhx_aOMAZHoZLFJjAZpbYc';

// Telegram'dan kelgan initData ni tekshiruvchi funksiya
function verifyTelegramData(initData) {
  const urlParams = new URLSearchParams(initData);
  const hash = urlParams.get('hash');
  if (!hash) return false;

  urlParams.delete('hash');

  // Parametrlarni alifbo tartibida saralaymiz
  const dataCheckString = Array.from(urlParams.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');

  // Token yordamida maxfiy kalit yaratamiz
  const secretKey = crypto
    .createHmac('sha256', 'WebAppData')
    .update(BOT_TOKEN)
    .digest();

  // Imzoni hisoblaymiz
  const calculatedHash = crypto
    .createHmac('sha256', secretKey)
    .update(dataCheckString)
    .digest('hex');

  return calculatedHash === hash;
}

// 1. Login endpoint
app.post('/api/login', (req, res) => {
  const { initData, login, password } = req.body;

  if (!initData) {
    return res.status(400).json({ ok: false, error: 'initData yuborilmadi' });
  }

  const isValid = verifyTelegramData(initData);

  if (!isValid) {
    return res.status(403).json({ ok: false, error: 'Maʼlumotlar haqiqiy emas' });
  }

  // Foydalanuvchi ma'lumotlarini ajratib olamiz
  const urlParams = new URLSearchParams(initData);
  const userJson = urlParams.get('user');
  const user = userJson ? JSON.parse(userJson) : null;

  console.log('Login urinish:', { login, password, user: user?.first_name });

  res.json({
    ok: true,
    user: user
  });
});

// 2. Register endpoint
app.post('/api/register', (req, res) => {
  const { initData, name, login, password } = req.body;

  if (!initData) {
    return res.status(400).json({ ok: false, error: 'initData yuborilmadi' });
  }

  const isValid = verifyTelegramData(initData);

  if (!isValid) {
    return res.status(403).json({ ok: false, error: 'Maʼlumotlar haqiqiy emas' });
  }

  // Foydalanuvchi ma'lumotlarini ajratib olamiz
  const urlParams = new URLSearchParams(initData);
  const userJson = urlParams.get('user');
  const user = userJson ? JSON.parse(userJson) : null;

  console.log('Yangi foydalanuvchi:', { name, login, password, telegram: user?.first_name });

  res.json({
    ok: true,
    user: user || { first_name: name || 'Foydalanuvchi' }
  });
});

// Serverni ishga tushirish
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi!`);
});