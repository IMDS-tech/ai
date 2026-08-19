/**
 * Product-shell metadata only.
 *
 * A real product should consume the versioned @imds/product-sdk package for
 * shell integration. UI visibility is never an authorization decision;
 * product APIs must enforce permissions and entitlements independently.
 */
export const productModule = Object.freeze({
  productId: "ai",
  routeBase: "/products/ai",
  apiBasePath: "/api/products/ai/v1",
  requiredEntitlements: ["product:ai"] as const,
});

export type ProductModuleDefinition = typeof productModule;
