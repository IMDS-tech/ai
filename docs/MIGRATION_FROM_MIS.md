<!-- IMDS-MODULE-SPLIT: managed -->
# Migration from IMDS MIS to AI

## Baseline

Move only concrete assistant/agent/RAG/tooling code proven by the MIS inventory. AI consumes product APIs/contracts and never another product database directly.

## Extraction gate

A legacy module moves only after identifying:

1. source files and runtime entry points;
2. database tables, migrations and authoritative data owner;
3. API routes and public contracts;
4. workers, queues, cron/scheduled jobs and webhooks;
5. cross-module dependencies;
6. external/provider identifiers that must remain stable;
7. reconciliation and rollback strategy;
8. read-only import validation before authority cutover.

## Cutover rule

MIS remains authoritative until the target product passes reconciliation, runtime validation and an explicit cutover. This repository must not create a second uncontrolled source of truth.
