# @cleverbrush/auth

## 6.0.0

### Patch Changes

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

### Patch Changes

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

- Updated dependencies [9e9bb4c]
- Updated dependencies [733b6f4]
  - @cleverbrush/schema@4.1.0

## 4.0.0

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

- 4f266be: Add `@cleverbrush/auth` — transport-agnostic authentication and authorization

  A new authentication and authorization library for TypeScript. Ships with JWT and cookie authentication schemes; designed to plug into `@cleverbrush/server` but usable in any context.

  ### Key Features

  - **Transport-agnostic `AuthenticationScheme<T>`** — schemes receive an `AuthenticationContext` (headers + cookies + items map) and return a typed `Principal<T>`.
  - **`Principal<T>`** — immutable value object exposing `.hasRole()`, `.hasClaim()`, `.isAuthenticated`, and `.claims`.
  - **JWT scheme** — `jwtScheme()` supports HS256/HS384/HS512 and RS256/RS384/RS512; configurable issuer, audience, clock tolerance, and role claim.
  - **Cookie scheme** — `cookieScheme()` delegates validation to a user-supplied async `validate()` function (session lookup, signature check, etc.).
  - **Authorization** — `PolicyBuilder` with `.requireRole()` / `.require(predicate)` fluent API; `AuthorizationService.authorize()` accepts either a requirements array or a named policy.
  - **`requireRole()` helper** — convenience factory for role-based requirements.
  - **Cookie utilities** — `parseCookies()` and `serializeCookie()` for low-level cookie handling.
  - **Zero runtime dependencies** — pure TypeScript; uses Node.js built-in `crypto` for JWT signature verification.

- 44077df: Add OAuth 2.0 and OpenID Connect authentication scheme factories. `authorizationCodeScheme()` and `clientCredentialsScheme()` create OAuth 2.0 schemes with typed flow configuration. `oidcScheme()` creates an OpenID Connect scheme with a discovery URL. All three factories follow the existing pattern (private class + public factory) and expose marker properties (`flows` / `openIdConnectUrl`) for automatic OpenAPI security scheme detection.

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
