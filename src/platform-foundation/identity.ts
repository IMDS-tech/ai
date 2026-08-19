export type HumanActor = {
  type: "human";
  userId: string;
  sessionId?: string;
};

export type ServiceActor = {
  type: "service";
  servicePrincipalId: string;
  credentialId?: string;
};

export type ProductActor = HumanActor | ServiceActor;

export type TenantExecutionContext = {
  tenantId: string;
  branchId?: string;
  actor: ProductActor;
  correlationId?: string;
};
