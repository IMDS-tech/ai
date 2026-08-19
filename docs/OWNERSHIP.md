<!-- IMDS-MODULE-SPLIT: managed -->
# AI ownership

Repository: `IMDS-tech/ai`

## Owns

- assistants, agents, prompts, model routing and agent runs
- tool definitions and audited tool execution
- knowledge bases, embeddings, retrieval/RAG, AI memory and guardrails
- evaluations, traces, usage/cost and human-handoff orchestration

## Does not own

- source-of-truth data owned by CRM, MIS, Marketing, Schedule, Finance or Contracts
- direct reads/writes to another product database
- provider credentials/secrets

## Platform constraints

- Organization/branch/user/membership/RBAC remain Platform Core concerns.
- Generic OAuth, credentials, webhook ingress and provider connection metadata remain Integration Plane concerns.
- This product never reads or writes another product database directly.
- Cross-product synchronous flows use APIs; asynchronous flows use versioned events/outbox.
