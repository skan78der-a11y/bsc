const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = 5000;

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

function sendTelegramNotification(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const data = JSON.stringify({
    chat_id: TELEGRAM_CHAT_ID,
    text: message,
    parse_mode: 'HTML'
  });

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  const req = https.request(url, options, (res) => {
    let responseData = '';
    res.on('data', (chunk) => {
      responseData += chunk;
    });
    res.on('end', () => {
      if (res.statusCode === 200) {
        console.log('Telegram notification sent successfully');
      } else {
        console.error('Failed to send Telegram notification:', responseData);
      }
    });
  });

  req.on('error', (error) => {
    console.error('Error sending Telegram notification:', error.message);
  });

  req.write(data);
  req.end();
}

// Visit tracking middleware
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleString('en-US', { 
    timeZone: 'UTC',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
  
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'Unknown';
  const userAgent = req.headers['user-agent'] || 'Unknown';
  const path = req.path;
  
  if (!path.includes('.') || path === '/') {
    const message = `🔔 <b>New Website Visit</b>\n\n` +
                   `⏰ Time: ${timestamp} UTC\n` +
                   `📍 Path: ${path}\n` +
                   `🌐 IP: ${ip}\n` +
                   `💻 User Agent: ${userAgent.substring(0, 100)}`;
    
    sendTelegramNotification(message);
  }
  
  next();
});

// Disable caching to ensure users see updates immediately
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  next();
});

// Serve static files from the current directory
app.use(express.static(__dirname));

// Fallback to index.html for any route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
