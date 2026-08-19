import assert from "node:assert/strict";
import test from "node:test";

import { createHealthPayload } from "../apps/api/src/health.js";
import { productModule } from "../apps/web/src/index.js";

test("health payload is deterministic when a clock is supplied", () => {
  const now = new Date("2026-01-01T00:00:00.000Z");
  assert.deepEqual(createHealthPayload("readiness", now), {
    status: "ok",
    service: "ai-api",
    kind: "readiness",
    timestamp: "2026-01-01T00:00:00.000Z",
  });
});

test("web module and API use the same product namespace", () => {
  assert.equal(productModule.productId, "template");
  assert.equal(productModule.apiBasePath, "/api/products/ai/v1");
  assert.equal(productModule.routeBase, "/products/ai");
});
