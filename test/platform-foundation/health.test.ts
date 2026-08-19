import { describe, expect, it } from "vitest";

import { readiness } from "../../src/platform-foundation/health.js";

describe("readiness", () => {
  it("fails closed when any dependency is not ready", async () => {
    const result = await readiness({
      database: async () => true,
      platformCore: async () => false,
    });
    expect(result.status).toBe("not_ready");
  });
});
