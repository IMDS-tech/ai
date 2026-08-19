export type HealthKind = "liveness" | "readiness";

export interface HealthPayload {
  status: "ok";
  service: "ai-api";
  kind: HealthKind;
  timestamp: string;
}

export function createHealthPayload(
  kind: HealthKind,
  now: Date = new Date(),
): HealthPayload {
  return {
    status: "ok",
    service: "ai-api",
    kind,
    timestamp: now.toISOString(),
  };
}
