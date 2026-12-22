// Сигналинг-сервер для Chess Club Online (PeerJS / WebSocket).
// Сервер не хранит партии и не проверяет ходы: он только помогает
// двум браузерам найти друг друга. Дальше ходы идут напрямую (WebRTC).
const { PeerServer } = require('peer');

const PORT = process.env.PORT || 9000;

PeerServer({
  port: PORT,
  path: '/',              // клиент подключается к wss://<хост>/peerjs
  proxied: true,          // Render стоит за прокси
  allow_discovery: false, // не отдаём список всех открытых комнат
});

console.log(`Chess Club signaling server on :${PORT}`);
