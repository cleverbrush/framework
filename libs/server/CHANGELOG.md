# @cleverbrush/server

## 6.0.0

### Patch Changes

- ee2ba68: Upgrade OpenTelemetry to SDK 3.x and API 1.10. Applications using optional
  instrumentations or the underlying `NodeSDK` should upgrade their
  OpenTelemetry dependencies together. See the [v5-to-v6 migration guide](https://github.com/cleverbrush/framework/blob/master/docs/MIGRATION-v6.md).
  
  Build the framework with TypeScript 7.1.2 and refresh runtime dependencies.
- @cleverbrush/auth@6.0.0
  - @cleverbrush/di@6.0.0
  - @cleverbrush/schema@6.0.0

## 5.2.0

### Minor Changes

- 1df1ed0: Add safe exception policies, final log body and attribute sanitization, and
  per-event execution context capture for reliable asynchronous trace correlation.
  Automatic OpenTelemetry exception details default to omission; sanitized
  callbacks and deliberately opted-in raw capture are supported.
  
  Add request middleware before CORS/authentication, public route metadata, and
  exactly-once response completion observations. HTTP traces and request logs now
  use final wire status and include streaming duration, with explicit interruption,
  deadline and cancellation outcomes. Terminate failed streams and preserve statuses
  already sent to clients.
  
  Add safe optional-instrumentation diagnostics, strict startup validation, supported
  peer version checks, and caller-relative resolution for workspace installations.

### Patch Changes

- @cleverbrush/auth@5.2.0
  - @cleverbrush/di@5.2.0
  - @cleverbrush/schema@5.2.0

## 5.1.0

### Minor Changes

- c38a5a2: Add withRequestSignal for cooperative request-disconnect, caller and deadline cancellation with deterministic lifecycle cleanup.
- c38a5a2: Add typed endpoint pathname construction and matching, shared with client URL generation and server routing. Route parameters are validated and encoded as individual components.
  
  Add optional PostgreSQL advisory locks to ORM transactions, acquired before callbacks and released with their transaction.
  
  Reject non-object inputs to open object schemas with inspectable validation errors, including nested arrays, instead of throwing descriptor errors.

### Patch Changes

- Updated dependencies [c38a5a2]
  - @cleverbrush/schema@5.1.0
  - @cleverbrush/auth@5.1.0
  - @cleverbrush/di@5.1.0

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

- 54a3d43: Add opt-in server-wide CORS through `ServerBuilder.useCors()` and
  `ServerCorsOptions`. Handle route-aware preflights before authentication while
  preserving the normal pipeline for actual requests. Support exact origins,
  origin predicates, explicit request/response header policies, credentials and
  preflight cache duration. Reject disallowed origins before handlers and finalize
  CORS headers per physical response, including errors and cache/idempotency replays.
- 0a08509: Add immutable, contract-bound implementation scopes and feature-module composition
  with complete operation coverage, cross-file handler inference, shared/per-operation
  DI, and unchanged HTTP/subscription registration. Add reusable, endpoint-checked
  error policies and a standalone handler wrapper. Existing registration APIs and
  the browser-safe contract entry point remain supported.
- 47133eb: Preserve structured server validation issues through typed clients and form
  submissions. Add transport-independent external form issues, typed indexed array
  fields, and precise indexed validation paths without changing existing form APIs.
- 32240e4: Add contract-declared mutation replay with typed async request preparation,
  explicit authorization scopes, and consistent endpoint error policies. Generate
  client keys and coordinate HTTP retries/batching from the contract without
  changing ordinary client calls. Document replay headers and framework errors in
  OpenAPI while preserving domain response schemas.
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

- 6d7e982: Close WebSocket subscriptions when middleware rejects the request without
  calling the next handler, preventing idle unauthorized connections.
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
  - @cleverbrush/auth@5.0.0
  - @cleverbrush/di@5.0.0
  - @cleverbrush/schema@5.0.0

## 4.5.0

### Minor Changes

- f7c65ae: Use one browser-safe, deterministic `ct2:` cache key encoder across server and client helpers, response caches, and external invalidation. Selected properties and plain-object keys are sorted, values retain their types, and dates retain millisecond precision. Unsupported values fail explicitly. **Breaking:** every computed key changes, including property-free tags. Upgrade external cache writers and invalidators together, and flush or expire previous entries; literal base invalidation names and TTL settings remain unchanged. Successful mutations invalidate cached aliases and prevent older in-flight reads from refilling them; failed writes preserve entries.

  Synchronize mounted schema-form fields with form/field setters and reset baselines, using descriptor identities and stable external-store subscriptions. Discard obsolete async validation after value changes or reset. Add `handleSubmit`, reactive `submitting`/`error`, duplicate-submit protection, explicit success/failure results and opt-in error translation. Add `defineFieldRenderer` and `createFormSystem` for typed renderer values, variants, props and composable registries while retaining existing form APIs. See the cache/form migration guide for semantics and examples.

  Add reusable `deepClone` for plain objects, arrays and Dates with cycle/shared-reference preservation, sparse-array lengths, null prototypes and safe enumerable own string/symbol properties. React forms now use `deepClone` and `deepEqual` from `@cleverbrush/deep` for snapshots and dirty checks. **Breaking:** correct existing `deepEqual` semantics for null/type mismatches, equivalent cycles and shared references, signed zero, invalid Dates, symbol keys and sparse arrays. Opaque values such as Files, Maps, Sets and custom instances compare only by identity and remain references when cloned. Unordered arrays preserve duplicate/hole counts without hash-based matching or input mutation. Review consumers relying on the old outcomes; `deepExtend`, `HashObject` and `Transaction` are unchanged.

### Patch Changes

- @cleverbrush/schema@4.5.0
- @cleverbrush/auth@4.5.0
- @cleverbrush/di@4.5.0

## 4.4.3

### Patch Changes

- @cleverbrush/schema@4.4.3
- @cleverbrush/auth@4.4.3
- @cleverbrush/di@4.4.3

## 4.4.2

### Patch Changes

- ce6e0a0: Prefer the most specific matching HTTP or WebSocket route instead of allowing
  an earlier generic dynamic route to shadow a more literal route.
  - @cleverbrush/schema@4.4.2
  - @cleverbrush/auth@4.4.2
  - @cleverbrush/di@4.4.2

## 4.4.1

### Patch Changes

- @cleverbrush/schema@4.4.1
- @cleverbrush/auth@4.4.1
- @cleverbrush/di@4.4.1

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
- @cleverbrush/auth@4.4.0
- @cleverbrush/di@4.4.0

## 4.3.2

### Patch Changes

- 1556ad1: Prepare a patch release with website SEO, AI-readiness, accessibility, and
  privacy compliance updates.
- Updated dependencies [1556ad1]
  - @cleverbrush/schema@4.3.2
  - @cleverbrush/auth@4.3.2
  - @cleverbrush/di@4.3.2

## 4.3.1

### Patch Changes

- 0bc2959: Trace batched requests as a parent batch span with child spans for each
  sub-request.
  - @cleverbrush/schema@4.3.1
  - @cleverbrush/auth@4.3.1
  - @cleverbrush/di@4.3.1

## 4.3.0

### Patch Changes

- @cleverbrush/schema@4.3.0
- @cleverbrush/auth@4.3.0
- @cleverbrush/di@4.3.0

## 4.2.0

### Minor Changes

- c0bd823: Add `.public()` method to `EndpointBuilder`, `ScopedEndpointFactory`, and `SubscriptionBuilder` to explicitly mark endpoints as public (no authentication required). The server's authentication middleware now skips costly `authenticate()` calls for public endpoints, and the client skips sending `Authorization` headers and WS `?token=` query parameters for endpoints with `authRoles === null`.

### Patch Changes

- @cleverbrush/schema@4.2.0
- @cleverbrush/auth@4.2.0
- @cleverbrush/di@4.2.0

## 4.1.0

### Minor Changes

- 4609106: feat(client): optimistic update + offline support + tag-based cache invalidation

  - Add `optimisticUpdate()` middleware — tags mutations with IDs and tracks network failures
  - Add `offlineQueue()` middleware — queues mutations when offline, replays on reconnect
  - Add `useOptimisticMutation()` React hook — automatic TanStack Query cache snapshot/rollback
  - Add `OfflineError` class extending `NetworkError`
  - Extend `PerCallOverrides` with `optimisticUpdate` and `offlineQueue` keys

  feat(server, client): tag-based cache invalidation via `.clearsCacheTag()` endpoint annotations

  - Add `.clearsCacheTag(name[, selector])` to `EndpointBuilder` — declare cache tags with optional property selectors
  - Add `CacheTagDefinition`, `CacheTagPropertyAccessor`, `createCacheTagTree`, `serializeTag`, `computeCacheKey` to `@cleverbrush/server`
  - Add `cacheTags()` middleware to `@cleverbrush/client/cache` — tag-keyed HTTP caching with automatic invalidation on mutations
  - Add `CacheTagMiddlewareOptions` with `ttlByTag`, `defaultTtl`, `condition`
  - Add `cacheTags` and `headers` fields to `EndpointMeta` for middleware introspection
  - Add implicit TanStack Query invalidation in `useMutation` when endpoint declares cache tags
  - Add `CacheTagSelector` type for IDE autocomplete in `.clearsCacheTag()` selector callbacks

  feat(server, client): request idempotency middleware

  - Add `idempotency()` server middleware — stores responses keyed by `X-Idempotency-Key` header, replays stored response on duplicate keys
  - Add `idempotency()` client middleware — auto-generates UUID v4 as `X-Idempotency-Key` header for mutating requests, preserves key across retries
  - Export `IdempotencyOptions` (client) and `ServerIdempotencyOptions` (server)
  - Add `cacheResponse()` server middleware — tag-based server-side response caching with handler-level invalidation

- 7527294: feat(server): add file upload support via `.upload()` and `FilePart` type

  Adds `multipart/form-data` parsing with `@fastify/busboy`, a new `.upload()`
  method on `EndpointBuilder`, and the `FilePart` type for handling uploaded
  files in endpoint handlers. The OpenAPI generator emits `multipart/form-data`
  request bodies for upload-enabled endpoints.

  ```ts
  const ep = endpoint
    .post("/api/avatar")
    .upload({ maxFileSize: 2 * 1024 * 1024 })
    .body(object({ description: string().optional() }));

  server.handle(ep, ({ files }) => {
    const avatar = files["avatar"];
    // { filename, mimeType, buffer, size }
  });
  ```

### Patch Changes

- Updated dependencies [9e9bb4c]
- Updated dependencies [733b6f4]
  - @cleverbrush/schema@4.1.0
  - @cleverbrush/auth@4.1.0
  - @cleverbrush/di@4.1.0

## 4.0.0

### Major Changes

- 9235c76: Add contract composition utilities — `mergeContracts`, `pickGroups`, and `omitGroups`.

  ## `@cleverbrush/server` — contract composition

  Three new functions exported from both `@cleverbrush/server` and
  `@cleverbrush/server/contract` make it straightforward to define
  audience-scoped API bundles.

  ### `mergeContracts<A, B>(a, b)`

  Combines two `ApiContract` objects into one frozen contract. Groups that
  only exist in one source are passed through unchanged; groups whose key
  appears in **both** have their endpoint maps shallowly merged. The TypeScript
  return type is `MergedContracts<A, B>` — a precise mapped type that reflects
  the combined shape.

  ```ts
  const publicApi  = defineApi({ todos: {...}, auth: {...} });
  const adminApi   = defineApi({ admin: { activityLog: ... } });
  const fullApi    = mergeContracts(publicApi, adminApi);
  // TypeScript: { todos, auth, admin }
  ```

  ### `pickGroups<T, K>(contract, ...groups)`

  Returns a new frozen contract containing only the listed groups. The return
  type is `Pick<T, K>` — the compiler sees exactly those groups and nothing
  else.

  ```ts
  const clientApi = pickGroups(fullApi, "todos", "auth");
  // TypeScript: { todos, auth }
  // 'admin' is absent at both the type level and runtime
  ```

  ### `omitGroups<T, K>(contract, ...groups)`

  Inverse of `pickGroups` — strips the listed groups and keeps everything else.
  Return type is `Omit<T, K>`.

  ```ts
  const publicApi = omitGroups(fullApi, "admin", "debug");
  // TypeScript: { todos, auth }
  ```

  ### Bundle isolation pattern

  Define separate entry-point files that export different contract slices:

  ```
  shared-contracts/src/public.ts  → export const publicApi  = defineApi({ ... })
  shared-contracts/src/full.ts    → export const fullApi    = mergeContracts(publicApi, adminApi)
  ```

  Client apps import `publicApi`; admin apps import `fullApi`. Admin schemas
  are never included in the client bundle.

### Patch Changes

- Updated dependencies [3bfc1e1]
- Updated dependencies [cbdfa69]
  - @cleverbrush/schema@4.0.0
  - @cleverbrush/auth@4.0.0
  - @cleverbrush/di@4.0.0

## 3.1.0

### Minor Changes

- 25da8ac: Security hardening for the server package:

  - **Body size limits (DoS prevention)**: `RequestContext.body()` and the batch endpoint's `readBuffer()` now reject requests exceeding `maxBodySize` (default 5 MB) with `413 Payload Too Large`. The limit is configurable via the new `ServerOptions.maxBodySize` option. The WebSocket server is created with the matching `maxPayload` cap so oversized frames are dropped by the `ws` library before they reach application code.
  - **Prototype pollution**: All `JSON.parse` calls on untrusted input have been replaced with `safeJsonParse()`, which uses a reviver to strip `__proto__` and `constructor` keys. This covers the request body (`RequestContext.json()`), the default JSON content-type handler (`ContentNegotiator`), WebSocket client frames (`parseClientFrame`), and the batch request body.
  - **JSON depth bomb**: `checkJsonDepth()` is called after parsing in body-reading paths and rejects any structure nested deeper than 64 levels.
  - **WebSocket queue overflow (DoS)**: The incoming message queue in `#runSubscription()` is now capped at 1 024 entries. Clients that exceed the cap receive a `429` error frame and the connection is closed.
  - **WebSocket error leakage**: The subscription handler's catch block no longer forwards raw `Error.message` values to clients. A generic `"Internal error"` is sent instead; the real error is logged server-side.

### Patch Changes

- @cleverbrush/schema@3.1.0
- @cleverbrush/auth@3.1.0
- @cleverbrush/di@3.1.0

## 3.0.1

### Patch Changes

- 53d2b8f: `@cleverbrush/knex-schema`: compose default schema extensions (`stringExtensions`, `numberExtensions`, `arrayExtensions`) alongside `dbExtension` so that builders exported from the package expose built-in methods such as `.uuid()`, `.email()`, `.positive()`, and `.nonempty()` in addition to `.hasColumnName()` / `.hasTableName()`.
- Updated dependencies [53d2b8f]
  - @cleverbrush/auth@3.0.1
  - @cleverbrush/di@3.0.1
  - @cleverbrush/schema@3.0.1

## 3.0.0

### Major Changes

- ed31f46: Add request batching support.

  **Client** (`@cleverbrush/client/batching`): new `batching()` middleware that coalesces concurrent HTTP requests into a single `POST /__batch`, then fans responses back to each caller transparently. Options: `maxSize`, `windowMs`, `batchPath`, `skip`.

  **Server** (`@cleverbrush/server`): new `ServerBuilder.useBatching(options?)` method that registers the `/__batch` endpoint. Sub-requests are processed through the full middleware and handler pipeline. Options: `path`, `maxSize`, `parallel`.

- 4f266be: Add `@cleverbrush/server` — schema-first HTTP server framework

  A new HTTP server library built on Node.js `http`/`https` that integrates tightly with `@cleverbrush/schema` for request validation and `@cleverbrush/di` for dependency injection.

  ### Key Features

  - **Endpoint builder** — fluent `endpoint.get('/users').body(schema).query(schema).authorize()` API; fully typed handler context inferred from the builder.
  - **Action results** — `ActionResult.ok()`, `.created()`, `.noContent()`, `.redirect()`, `.file()`, `.stream()`, `.status()` — no manual `res.end()`.
  - **Content negotiation** — pluggable `ContentTypeHandler` registry; JSON registered by default; honours the `Accept` header.
  - **Middleware pipeline** — `server.use(middleware)` for global middleware; per-endpoint middleware via `handle(ep, handler, { middlewares })`.
  - **DI integration** — `endpoint.inject({ db: IDbContext })` resolves services per-request from `@cleverbrush/di`.
  - **Authentication & authorization** — `server.useAuthentication()` / `server.useAuthorization()` wired to `@cleverbrush/auth` schemes and policies.
  - **RFC 9457 Problem Details** — validation errors and HTTP errors are serialized as `application/problem+json`.
  - **`route()` helper** — typed path builder using `ParseStringSchemaBuilder` segments for fully type-safe path parameters.
  - **Health check** — optional `/healthz` endpoint via `server.withHealthcheck()`.
  - **OpenAPI-ready** — `getRegistrations()` exposes endpoint metadata consumed by `@cleverbrush/server-openapi`.

- 8979127: Add typed HTTP client (`@cleverbrush/client`) and API contract system.

  ### `@cleverbrush/client` (new package)

  - `createClient(contract, options)` — creates a two-level Proxy-based HTTP client
    from an API contract defined with `defineApi()`. All endpoint arguments (params,
    body, query, headers) and response types are inferred at compile time — zero
    code generation required.
  - `ApiError` — typed error class thrown on non-2xx responses, carrying `status`,
    `message`, and parsed `body`.
  - Type utilities: `EndpointCallArgs<E>`, `EndpointResponse<E>`, `TypedClient<T>`,
    `ClientOptions`.

  ### `@cleverbrush/server`

  - New `@cleverbrush/server/contract` entry point — browser-safe re-exports of
    `endpoint`, `EndpointBuilder`, `route()`, `createEndpoints`, and type helpers
    without pulling in the Node.js server runtime.
  - `defineApi(contract)` — typed identity function that defines a one-level grouped
    API contract. Each group is a record of named `EndpointBuilder` instances.
    The returned contract is frozen to prevent accidental mutation.
  - Exported types: `ApiContract`, `ApiGroup`.

  ### `@cleverbrush/schema`

  - `ParseStringSchemaBuilder.serialize(params)` — reverse of `validate()`.
    Reconstructs a string from the template by substituting parameter values.
    Used by `@cleverbrush/client` to build URL paths at runtime.

- 3473d7e: Add `.producesFile()` to `EndpointBuilder` for binary / file response metadata

  - New `.producesFile(contentType?, description?)` method on `EndpointBuilder`
  - When set, OpenAPI spec emits `content: { '<contentType>': { schema: { type: 'string', format: 'binary' } } }` instead of a JSON schema entry
  - Defaults to `application/octet-stream` when no content type is specified
  - Takes precedence over `.returns()` for response schema emission
  - File download endpoints now show proper response bodies in generated docs

- 190e2fe: Add `externalDocs`, `links`, and `callbacks` to `EndpointBuilder`.

  - `.externalDocs(url, description?)` — attaches external documentation to an operation; emitted as `externalDocs` on the OpenAPI Operation Object.
  - `.links(defs)` — declares follow-up links from a response; emitted under the primary 2xx response's `links` map. Parameters can be raw runtime expression strings or a typed callback `(response) => Record<string, unknown>` that resolves property descriptors to `$response.body#/<pointer>` expressions automatically.
  - `.callbacks(defs)` — declares async out-of-band callbacks; emitted as `callbacks` on the OpenAPI Operation Object. The callback URL can be a raw `expression` string or a typed `urlFrom` callback that resolves to a `{$request.body#/<pointer>}` expression from the request body schema.

  All three fields are surfaced in `EndpointMetadata` and exported as `PropertyRefTree<T>`, `LinkDefinition<TResponse>`, and `CallbackDefinition<TBody>` types from `@cleverbrush/server`.

- 5516e40: Add `.produces()` to `EndpointBuilder` for declaring multiple response content types. The OpenAPI generator now emits a multi-entry `content` map when additional MIME types are declared. An optional per-type schema override is supported; when absent, the default JSON response schema is reused. `producesFile` takes precedence when both are set.
- 5516e40: Add `.responseHeaders()` to `EndpointBuilder` for documenting response headers. The OpenAPI generator now emits a `headers` map on every response code when a header schema is declared. Each property in the object schema becomes a named header entry with its sub-schema and optional description.
- 3473d7e: Add `.example()` to `SchemaBuilder` and `.example()` / `.examples()` to `EndpointBuilder`

  **Schema-level examples:**

  - New `.example(value)` method on `SchemaBuilder` stores a typed example value
  - `toJsonSchema()` emits the value as a JSON Schema `examples` array
  - Flows through to OpenAPI parameter and response schemas automatically

  **Endpoint-level examples:**

  - New `.example(value)` method on `EndpointBuilder` sets a single request body example
  - New `.examples(map)` method sets named examples with `{ summary?, description?, value }`
  - Both emit on the OpenAPI Media Type Object (`application/json`)
  - Pre-fills "Try it out" in Swagger UI without manual editing

- 8d1a519: Add automatic WebSocket reconnection with exponential backoff and AsyncAPI 3.0 document generation.

  ### `@cleverbrush/client`

  - Add `SubscriptionReconnectOptions` interface with `maxRetries`, `delay`, `jitter`, `backoffLimit`, and `shouldReconnect` fields.
  - Add `subscriptionReconnect` option to `ClientOptions` for setting a global reconnection policy.
  - Add `reconnect` argument to subscription call args for per-call override (`false` disables reconnection even when a global policy is set; `true` uses the global policy; an object provides call-specific options).
  - Export `defaultSubscriptionDelay(attempt)` — the default backoff formula (`300 × 2^(attempt − 1)` ms, capped by `backoffLimit`, with ±25% jitter).
  - Reconnection is never triggered by manual `.close()`, `AbortSignal` aborts, or `iter.return()` — only by unexpected connection drops.
  - The `Subscription.state` transitions to `'reconnecting'` while a reconnect delay is in progress.

  ### `@cleverbrush/server`

  - Add `ServerBuilder.getSubscriptionRegistrations()` method to expose registered WebSocket subscription metadata for use by documentation generators.

  ### `@cleverbrush/server-openapi`

  - Add `generateAsyncApiSpec()` — converts `ServerBuilder` subscription registrations into an **AsyncAPI 3.0** document. Produces `channels` (with `address`, `messages`), `operations` (`send` for server→client events, `receive` for client→server messages), and `components.schemas` for named schemas.
  - Add `serveAsyncApi()` — middleware that lazily generates and caches the AsyncAPI document; serves it at a configurable path (default: `/asyncapi.json`).
  - Export `AsyncApiDocument`, `AsyncApiInfo`, `AsyncApiServerEntry`, `AsyncApiOptions`, and `ServeAsyncApiOptions` types.

- 190e2fe: Add webhook support via `defineWebhook` and `ServerBuilder.webhook()`.

  - `defineWebhook(name, options)` — creates a `WebhookDefinition` describing an async out-of-band request your API sends to subscribers.
  - `ServerBuilder.webhook(def)` — registers a webhook definition for documentation purposes (webhooks are not served as HTTP routes).
  - `ServerBuilder.getWebhooks()` — returns all registered webhook definitions.
  - `generateOpenApiSpec` now accepts a `webhooks` option and emits a top-level `webhooks` map in the generated OpenAPI 3.1 document.

  `WebhookDefinition` is exported from `@cleverbrush/server`.

- 2c7b7c6: Add first-class WebSocket subscription support across the server and client libraries.

  ### `@cleverbrush/server`

  - Add `endpoint.subscription()` for defining typed WebSocket subscription endpoints in API contracts.
  - Add `SubscriptionBuilder`, `SubscriptionHandler`, `SubscriptionContext`, `tracked()`, and related subscription exports.
  - Extend `mapHandlers()` and `HandlerMap` to support subscription handlers alongside HTTP handlers.
  - Add WebSocket runtime support to `Server` for upgrade routing, frame parsing, incoming/outgoing validation, and tracked events.

  ### `@cleverbrush/client`

  - Detect subscription endpoints in `createClient()` and return typed `Subscription` handles instead of HTTP callables.
  - Add exported subscription utility types including `Subscription`, `SubscriptionCall`, `SubscriptionCallArgs`, `SubscriptionIncoming`, and `SubscriptionOutgoing`.
  - Add React `useSubscription()` and update the unified React client typing so subscription endpoints do not expose query hooks.
  - Fix proxy property resolution to ignore inherited prototype properties when accessing grouped client members.

### Patch Changes

- Updated dependencies [4f266be]
- Updated dependencies [60efc99]
- Updated dependencies [346bcdd]
- Updated dependencies [2f06dc4]
- Updated dependencies [f0f93ba]
- Updated dependencies [0df3d59]
- Updated dependencies [0cc7cbe]
- Updated dependencies [181f89e]
- Updated dependencies [8979127]
- Updated dependencies [b8f1285]
- Updated dependencies [44077df]
- Updated dependencies [3473d7e]
- Updated dependencies [308c9ea]
- Updated dependencies [26a7d85]
  - @cleverbrush/auth@3.0.0
  - @cleverbrush/schema@3.0.0
  - @cleverbrush/di@3.0.0
