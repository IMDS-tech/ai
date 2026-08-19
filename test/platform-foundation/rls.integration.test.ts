import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import pg from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const { Client } = pg;
const databaseUrl = process.env.DATABASE_URL;
const describeDatabase = databaseUrl ? describe : describe.skip;

describeDatabase("tenant and branch RLS", () => {
  let admin: InstanceType<typeof Client>;
  let app: InstanceType<typeof Client>;

  beforeAll(async () => {
    admin = new Client({ connectionString: databaseUrl });
    await admin.connect();
    const migration = await readFile(
      "migrations/900_platform_foundation.sql",
      "utf8",
    );
    await admin.query(migration);
    await admin.query(`
      do $$
      begin
        if not exists (select 1 from pg_roles where rolname = 'imds_product_test_app') then
          create role imds_product_test_app login password 'ci-only-test-password' nosuperuser nobypassrls;
        end if;
      end
      $$;
      grant usage on schema product to imds_product_test_app;
      grant select, insert, update, delete on product.example_records to imds_product_test_app;
      truncate table product.example_records;
    `);

    const appUrl = new URL(databaseUrl!);
    appUrl.username = "imds_product_test_app";
    appUrl.password = "ci-only-test-password";
    app = new Client({ connectionString: appUrl.toString() });
    await app.connect();
  });

  afterAll(async () => {
    await app?.end();
    await admin?.end();
  });

  it("denies by default and isolates tenants and branches", async () => {
    const tenantA = randomUUID();
    const tenantB = randomUUID();
    const branchA = randomUUID();
    const branchB = randomUUID();

    await app.query("begin");
    await app.query("select set_config('app.tenant_id', $1, true)", [tenantA]);
    await app.query("select set_config('app.branch_id', $1, true)", [branchA]);
    await app.query(
      "insert into product.example_records (id, tenant_id, branch_id, name) values ($1,$2,$3,$4)",
      [randomUUID(), tenantA, branchA, "Tenant A / Branch A"],
    );
    await app.query("commit");

    await admin.query(
      "insert into product.example_records (id, tenant_id, branch_id, name) values ($1,$2,$3,$4),($5,$6,$7,$8)",
      [
        randomUUID(),
        tenantA,
        branchB,
        "Tenant A / Branch B",
        randomUUID(),
        tenantB,
        branchA,
        "Tenant B / Branch A",
      ],
    );

    const withoutContext = await app.query(
      "select name from product.example_records",
    );
    expect(withoutContext.rows).toHaveLength(0);

    await app.query("begin");
    await app.query("select set_config('app.tenant_id', $1, true)", [tenantA]);
    await app.query("select set_config('app.branch_id', $1, true)", [branchA]);
    const visible = await app.query(
      "select name from product.example_records order by name",
    );
    expect(visible.rows.map((row) => row.name)).toEqual([
      "Tenant A / Branch A",
    ]);

    await expect(
      app.query(
        "insert into product.example_records (id, tenant_id, branch_id, name) values ($1,$2,$3,$4)",
        [randomUUID(), tenantB, branchA, "Forbidden"],
      ),
    ).rejects.toThrow();
    await app.query("rollback");
  });
});
