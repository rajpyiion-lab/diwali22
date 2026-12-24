/**
 * Zero-dependency Diwali Festival & 2-Device Multiplayer LAN Server.
 * Run with: node server.js
 * Both devices on the same Wi-Fi can connect to the printed LAN URL!
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const root = __dirname;
const PREFERRED_PORTS = [3000, 5500, 5173, 0];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".zip": "application/zip",
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
};

// Active multiplayer rooms: code -> { host, guest, clients: Map<playerId, res>, createdAt }
const rooms = new Map();
let activePort = 3000;

function getLanIPs() {
  const ips = [];
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        ips.push(net.address);
      }
    }
  }
  return ips;
}

function makeRoomCode() {
  let code;
  do {
    code = String(1000 + Math.floor(Math.random() * 9000));
  } while (rooms.has(code));
  return code;
}

function readJson(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      if (body.length < 65536) body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(body || "{}"));
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(data));
}

function broadcast(room, payload, excludeId = null) {
  const msg = `data: ${JSON.stringify(payload)}\n\n`;
  for (const [id, clientRes] of room.clients.entries()) {
    if (id === excludeId) continue;
    try {
      clientRes.write(msg);
    } catch {
      room.clients.delete(id);
    }
  }
}

// Cleanup stale empty rooms periodically
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms.entries()) {
    if (room.clients.size === 0 && now - room.createdAt > 120000) {
      rooms.delete(code);
    }
  }
}, 30000);

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const urlPath = parsed.pathname;

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  // Server LAN info endpoint so the UI can show the exact join URL for Device 2
  if (urlPath === "/api/info" && req.method === "GET") {
    const ips = getLanIPs();
    return sendJson(res, 200, {
      port: activePort,
      ips,
      urls: ips.map((ip) => `http://${ip}:${activePort}`),
      localUrl: `http://127.0.0.1:${activePort}`,
    });
  }

  // Host creates a 4-digit room
  if (urlPath === "/api/room/create" && req.method === "POST") {
    const code = makeRoomCode();
    const playerId = `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    rooms.set(code, {
      code,
      hostId: playerId,
      guestId: null,
      clients: new Map(),
      createdAt: Date.now(),
    });
    const ips = getLanIPs();
    return sendJson(res, 200, {
      ok: true,
      code,
      playerId,
      role: "host",
      team: "saffron",
      joinUrls: ips.map((ip) => `http://${ip}:${activePort}`),
    });
  }

  // Second device joins an existing room
  if (urlPath === "/api/room/join" && req.method === "POST") {
    const body = await readJson(req);
    const code = String(body.code || "").trim();
    const room = rooms.get(code);
    if (!room) {
      return sendJson(res, 404, { ok: false, error: "Room not found. Check the 4-digit code!" });
    }
    if (room.guestId && room.clients.has(room.guestId)) {
      return sendJson(res, 409, { ok: false, error: "Room already has 2 players!" });
    }
    const playerId = `p-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    room.guestId = playerId;
    return sendJson(res, 200, {
      ok: true,
      code,
      playerId,
      role: "guest",
      team: "cyan",
    });
  }

  // Server-Sent Events stream for instant real-time updates
  if (urlPath === "/api/room/stream" && req.method === "GET") {
    const code = parsed.searchParams.get("code") || "";
    const playerId = parsed.searchParams.get("playerId") || "";
    const room = rooms.get(code);
    if (!room || !playerId) {
      res.writeHead(404);
      res.end("Room not found");
      return;
    }

    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    });
    res.write(": connected\n\n");
    room.clients.set(playerId, res);

    // Notify both players as soon as both are connected!
    if (room.clients.size >= 2 && room.hostId && room.guestId) {
      broadcast(room, { type: "ready", code });
    } else {
      res.write(`data: ${JSON.stringify({ type: "waiting", code })}\n\n`);
    }

    const keepAlive = setInterval(() => {
      try {
        res.write(": ping\n\n");
      } catch {
        clearInterval(keepAlive);
      }
    }, 15000);

    req.on("close", () => {
      clearInterval(keepAlive);
      room.clients.delete(playerId);
      broadcast(room, { type: "peer_left", playerId });
      if (room.guestId === playerId) room.guestId = null;
      if (room.clients.size === 0) rooms.delete(code);
    });
    return;
  }

  // Relay game action (move, fire, rematch, etc.) to the other device instantly
  if (urlPath === "/api/room/send" && req.method === "POST") {
    const body = await readJson(req);
    const code = String(body.code || "").trim();
    const playerId = String(body.playerId || "");
    const room = rooms.get(code);
    if (!room) return sendJson(res, 404, { ok: false });
    broadcast(room, { ...body.payload, from: playerId }, playerId);
    return sendJson(res, 200, { ok: true });
  }

  // Static files
  const safePath = path.normalize(urlPath === "/" ? "index.html" : urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const filePath = path.join(root, safePath);
  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-store, must-revalidate",
    });
    res.end(data);
  });
});

function start(i = 0) {
  const port = PREFERRED_PORTS[i];
  server.once("error", (err) => {
    if ((err.code === "EACCES" || err.code === "EADDRINUSE") && i + 1 < PREFERRED_PORTS.length) {
      start(i + 1);
    } else {
      console.error(err);
      process.exit(1);
    }
  });
  server.listen(port, "0.0.0.0", () => {
    activePort = server.address().port;
    const ips = getLanIPs();
    console.log("========================================");
    console.log("Diwali Festival + 2-Device Multiplayer!");
    console.log(`This PC:      http://127.0.0.1:${activePort}`);
    if (ips.length > 0) {
      ips.forEach((ip) => {
        console.log(`Other Device: http://${ip}:${activePort}`);
      });
    } else {
      console.log("Connect both devices to the same Wi-Fi to see LAN IP.");
    }
    console.log("========================================");
  });
}

start();
