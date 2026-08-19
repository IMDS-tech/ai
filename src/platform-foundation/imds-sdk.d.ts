// Bootstrap declarations keep the template type-checkable before the private
// @imds SDK packages are distributed to product repositories. The imports in
// application code remain the canonical @imds package names.
declare module "@imds/contracts" {
  export type ProductKey = string;
  export type MeContext = {
    user: unknown;
    tenant: { id: string; branchId?: string };
    roles: string[];
    permissions: string[];
    products: unknown[];
    branches?: Array<{
      id: string;
      code: string;
      name: string;
      status: string;
    }>;
    accessScopes?: Array<{
      id: string;
      role: string;
      type: "organization" | "branch" | "product" | "branch_product";
      branchId?: string;
      productCode?: string;
      permissions: string[];
    }>;
  };
}

declare module "@imds/auth" {
  import type { MeContext, ProductKey } from "@imds/contracts";
  export function authorizeScopedAccess(
    context: MeContext,
    request: {
      branchId?: string;
      productKey?: ProductKey;
      moduleKey?: string;
      permission?: string;
    },
  ): { allowed: boolean; reason?: string };
}

declare module "@imds/product-sdk" {
  export type ProductManifest = {
    productKey: string;
    displayName: string;
    routes: unknown[];
    modules: unknown[];
    [key: string]: unknown;
  };
}
