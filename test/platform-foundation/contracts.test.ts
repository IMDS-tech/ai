import { describe, expect, it } from "vitest";

import type { SafeIntegrationConnection } from "../../src/platform-foundation/integrations.js";

describe("safe integration contracts", () => {
  it("does not require or expose a secret reference", () => {
    const connection: SafeIntegrationConnection = {
      id: "connection-1",
      definitionCode: "meta-whatsapp",
      displayName: "Primary WABA",
      status: "active",
      branchScope: "organization",
      config: { phoneNumberId: "safe-metadata" },
      hasSecretRef: true,
    };

    expect(connection.hasSecretRef).toBe(true);
    expect("secretRef" in connection).toBe(false);
    expect("secret_ref" in connection).toBe(false);
  });
});
