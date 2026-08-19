import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { parse } from "yaml";

const product = parse(await readFile("imds-product.yaml", "utf8"));
const ui = JSON.parse(await readFile("product-ui.manifest.json", "utf8"));

assert.equal(product.apiVersion, "imds.kz/v1alpha1");
assert.equal(product.kind, "Product");
assert.match(product.metadata.id, /^[a-z][a-z0-9-]*$/);
assert.equal(product.spec.plane, "product");
assert.equal(product.spec.data.isolation, "dedicated-database");
assert.equal(product.spec.data.rlsRequired, true);
assert.equal(product.spec.data.tenantColumn, "tenant_id");
assert.equal(product.spec.data.crossProductDatabaseAccess, "forbidden");
assert.equal(product.spec.security.authorization, "backend-enforced");
assert.equal(product.spec.security.secrets, "references-only");
assert.equal(product.spec.deployment.strategy, "rolling");
assert.equal(product.spec.deployment.maxUnavailable, 0);
assert.equal(product.spec.integration.apiBasePath, ui.apiBasePath);
assert.equal(product.metadata.id, ui.productId);

const forbiddenPlacementKeys = new Set([
  "node",
  "nodeId",
  "node_id",
  "host",
  "hostname",
  "ip",
  "publicIp",
  "privateIp",
  "placement",
  "cluster",
  "clusterId",
]);

function rejectPlacement(value, path = "root") {
  if (Array.isArray(value)) {
    value.forEach((entry, index) =>
      rejectPlacement(entry, `${path}[${index}]`),
    );
    return;
  }

  if (value === null || typeof value !== "object") return;

  for (const [key, child] of Object.entries(value)) {
    assert.equal(
      forbiddenPlacementKeys.has(key),
      false,
      `${path}.${key} is deployment placement and must not live in a Product manifest`,
    );
    rejectPlacement(child, `${path}.${key}`);
  }
}

rejectPlacement(product);

const forbiddenUiKeys = new Set([
  "runtime",
  "deployment",
  "database",
  "node",
  "placement",
  "secrets",
]);

function rejectInfraFromUi(value, path = "ui") {
  if (Array.isArray(value)) {
    value.forEach((entry, index) =>
      rejectInfraFromUi(entry, `${path}[${index}]`),
    );
    return;
  }

  if (value === null || typeof value !== "object") return;

  for (const [key, child] of Object.entries(value)) {
    assert.equal(
      forbiddenUiKeys.has(key),
      false,
      `${path}.${key} is infrastructure/deployment data and must not live in the UI manifest`,
    );
    rejectInfraFromUi(child, `${path}.${key}`);
  }
}

rejectInfraFromUi(ui);
console.log("product manifests are valid");
