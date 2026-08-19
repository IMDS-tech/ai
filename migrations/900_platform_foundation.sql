create schema if not exists product;

create table if not exists product.example_records (
  id uuid primary key,
  tenant_id uuid not null,
  branch_id uuid,
  name text not null,
  created_at timestamptz not null default now()
);

create index if not exists example_records_tenant_branch_idx
  on product.example_records (tenant_id, branch_id);

alter table product.example_records enable row level security;
alter table product.example_records force row level security;

drop policy if exists example_records_tenant_branch_isolation
  on product.example_records;

create policy example_records_tenant_branch_isolation
  on product.example_records
  for all
  using (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    and (
      branch_id is null
      or branch_id = nullif(current_setting('app.branch_id', true), '')::uuid
    )
  )
  with check (
    tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid
    and (
      branch_id is null
      or branch_id = nullif(current_setting('app.branch_id', true), '')::uuid
    )
  );
