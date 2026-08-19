import { describe, expect, it } from "vitest";

import {
  AccessDeniedError,
  requireAllowed,
} from "../../src/platform-foundation/access-boundary.js";

describe("product access boundary", () => {
  it("denies when no decision is supplied", () => {
    expect(() => requireAllowed(undefined)).toThrow(AccessDeniedError);
  });

  it("denies explicit negative decisions", () => {
    expect(() =>
      requireAllowed({ allowed: false, reason: "scope_denied" }),
    ).toThrow(/scope_denied/);
  });

  it("allows only an explicit positive decision", () => {
    expect(() => requireAllowed({ allowed: true })).not.toThrow();
  });
});
