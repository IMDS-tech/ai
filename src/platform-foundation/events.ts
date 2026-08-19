import type { ProductActor } from "./identity.js";

export type ProductEventEnvelope<TPayload> = {
  id: string;
  type: string;
  version: number;
  occurredAt: string;
  tenantId: string;
  branchId?: string;
  productCode: string;
  actor: ProductActor;
  correlationId?: string;
  payload: TPayload;
};

export type AuditEvent = {
  action: string;
  resourceType: string;
  resourceId?: string;
  outcome: "succeeded" | "denied" | "failed";
  metadata?: Record<string, unknown>;
};
