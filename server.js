// server.js
// Simple Node.js web server on port 3000 that writes data.json with local timedate

const fs = require('fs');
const path = require('path');
const http = require('http');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

function formatLocalISOWithOffset(date = new Date()) {
  // Build YYYY-MM-DDTHH:mm:ss±HH:MM using local time and timezone offset
  const pad = (n) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hour = pad(date.getHours());
  const minute = pad(date.getMinutes());
  const second = pad(date.getSeconds());

  const tzMinutes = -date.getTimezoneOffset(); // e.g., -180 for -03:00 becomes 180
  const sign = tzMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(tzMinutes);
  const tzH = pad(Math.floor(abs / 60));
  const tzM = pad(abs % 60);

  return `${year}-${month}-${day}T${hour}:${minute}:${second}${sign}${tzH}:${tzM}`;
}

function writeDataFile() {
  const payload = { timedate: formatLocalISOWithOffset(new Date()) };
  fs.writeFileSync(DATA_FILE, JSON.stringify(payload, null, 2));
  return payload;
}

// Generate data.json at startup
let lastPayload = writeDataFile();

const server = http.createServer((req, res) => {
  if (req.url === '/data') {
    // Refresh the file on each /data request to reflect current time
    lastPayload = writeDataFile();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(lastPayload, null, 2));
    return;
  }

  // Basic index
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <html>
      <head><meta charset="utf-8"><title>node_docker_app</title></head>
      <body style="font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;">
        <h1>Node Docker App</h1>
        <p>Servidor rodando na porta ${PORT}.</p>
        <p>O arquivo <code>data.json</code> é gerado com a data/hora local (incluindo o offset do fuso) em JSON.</p>
        <p>Veja agora em <a href="/data">/data</a>.</p>
      </body>
    </html>
  `);
});

server.listen(PORT, () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
