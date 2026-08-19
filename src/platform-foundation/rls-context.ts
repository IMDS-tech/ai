import type { PoolClient } from "pg";

import type { TenantExecutionContext } from "./identity.js";

async function setLocal(
  client: PoolClient,
  key: string,
  value?: string,
): Promise<void> {
  await client.query("select set_config($1, $2, true)", [key, value ?? ""]);
}

export async function applyRlsContext(
  client: PoolClient,
  context: TenantExecutionContext,
): Promise<void> {
  await setLocal(client, "app.tenant_id", context.tenantId);
  await setLocal(client, "app.branch_id", context.branchId);
  await setLocal(client, "app.actor_type", context.actor.type);
  await setLocal(
    client,
    "app.user_id",
    context.actor.type === "human" ? context.actor.userId : undefined,
  );
  await setLocal(
    client,
    "app.service_principal_id",
    context.actor.type === "service"
      ? context.actor.servicePrincipalId
      : undefined,
  );
}

export async function withTenantTransaction<T>(
  client: PoolClient,
  context: TenantExecutionContext,
  fn: (client: PoolClient) => Promise<T>,
): Promise<T> {
  await client.query("begin");
  try {
    await applyRlsContext(client, context);
    const result = await fn(client);
    await client.query("commit");
    return result;
  } catch (error) {
    await client.query("rollback");
    throw error;
  }
}
