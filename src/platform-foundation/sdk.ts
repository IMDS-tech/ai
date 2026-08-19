import { authorizeScopedAccess } from "@imds/auth";
import type { MeContext, ProductKey } from "@imds/contracts";

import { requireAllowed } from "./access-boundary.js";

export type ProductAccessRequest = {
  branchId?: string;
  productKey: ProductKey;
  moduleKey?: string;
  permission?: string;
};

export function requireProductAccess(
  context: MeContext,
  request: ProductAccessRequest,
): void {
  const decision = authorizeScopedAccess(context, request);
  requireAllowed(decision);
}
