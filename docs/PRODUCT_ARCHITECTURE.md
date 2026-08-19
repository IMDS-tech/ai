# IMDS Product Repository Contract

This repository is a bounded context. It owns its database schema, migrations, API surface, events, and releases.

## Hard boundaries

- Organization is the tenant/security boundary.
- No grant means no access. Product code must fail closed.
- Human identity and service identity are distinct actor types.
- Product code consumes scoped authorization from `@imds/auth`; identity claims alone never grant product access.
- Tenant-aware tables use PostgreSQL RLS as defense in depth.
- Products never query another product database directly. Cross-product flows use APIs/events.
- Integration secrets are never stored in product configuration, frontend payloads, GitHub, or logs. Product contracts receive only safe metadata and `hasSecretRef`.
- AI/tool actions are constrained to the invoking user's effective permissions.
- Important product actions emit auditable events.
- Every deployment references an immutable version/artifact.

## Runtime context

Each tenant transaction sets `app.tenant_id`, optional `app.branch_id`, actor type, and exactly one human/service actor identifier. RLS policies deny access when tenant context is absent.

## Platform dependencies

Canonical SDK imports are `@imds/contracts`, `@imds/auth`, and `@imds/product-sdk`. The local ambient declarations are bootstrap-only until those private packages are distributed to product repositories; they must not become an alternate source of truth.

## Health contract

Every product exposes `/healthz` for process liveness and `/readyz` for dependency readiness. Readiness fails closed when a required dependency is unavailable.
