export type SafeIntegrationConnection = {
  id: string;
  definitionCode: string;
  displayName: string;
  status: "active" | "degraded";
  branchScope: "organization" | "selected";
  config: Record<string, unknown>;
  hasSecretRef: boolean;
};

export type EffectiveIntegrationLookup = {
  tenantId: string;
  productCode: string;
  branchId?: string;
};

export interface IntegrationLookupPort {
  listEffectiveConnections(
    input: EffectiveIntegrationLookup,
  ): Promise<SafeIntegrationConnection[]>;
}

// Deliberately absent from this contract: secret values and secret_ref.
