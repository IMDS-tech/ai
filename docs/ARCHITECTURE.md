# Product architecture contract

This repository is a template for one independently deployable IMDS product.
It is deliberately not a monolith template.

## Boundaries

- A logical Product is not a Product Instance, Runtime, Placement, Node, or Cluster.
- `imds-product.yaml` describes the deployable product contract, never a concrete node or IP address.
- `product-ui.manifest.json` describes App Shell UX integration only. It does not carry infrastructure state.
- Each product has its own API, version lifecycle, database, and database user.
- Cross-product database access is forbidden. Use APIs or the Event Bus.
- Tenant-owned tables use `tenant_id` plus PostgreSQL RLS. Application checks complement RLS; they do not replace it.
- Frontend entitlement checks are UX only. Backend authorization remains mandatory and independently enforced.
- Secrets are referenced by identity/name and injected by the runtime; secrets are never committed to manifests.

## Required runtime behavior

Every product exposes `/healthz` and `/readyz`, propagates request/trace context,
emits structured logs, and supports graceful shutdown. Business write APIs should
support idempotency where retries are possible.

## Platform SDK

Products consume versioned packages from `IMDS-tech/platform-sdk` for shared
contracts, auth context helpers, shell integration, events, and observability.
Do not copy those shared contracts into a product repository once the packages
are published and versioned.
