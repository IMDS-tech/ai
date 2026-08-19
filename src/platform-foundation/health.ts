export type HealthStatus = {
  status: "ok";
  product: string;
  version: string;
};

export type ReadinessStatus = {
  status: "ready" | "not_ready";
  checks: Record<string, boolean>;
};

export function health(product: string, version: string): HealthStatus {
  return { status: "ok", product, version };
}

export async function readiness(
  checks: Record<string, () => Promise<boolean>>,
): Promise<ReadinessStatus> {
  const entries = await Promise.all(
    Object.entries(checks).map(async ([name, check]) => {
      try {
        return [name, await check()] as const;
      } catch {
        return [name, false] as const;
      }
    }),
  );
  const resolved = Object.fromEntries(entries);
  return {
    status: Object.values(resolved).every(Boolean) ? "ready" : "not_ready",
    checks: resolved,
  };
}
