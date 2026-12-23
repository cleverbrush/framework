# @cleverbrush/orm

## 6.0.0

### Patch Changes

- Updated dependencies [ee2ba68]
  - @cleverbrush/knex-schema@6.0.0
  - @cleverbrush/schema@6.0.0

## 5.2.0

### Patch Changes

- @cleverbrush/knex-schema@5.2.0
  - @cleverbrush/schema@5.2.0

## 5.1.0

### Minor Changes

- c38a5a2: Add typed endpoint pathname construction and matching, shared with client URL generation and server routing. Route parameters are validated and encoded as individual components.
  
  Add optional PostgreSQL advisory locks to ORM transactions, acquired before callbacks and released with their transaction.
  
  Reject non-object inputs to open object schemas with inspectable validation errors, including nested arrays, instead of throwing descriptor errors.

### Patch Changes

- Updated dependencies [c38a5a2]
  - @cleverbrush/schema@5.1.0
  - @cleverbrush/knex-schema@5.1.0

## 5.0.0

### Major Changes

- d916566: Make Framework query builders immutable and infer row schemas automatically.

  Retain returned query builders, return synchronous builders from scopes and grouped predicates, and supply an explicit Framework object output schema for opaque raw SELECTs. Ordinary, aliased, polymorphic and ORM queries expose their row schemas directly. Projections replace scalar selections, and projected/aggregate/raw queries cannot perform entity writes. Reads and write-returning rows consistently preserve exact decimal/bigint strings, Date objects and SQL nulls.

  All published Framework packages advance together to the next major version. Tracked entity objects remain mutable.

  ### Migrating from v4.x to v5

  Remove `withRowSchema()` calls and retain each configured query instead of relying on mutation. Replace raw base-query overloads with explicit output contracts. See `libs/knex-schema/MIGRATION-v5.md` for the complete migration guide.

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

- efe2f2f: Preserve original property declarations and JSDoc through derived types so
  editors can navigate to definitions and show property documentation. This covers
  query selectors, rows, projections and write payloads; declared relation includes;
  mapper targets; JSON Schema inferred values; composed API groups and injected
  services; and merged object properties. Runtime behavior is unchanged.
- Updated dependencies [e43b72f]
- Updated dependencies [6d3aecf]
- Updated dependencies [cb5d622]
- Updated dependencies [d916566]
- Updated dependencies [d31323a]
- Updated dependencies [6d7e982]
- Updated dependencies [a90a491]
- Updated dependencies [efe2f2f]
- Updated dependencies [81c2de4]
- Updated dependencies [f9b1f56]
- Updated dependencies [c5b4dbc]
- Updated dependencies [47133eb]
- Updated dependencies [e788a0d]
  - @cleverbrush/knex-schema@5.0.0
  - @cleverbrush/schema@5.0.0

## 4.5.0

### Patch Changes

- @cleverbrush/schema@4.5.0
- @cleverbrush/knex-schema@4.5.0

## 4.4.3

### Patch Changes

- @cleverbrush/schema@4.4.3
- @cleverbrush/knex-schema@4.4.3

## 4.4.2

### Patch Changes

- @cleverbrush/schema@4.4.2
- @cleverbrush/knex-schema@4.4.2

## 4.4.1

### Patch Changes

- @cleverbrush/schema@4.4.1
- @cleverbrush/knex-schema@4.4.1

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

- Updated dependencies [c75bff4]
  - @cleverbrush/knex-schema@4.4.0
  - @cleverbrush/schema@4.4.0

## 4.3.2

### Patch Changes

- 1556ad1: Prepare a patch release with website SEO, AI-readiness, accessibility, and
  privacy compliance updates.
- Updated dependencies [1556ad1]
  - @cleverbrush/schema@4.3.2
  - @cleverbrush/knex-schema@4.3.2

## 4.3.1

### Patch Changes

- @cleverbrush/schema@4.3.1
- @cleverbrush/knex-schema@4.3.1

## 4.3.0

### Patch Changes

- @cleverbrush/schema@4.3.0
- @cleverbrush/knex-schema@4.3.0

## 4.2.0

### Patch Changes

- 9c7359c: Fix wrong version numbers for `@cleverbrush/orm` and `@cleverbrush/orm-cli` — they were at 1.0.0 instead of matching the rest of the framework. Both packages are now added to the fixed release group so they stay in sync with all other `@cleverbrush/*` packages going forward.
  - @cleverbrush/schema@4.2.0
  - @cleverbrush/knex-schema@4.2.0

## 1.0.0

### Major Changes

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
- Updated dependencies [6e66e9a]
- Updated dependencies [cbdfa69]
  - @cleverbrush/knex-schema@4.0.0
  - @cleverbrush/schema@4.0.0
