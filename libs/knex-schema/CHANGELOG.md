# @cleverbrush/knex-schema

## 6.0.0

### Patch Changes

- ee2ba68: Upgrade OpenTelemetry to SDK 3.x and API 1.10. Applications using optional
  instrumentations or the underlying `NodeSDK` should upgrade their
  OpenTelemetry dependencies together. See the [v5-to-v6 migration guide](https://github.com/cleverbrush/framework/blob/master/docs/MIGRATION-v6.md).
  
  Build the framework with TypeScript 7.1.2 and refresh runtime dependencies.
- @cleverbrush/schema@6.0.0

## 5.2.0

### Patch Changes

- @cleverbrush/schema@5.2.0

## 5.1.0

### Patch Changes

- Updated dependencies [c38a5a2]
  - @cleverbrush/schema@5.1.0

## 5.0.0

### Major Changes

- d916566: Make Framework query builders immutable and infer row schemas automatically.

  Retain returned query builders, return synchronous builders from scopes and grouped predicates, and supply an explicit Framework object output schema for opaque raw SELECTs. Ordinary, aliased, polymorphic and ORM queries expose their row schemas directly. Projections replace scalar selections, and projected/aggregate/raw queries cannot perform entity writes. Reads and write-returning rows consistently preserve exact decimal/bigint strings, Date objects and SQL nulls.

  All published Framework packages advance together to the next major version. Tracked entity objects remain mutable.

  ### Migrating from v4.x to v5

  Remove `withRowSchema()` calls and retain each configured query instead of relying on mutation. Replace raw base-query overloads with explicit output contracts. See `libs/knex-schema/MIGRATION-v5.md` for the complete migration guide.

- c5b4dbc: Require Node.js 24+ consistently across all published packages. Correct the root and all published-package license files to BSD-3-Clause, matching package metadata and documentation, and verify license consistency in source and npm tarballs. See docs/MIGRATION-v5.md for migration guidance.

  Harden JWT key/algorithm and claim validation, cookie parsing/serialization, and request-body lifecycle handling. Require explicit authorization scope for bounded server idempotency; coalesce concurrent retries and capture full response bodies. Bound response caching and bypass private, no-store and cookie-setting responses.

  Preserve DI scope validation through factories and propagate registered optional-service failures. Fix batch response status/header capture, timeout abort-listener cleanup, concurrent deduplication response cloning, CLI database cleanup on validation/production-guard failures, and the missing client idempotency JavaScript export. Update security-sensitive dependencies and ensure OpenTelemetry disable flags override SDK defaults.

  Add regression tests, package-consumer smoke checks, package-level unit coverage floors, migration/security documentation and release validation gates.

### Minor Changes

- e43b72f: Add `parameter('name')` for callable PostgreSQL SELECT templates with schema-inferred positional arguments. Compile SQL, binding slots and decoding once on first invocation or `.toSQL(...)`; reuse them with independent values on later calls. `.query(...)` returns an ordinary composable bound reader.

  Support repeated names, grouped filters, fixed membership/range slots, alias joins, relation and STI/CTI customizers, and caller-owned transactions. Preserve storage types, null comparison semantics, result schemas, property navigation, and ORM identity tracking. Reject unsupported placeholder positions and unbound terminals or writes before execution.

- 6d3aecf: Add typed flat joined projections, aggregate expressions and scalar helpers
  with optional output schemas, and composite keyset pagination. Preserve parent
  ordering during eager loading and infer related-query customization types.
  Existing aggregate and single-column cursor APIs remain available unchanged.
  Export reusable SQL identifier validation, preserve schema inference throughout
  bound query factories, and document the public query/ORM APIs for IDE tooltips.
- cb5d622: Add immutable connection-independent query definitions with `query(Schema)`.
  Define typed reads once and supply a Knex connection or transaction through
  `definition(knex, ...values)`, `.query(knex, ...values)` or `.toSQL(knex, ...values)`.

  Preserve inferred parameters, projections, relation/variant schemas and existing
  connection-first APIs. Capture selectors/scopes/customizers once, compile SELECTs
  lazily per definition and actual Knex instance, and bind ordinary readers before
  native SQL composition, pagination or supported writes. Include runtime,
  declaration and PostgreSQL integration coverage and multi-file usage guidance.

- a90a491: Add opt-in immutable, detached PostgreSQL reads with projection-aware runtime
  schemas, precise decimal/bigint decoding, nested relation graphs and explicit
  STI/CTI branch schemas. Reuse result schemas directly in separately defined
  application mappings without duplicating projection schemas.

  Add `getSyncMapper()` with synchronous eligibility inferred through the existing
  `configure()` API, completeness checks, nested mapping propagation and runtime
  thenable guards. Existing queries and asynchronous mapping behavior are unchanged.

  Add application-agnostic typed metadata extension methods that retain metadata
  through immutable chains. Use these in database extensions without modifying
  global schema prototypes.

  Preserve typed function-schema compatibility in dependency injection when a
  function declares its return schema.

- 81c2de4: Add shape-preserving grouped AND/OR predicates, captured IN/EXISTS subqueries,
  bound raw predicates and ordering, and typed SQL column references to ordinary
  and aliased schema-aware readers. These capabilities also work in ordinary ORM
  reads and nested relation customizers while retaining immutable query plans and
  stable row-schema identity. Group callbacks are synchronous and predicate-only;
  unrestricted raw query mutation remains unavailable.
- e788a0d: Add schema-based single and multiple file upload contracts, typed multipart client
  serialization, and matching OpenAPI schemas. Enforce multipart body, file, field,
  and part limits, reject truncated or duplicate singleton uploads, and support
  file-only endpoints. Existing options-only uploads retain their single-file
  shape and explicit MIME rejection reporting.

  Add lossless JSONB object reads and writes using native object schemas with
  `.acceptUnknownProps().jsonb()`. Preserve nested extension data through returning
  rows and projections, validate JSON extensions in the database layer, align
  nullable object column DDL with reads, and track nested edits independently in
  the ORM. Fix the PostgreSQL
  upsert returning path exercised by document round trips.

### Patch Changes

- d31323a: Honor hooks, timestamps and base-schema soft deletion in explicit variant writes
  and tracked polymorphic saves, for single-table and class-table inheritance.
  Add `ofVariant(key).restore()` and `hardDelete()`; CTI soft deletion retains the
  child row, while permanent deletion removes both rows atomically.

  **Migration:** Variant `delete()` now respects the base schema's `.softDelete()`.
  Use `hardDelete()` for physical removal, and `withDeleted()` to include hidden
  rows. Review lifecycle hooks that now run, and remove identity/discriminator/join
  keys from update patches. This change is part of the coordinated v5 major release.

  Capture mutation targets inside the write transaction, preserve query restrictions
  and transaction bindings, and use savepoints for caller-owned transactions. Fix
  base/variant column mapping and visibility of extension-managed deletion columns;
  retain exact numeric keys and tracked optimistic-concurrency/rollback semantics.

- 6d7e982: Apply and generate column default changes without dropping, retyping or changing
  the nullability of the existing column. Removing a default executes DROP DEFAULT;
  setting one executes SET DEFAULT with safely quoted values (including question
  marks and backslashes) and support for explicit SQL expressions. Generated down
  migrations restore the original default instead of assuming a timestamp column.
- efe2f2f: Preserve original property declarations and JSDoc through derived types so
  editors can navigate to definitions and show property documentation. This covers
  query selectors, rows, projections and write payloads; declared relation includes;
  mapper targets; JSON Schema inferred values; composed API groups and injected
  services; and merged object properties. Runtime behavior is unchanged.
- Updated dependencies [d916566]
- Updated dependencies [a90a491]
- Updated dependencies [f9b1f56]
- Updated dependencies [c5b4dbc]
- Updated dependencies [47133eb]
  - @cleverbrush/schema@5.0.0

## 4.5.0

### Patch Changes

- @cleverbrush/schema@4.5.0

## 4.4.3

### Patch Changes

- @cleverbrush/schema@4.4.3

## 4.4.2

### Patch Changes

- @cleverbrush/schema@4.4.2

## 4.4.1

### Patch Changes

- @cleverbrush/schema@4.4.1

## 4.4.0

### Minor Changes

- c75bff4: Add reusable environment, HTTP, cache, database and migration capabilities:

  - `@cleverbrush/env`: add `envBoolean()` for environment-style boolean values
    such as `1`, `0`, `yes`, `no`, `on`, and `off`.
  - `@cleverbrush/server`: parse `application/x-www-form-urlencoded` request
    bodies by default, add `ActionResult.raw()`, and allow ordered
    authentication fallback with `trySchemes`.
  - `@cleverbrush/client`: add `externalCacheTags()` to
    `@cleverbrush/client/cache` for framework-agnostic external cache tag
    invalidation, including Next.js `revalidateTag()` as one supported callback.
  - `@cleverbrush/knex-schema` / `@cleverbrush/orm`: add
    `InferDatabaseRow` / `InferDatabaseValue` row typing helpers and support raw
    update expressions plus conditional `where` callbacks in
    `onConflict().merge()`.
  - `@cleverbrush/orm-cli`: add read-only `cb-orm validate` for live schema drift
    checks.

  Docs and package READMEs were updated; see https://docs.cleverbrush.com.

### Patch Changes

- @cleverbrush/schema@4.4.0

## 4.3.2

### Patch Changes

- 1556ad1: Prepare a patch release with website SEO, AI-readiness, accessibility, and
  privacy compliance updates.
- Updated dependencies [1556ad1]
  - @cleverbrush/schema@4.3.2

## 4.3.1

### Patch Changes

- @cleverbrush/schema@4.3.1

## 4.3.0

### Patch Changes

- @cleverbrush/schema@4.3.0

## 4.2.0

### Patch Changes

- @cleverbrush/schema@4.2.0

## 4.1.0

### Patch Changes

- 9fb3eae: Extract query operations into modular files (helpers, select, where, insert, update, delete, join, pagination, state) from monolithic SchemaQueryBuilder. No public API changes.
- Updated dependencies [9e9bb4c]
- Updated dependencies [733b6f4]
  - @cleverbrush/schema@4.1.0

## 4.0.0

### Major Changes

- 3bfc1e1: Add named projections to `@cleverbrush/knex-schema`.

  **`@cleverbrush/knex-schema`** — new feature

  - `ObjectSchemaBuilder.projection(name, columns)` — define a named column subset on the schema.
    Two forms are supported:
    - **String-tuple form**: `.projection('summary', ['id', 'title'] as const)` — the column list
      is a `readonly string[]` const that TypeScript uses to narrow the query result type.
    - **Accessor form**: `.projection('detail', t => [t.id, t.title])` — refactor-safe accessor that
      resolves property names at runtime via the schema's property-descriptor tree.
  - `SchemaQueryBuilder.projected(name)` — apply a named projection at query time.
    - Restricts the `SELECT` clause to the registered columns (respecting `hasColumnName()` mappings).
    - Narrows the TypeScript result type to `Pick<Row, Keys>` for tuple-form projections.
    - Registered projection names are constrained at the type level — unregistered names are a
      compile-time error.
    - Throws at runtime if combined with `.select()`, `.distinct()`, or any aggregate method
      (`.count()`, `.min()`, etc.) on the same query.
  - Calling `.projection()` with a name that is already registered on the schema throws immediately.

  **`@cleverbrush/schema`** — internal extension

  - `PROJECTION_BRAND` unique symbol exported from the core extension system.
  - `FixedMethods` updated with a 4th `TProjections` type parameter that accumulates the
    name → keys map as `.projection()` calls are chained, enabling `SchemaQueryBuilder` to
    extract the column list at the type level.
  - `PropertyDescriptor` / `PropertyDescriptorInner` now accept an optional 4th type parameter
    `TPropertyKey extends string = string` that carries the property key literal so accessor-form
    descriptors can propagate their key name through the type system.

- 6e66e9a: Add `@cleverbrush/orm` — EF-Core-like typed ORM — and `@cleverbrush/orm-cli` migration tooling.

  ## `@cleverbrush/orm` (new library)

  A typed ORM layer built on top of `@cleverbrush/knex-schema` that provides:

  - **`createDb(knex, entityMap, opts?)`** — creates a `DbContext` with typed `DbSet<TEntity>`
    properties for each entry in the entity map. Pass `{ tracking: true }` to get a
    `TrackedDbContext` with an identity map and change tracker.

  - **`defineEntity(schema)`** — wraps a `@cleverbrush/knex-schema` schema and enables
    fluent relation and variant declarations:

    - `.hasOne(sel, EntityDef, fkKey)` / `.hasMany(sel, EntityDef, fkKey)` — child relations
    - `.belongsTo(sel, fkKey)` — parent relation
    - `.belongsToMany(sel, EntityDef, opts)` — many-to-many via pivot table
    - `.discriminator(key)` — marks the entity as polymorphic
    - `.stiVariant(key, schema)` — Single-Table Inheritance variant (shared table)
    - `.ctiVariant(key, EntityDef, fkSel, opts?)` — Class-Table Inheritance variant (separate table)

  - **`DbSet<TEntity>`** — typed query starter with:

    - `.find(pk)` / `.findOrFail(pk)` / `.findMany([pk…])` — PK-based lookups
    - `.save(graph)` — transactional graph persistence with FK propagation
    - `.ofVariant(key)` — return a typed `VariantDbSet` scoped to a polymorphic variant
      (analogous to EF Core's `Set<DerivedType>()`)
    - All `SchemaQueryBuilder` methods (`.where()`, `.include()`, `.execute()`, etc.)

  - **`VariantDbSet<TEntity, K>`** — typed handle for a single polymorphic variant:

    - `.insert(payload)` — insert with discriminator set automatically (STI/CTI aware)
    - `.update(patch)` / `.delete()` — scoped writes for rows matched by `.where()`
    - `.find(pk)` / `.findOrFail(pk)` / `.findMany([pk…])` — variant-typed lookups
    - `.where()` / `.include()` / `.withTransaction()` — full chain support
    - Calling `.insert()` / `.update()` / `.delete()` on the base polymorphic `DbSet`
      throws a runtime error; use `.ofVariant(key)` instead

  - **`TrackedDbContext`** additions:

    - Identity map — same PK always returns the same object reference
    - Automatic change detection — mutate entities normally; flush with `saveChanges()`
    - `.attach(key, entity)` / `.detach(entity)` / `.entry(entity)` — manual tracker control
    - `.remove(entity)` — mark entity for deletion
    - `.saveChanges()` — flush all `Added / Modified / Deleted` entries in one transaction
    - `.discardChanges()` — roll back all in-memory changes
    - `.reload(entity)` — re-fetch from DB and refresh snapshot
    - `.onSavingChanges(hook)` — pre-flush callback for audit fields, etc.
    - `[Symbol.asyncDispose]()` — `await using` support; throws `PendingChangesError` on unsaved changes
    - `.rowVersion()` column support — auto-increments on UPDATE, throws `ConcurrencyError` on conflict

  - **Error classes**: `EntityNotFoundError`, `ConcurrencyError`, `InvariantViolationError`,
    `PendingChangesError`

  ## `@cleverbrush/orm-cli` (new library)

  CLI tool for managing PostgreSQL schema migrations from entity definitions:

  - `cb-orm migrate generate [name]` — diff entity schemas vs live DB, emit typed TS migration file
  - `cb-orm migrate run [--to <file>]` — apply pending migrations via `knex.migrate.latest`
  - `cb-orm migrate rollback [--all]` — roll back last (or all) migration batch(es)
  - `cb-orm migrate status` — list applied and pending migration files
  - `cb-orm db push [--yes]` — apply schema diff in-place without a migration file (dev only)

  Config is loaded from `db.config.ts` in the working directory via `defineConfig({ knex, entities, migrations })`.

  ## `@cleverbrush/knex-schema` (extensions for ORM)

  New schema extension points consumed by `@cleverbrush/orm`:

  - **Entity & relation extensions** — `defineEntity`, `Entity`, `POLYMORPHIC_TYPE_BRAND`,
    `getVariants`, `getPolymorphicVariantSchemas` and the full relation-registration API
    (`RelationInfo`, `EntityRelations`, `EntityPropSelector`, etc.)
  - **Migration support** — `tableExistsInDb`, `introspectDatabase`, `diffSchema`,
    `generateCreateTableSource`, `generateMigration`, `applyDiff`
  - **DDL helpers** — `buildColumnMap`, `getPrimaryKeyColumns`, `extractPkValues`, `buildPkKey`
  - **Snapshot utilities** — `snapshotEntity` for change-tracker baseline capture
  - **`rowVersion()`** column extension on `NumberSchemaBuilder`

### Patch Changes

- Updated dependencies [3bfc1e1]
- Updated dependencies [cbdfa69]
  - @cleverbrush/schema@4.0.0

## 3.1.0

### Patch Changes

- @cleverbrush/schema@3.1.0

## 3.0.1

### Patch Changes

- 53d2b8f: `@cleverbrush/knex-schema`: compose default schema extensions (`stringExtensions`, `numberExtensions`, `arrayExtensions`) alongside `dbExtension` so that builders exported from the package expose built-in methods such as `.uuid()`, `.email()`, `.positive()`, and `.nonempty()` in addition to `.hasColumnName()` / `.hasTableName()`.
- Updated dependencies [53d2b8f]
  - @cleverbrush/schema@3.0.1

## 3.0.0

### Major Changes

- d3dae57: Add `@cleverbrush/knex-schema` — schema-driven query builder for Knex

  A new library that wraps Knex with a fully type-safe, schema-driven API. Use `@cleverbrush/schema` object builders to describe your tables and get a query builder whose column references, filtering, sorting, and write operations are all strongly typed.

  ### Key Features

  - **Schema-as-table** — decorate schema properties with `.hasColumnName('sql_col')` and the schema itself with `.hasTableName('table')` to map between TypeScript property names and SQL column names automatically.
  - **Type-safe column references** — pass property accessor functions (`t => t.firstName`) or string property keys (`'firstName'`) instead of raw column strings. The builder resolves them to the correct SQL column name at runtime.
  - **Eager loading without N+1** — `.joinOne(spec)` and `.joinMany(spec)` load related rows using a single CTE + `jsonb_agg` query. Supports per-join `limit`, `offset`, and `orderBy` via a `row_number()` window function.
  - **Full WHERE surface** — `where`, `andWhere`, `orWhere`, `whereNot`, `whereIn`, `whereNotIn`, `whereNull`, `whereBetween`, `whereLike`, `whereILike`, `whereRaw`, `whereExists`, and their `or`/`and` variants.
  - **ORDER BY, GROUP BY, HAVING, LIMIT, OFFSET, SELECT, DISTINCT, aggregates** — all accepting schema column references.
  - **Write operations** — `insert(data)`, `insertMany(data)`, `update(data)`, `delete()` with automatic bidirectional column mapping.
  - **Thenable** — builders can be `await`-ed directly without calling `.execute()`.
  - **Escape hatch** — `.apply(fn)` passes the raw `Knex.QueryBuilder` to a callback for any Knex feature not otherwise exposed.

  ### Basic Usage

  ```ts
  import knex from "knex";
  import {
    query,
    object,
    string,
    number,
    date,
  } from "@cleverbrush/knex-schema";

  // Define your table schema
  const UserSchema = object({
    id: number(),
    firstName: string().hasColumnName("first_name"),
    lastName: string().hasColumnName("last_name"),
    age: number().optional(),
    createdAt: date().hasColumnName("created_at"),
  }).hasTableName("users");

  const db = knex({ client: "pg", connection: process.env.DB_URL });

  // Query — type-safe, column names resolved automatically
  const adults = await query(db, UserSchema)
    .where((t) => t.age, ">", 18)
    .orderBy((t) => t.lastName);

  // Insert — returns the full inserted row
  const user = await query(db, UserSchema).insert({
    firstName: "Alice",
    lastName: "Smith",
    age: 30,
    createdAt: new Date(),
  });

  // Eager loading — single query, no N+1
  const PostSchema = object({
    id: number(),
    title: string(),
    authorId: number().hasColumnName("author_id"),
  }).hasTableName("posts");

  const usersWithPosts = await query(db, UserSchema).joinMany({
    foreignSchema: PostSchema,
    localColumn: (t) => t.id,
    foreignColumn: (t) => t.authorId,
    as: "posts",
    limit: 5,
    orderBy: { column: (t) => t.id, direction: "desc" },
  });
  // type — Array<{ id: number; firstName: string; ... posts: Array<{ id: number; title: string; authorId: number }> }>
  ```

  ### Additional Features

  - **`createQuery(knex)` factory** — bind a knex instance once and reuse the resulting query function across your codebase, instead of passing the knex instance on every call.

    ```ts
    import knex from "knex";
    import { createQuery } from "@cleverbrush/knex-schema";

    const db = knex({ client: "pg", connection: process.env.DB_URL });
    const query = createQuery(db);

    const users = await query(UserSchema).where((t) => t.age, ">", 18);
    const posts = await query(PostSchema).orderBy((t) => t.id, "desc");

    // Optional baseQuery overload — start from an existing Knex builder
    const base = db("users").where("deleted_at", null);
    const active = await query(UserSchema, base).where(
      (t) => t.role,
      "=",
      "admin"
    );
    ```

  - **`toKnexQuery()` on `SchemaQueryBuilder`** — convert any `SchemaQueryBuilder` back to a raw `Knex.QueryBuilder`. Useful when passing a typed builder as the `foreignQuery` in a join spec.

    ```ts
    const subquery = query(db, PostSchema).where(
      (t) => t.title,
      "like",
      "%knex%"
    );

    const users = await query(db, UserSchema).joinMany({
      foreignSchema: PostSchema,
      localColumn: (t) => t.id,
      foreignColumn: (t) => t.authorId,
      as: "posts",
      foreignQuery: subquery, // SchemaQueryBuilder accepted directly
    });
    ```

### Patch Changes

- Updated dependencies [60efc99]
- Updated dependencies [2f06dc4]
- Updated dependencies [f0f93ba]
- Updated dependencies [0df3d59]
- Updated dependencies [0cc7cbe]
- Updated dependencies [181f89e]
- Updated dependencies [8979127]
- Updated dependencies [b8f1285]
- Updated dependencies [3473d7e]
- Updated dependencies [308c9ea]
- Updated dependencies [26a7d85]
  - @cleverbrush/schema@3.0.0
