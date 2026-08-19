import type { IncomingMessage, ServerResponse } from "node:http";

import { health, readiness } from "./health.js";

export type HealthHandlerOptions = {
  productCode: string;
  version: string;
  readinessChecks: Record<string, () => Promise<boolean>>;
};

function json(response: ServerResponse, status: number, body: unknown): void {
  response.statusCode = status;
  response.setHeader("content-type", "application/json; charset=utf-8");
  response.end(JSON.stringify(body));
}

export function createHealthHandler(options: HealthHandlerOptions) {
  return async (
    request: IncomingMessage,
    response: ServerResponse,
  ): Promise<boolean> => {
    if (request.method === "GET" && request.url === "/healthz") {
      json(response, 200, health(options.productCode, options.version));
      return true;
    }
    if (request.method === "GET" && request.url === "/readyz") {
      const result = await readiness(options.readinessChecks);
      json(response, result.status === "ready" ? 200 : 503, result);
      return true;
    }
    return false;
  };
}
