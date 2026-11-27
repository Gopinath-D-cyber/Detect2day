"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;
const STORE_PATH = path.join(ROOT_DIR, "data", "store.json");
const MAX_BODY_BYTES = 10 * 1024 * 1024;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function isValidStore(data) {
  return Boolean(
    data &&
    typeof data === "object" &&
    Array.isArray(data.cases) &&
    Array.isArray(data.evidence) &&
    Array.isArray(data.timeline) &&
    Array.isArray(data.threats)
  );
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function serveStatic(reqPath, res) {
  const cleanPath = reqPath === "/" ? "/index.html" : reqPath;
  const resolved = path.normalize(path.join(ROOT_DIR, cleanPath));
  if (!resolved.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  const ext = path.extname(resolved).toLowerCase();
  if (!MIME_TYPES[ext] || path.basename(resolved) === "server.js" || path.basename(resolved) === "package.json") {
    res.writeHead(404);
    res.end("Not Found");
    return;
  }

  fs.readFile(resolved, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext],
      "Cache-Control": "no-store"
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/api/health" && req.method === "GET") {
    sendJson(res, 200, { ok: true, storage: "data/store.json" });
    return;
  }

  if (urlPath === "/api/store" && req.method === "GET") {
    fs.readFile(STORE_PATH, "utf8", (err, raw) => {
      if (err) {
        sendJson(res, 500, { error: "Failed to read store.json" });
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        sendJson(res, 200, parsed);
      } catch (_) {
        sendJson(res, 500, { error: "Corrupted store.json" });
      }
    });
    return;
  }

  if (urlPath === "/api/store" && req.method === "PUT") {
    try {
      const raw = await readBody(req);
      const parsed = JSON.parse(raw);
      if (!isValidStore(parsed)) {
        sendJson(res, 400, { error: "Invalid store schema" });
        return;
      }
      const tempPath = STORE_PATH + ".tmp";
      fs.writeFileSync(tempPath, JSON.stringify(parsed, null, 2), "utf8");
      fs.renameSync(tempPath, STORE_PATH);
      sendJson(res, 200, { ok: true });
    } catch (err) {
      sendJson(res, 400, { error: err.message || "Invalid JSON body" });
    }
    return;
  }

  if (req.method === "GET") {
    serveStatic(urlPath, res);
    return;
  }

  res.writeHead(405);
  res.end("Method Not Allowed");
});

server.listen(PORT, () => {
  console.log(`Brainstormdf server listening on http://localhost:${PORT}`);
});
