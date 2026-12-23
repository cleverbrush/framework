# Cleverbrush Framework

[![CI](https://github.com/cleverbrush/framework/actions/workflows/ci.yml/badge.svg)](https://github.com/cleverbrush/framework/actions/workflows/ci.yml)
[![License: BSD-3-Clause](https://img.shields.io/badge/license-BSD--3--Clause-blue.svg)](./LICENSE)
[![Standard Schema v1](https://img.shields.io/badge/Standard%20Schema-v1-blue)](https://standardschema.dev/)
<!-- coverage-badge-start -->
![Unit coverage](https://img.shields.io/badge/unit_coverage-92.2%25-brightgreen)
<!-- coverage-badge-end -->

Cleverbrush is a schema-first TypeScript framework monorepo. It provides the
building blocks for contract-driven web applications: validation, object
mapping, React forms, typed HTTP clients, server endpoint contracts, OpenAPI,
dependency injection, environment parsing, persistence helpers, logging, and
OpenTelemetry.

`@cleverbrush/schema` is the foundation. A single schema definition can drive
runtime validation, TypeScript inference, property descriptors, forms, mappers,
JSON Schema, API contracts, and Standard Schema integrations.

## Packages

| Package | Description |
| --- | --- |
| [`@cleverbrush/schema`](./libs/schema) | Immutable fluent schemas with runtime validation, type inference, property descriptors, extensions, and Standard Schema v1 support. |
| [`@cleverbrush/server`](./libs/server) | Schema-first HTTP endpoint contracts, validation, authorization, dependency injection, and RFC 9457 errors. |
| [`@cleverbrush/client`](./libs/client) | Type-safe HTTP client for `@cleverbrush/server` contracts, with optional batching, retries, dedupe, cache tags, offline queue, and React integration. |
| [`@cleverbrush/server-openapi`](./libs/server-openapi) | OpenAPI 3.x generation from server endpoint metadata. |
| [`@cleverbrush/mapper`](./libs/mapper) | Schema-driven object mapping with compile-time completeness checks and type-safe property selectors. |
| [`@cleverbrush/react-form`](./libs/react-form) | Headless React form primitives powered by schema property descriptors. |
| [`@cleverbrush/schema-json`](./libs/schema-json) | JSON Schema generation and JSON Schema to Cleverbrush schema conversion. |
| [`@cleverbrush/di`](./libs/di) | Small dependency-injection container used by server and application code. |
| [`@cleverbrush/auth`](./libs/auth) | Principal and authorization utility types. |
| [`@cleverbrush/env`](./libs/env) | Environment-variable parsing and validation with schema builders. |
| [`@cleverbrush/orm`](./libs/orm) | Knex-backed ORM layer with typed entity maps and query helpers. |
| [`@cleverbrush/orm-cli`](./libs/orm-cli) | CLI tooling for ORM migrations. |
| [`@cleverbrush/knex-schema`](./libs/knex-schema) | Knex schema helpers that connect database names to schema metadata. |
| [`@cleverbrush/knex-clickhouse`](./libs/knex-clickhouse) | ClickHouse dialect support for Knex. |
| [`@cleverbrush/log`](./libs/log) | Structured logging pipeline, sinks, batching, redaction, and context helpers. |
| [`@cleverbrush/otel`](./libs/otel) | OpenTelemetry setup and instrumentation helpers for apps and clients. |
| [`@cleverbrush/async`](./libs/async) | Async utilities including collector, debounce, throttle, and retry. |
| [`@cleverbrush/deep`](./libs/deep) | Deep equality, deep extension, flattening, and object utilities. |
| [`@cleverbrush/scheduler`](./libs/scheduler) | Typed durable jobs, recurring triggers and ordered progress. |
| [`@cleverbrush/scheduler-postgres`](./libs/scheduler-postgres) | PostgreSQL job persistence, transactional enqueue and fenced leases. |
| [`@cleverbrush/storage`](./libs/storage) | Provider-neutral object storage contracts and public URL mapping. |
| [`@cleverbrush/storage-s3`](./libs/storage-s3) | Streaming S3-compatible storage for self-hosted and hosted providers. |

## How The Pieces Fit

```ts
import { object, string, number, type InferType } from '@cleverbrush/schema';
import { endpoint, route } from '@cleverbrush/server/contract';

const UserSchema = object({
    id: number().isInteger().min(1),
    email: string().email(),
    displayName: string().minLength(2)
});

type User = InferType<typeof UserSchema>;

const GetUserEndpoint = endpoint
    .get('/api/users', route({ id: number().coerce().isInteger().min(1) })`/${p => p.id}`)
    .responses({ 200: UserSchema });
```

That same schema can be reused across the stack:

- Runtime validation through `.validate()` and `.validateAsync()`.
- Type inference through `InferType`.
- API input and response contracts in `@cleverbrush/server`.
- Typed clients through `@cleverbrush/client`.
- OpenAPI documents through `@cleverbrush/server-openapi`.
- Type-safe object mapping through `@cleverbrush/mapper`.
- React form fields through `@cleverbrush/react-form`.
- JSON Schema interop through `@cleverbrush/schema-json`.
- Standard Schema compatible integrations such as TanStack Form and T3 Env.

## Repository Layout

```text
libs/          publishable @cleverbrush/* packages
demos/         demo applications and e2e setup
websites/      docs, schema site, playground, and shared website UI
scripts/       build, release, docs, and website helper scripts
```

The repository uses npm workspaces, Turborepo, TypeScript, Biome, Vitest, and
ES modules.

## Development

Use the latest Node.js 24 LTS patch (24.15 or newer) and npm 11. The
repository builds and type-checks with TypeScript 7.1.2. API reference
generation uses a private TypeDoc workspace with TypeScript 6.0.3.

```bash
npm ci
npm run lint
npm run build
npm run test
```

Useful targeted commands:

```bash
npx vitest --run libs/schema
npm run typecheck:schema-site
npm run typecheck:docs-site
npm run build:schema-site
npm run build:docs-site
```

The demo app can be started with:

```bash
npm run dev:demo
```

This starts the todo backend, frontend, and local database stack used by the
demo workflow.

## Documentation

- [Migrating from v4.x to v5](./docs/MIGRATION-v5.md)
- [Security guidance](./SECURITY.md)

- Framework docs: https://docs.cleverbrush.com
- Schema docs and playground: https://schema.cleverbrush.com
- Standard Schema: https://standardschema.dev

Each package also has local source, tests, and exports under `libs/`.

Generate the API reference from the current package sources and READMEs:

```bash
npm run build
npm run docs
npm run docs:snapshot
```

Generation writes `websites/docs/public/api-docs/latest/` using the next version
planned by pending changesets, or the shared package version when none remain.
It leaves package versions, changelogs, and changesets untouched. The snapshot
command archives that output under `v<version>/` and updates the version picker.
It rejects stale output and existing snapshots. Commit the numbered archive;
`latest/` is generated during the docs container build and remains ignored by
Git. To generate and archive an explicit version, set `VERSION=1.2.3` for both
documentation commands.

## Quality Gates

Every change should leave these commands passing:

```bash
npm run lint
npm run build
npm run test
```

Website changes should also run the relevant site typecheck or build command.
Published package behavior changes require a changeset.

## Release

This repository uses Changesets and fixed-version package releases. Add a
changeset with your package changes:

```bash
npm run changeset
```

After merging to `master`, the release workflow opens a version PR that runs
`npm run version`. Merging that PR runs `npm run release` to publish on npm.
Documentation generation does not require either command.

For beta releases:

```bash
npm run publish:beta
```

## License

All Framework libraries are licensed under BSD-3-Clause. See [LICENSE](./LICENSE).
Each published package includes the same license text; `npm run test:packages`
verifies license text and metadata in both source packages and installed tarballs.
