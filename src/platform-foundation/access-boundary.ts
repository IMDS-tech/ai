export type AccessDecision = {
  allowed: boolean;
  reason?: string;
};

export class AccessDeniedError extends Error {
  readonly reason: string;

  constructor(reason = "scope_denied") {
    super(`Access denied: ${reason}`);
    this.name = "AccessDeniedError";
    this.reason = reason;
  }
}

export function requireAllowed(
  decision: AccessDecision | null | undefined,
): void {
  if (!decision?.allowed) {
    throw new AccessDeniedError(decision?.reason ?? "scope_denied");
  }
}
