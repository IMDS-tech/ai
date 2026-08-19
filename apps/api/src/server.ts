import { randomUUID } from "node:crypto";
import http, { type IncomingMessage, type ServerResponse } from "node:http";

import { loadConfig } from "./config.js";
import { createHealthPayload } from "./health.js";

const config = loadConfig();

function writeJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
  requestId: string,
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "x-request-id": requestId,
    "cache-control": "no-store",
  });
  res.end(body);
}

function requestIdFor(req: IncomingMessage): string {
  const incoming = req.headers["x-request-id"];
  if (typeof incoming === "string" && incoming.trim() !== "") {
    return incoming.trim().slice(0, 128);
  }
  return randomUUID();
}

const server = http.createServer((req, res) => {
  const requestId = requestIdFor(req);
  const url = new URL(req.url ?? "/", "http://localhost");

  if (req.method === "GET" && url.pathname === "/healthz") {
    writeJson(res, 200, createHealthPayload("liveness"), requestId);
    return;
  }

  if (req.method === "GET" && url.pathname === "/readyz") {
    writeJson(res, 200, createHealthPayload("readiness"), requestId);
    return;
  }

  if (
    req.method === "GET" &&
    url.pathname === "/api/products/ai/v1/meta"
  ) {
    writeJson(
      res,
      200,
      {
        productId: "ai",
        apiVersion: "v1",
        environment: config.appEnv,
      },
      requestId,
    );
    return;
  }

  writeJson(
    res,
    404,
    {
      error: "not_found",
      message: "Route not found",
    },
    requestId,
  );
});

server.listen(config.port, "0.0.0.0", () => {
  console.log(
    JSON.stringify({
      level: "info",
      message: "template product api listening",
      port: config.port,
      environment: config.appEnv,
    }),
  );
});

function shutdown(signal: string): void {
  console.log(JSON.stringify({ level: "info", message: "shutdown", signal }));
  server.close((error) => {
    if (error) {
      console.error(JSON.stringify({ level: "error", message: error.message }));
      process.exitCode = 1;
    }
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
