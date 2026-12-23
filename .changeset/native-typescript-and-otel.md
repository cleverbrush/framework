---
"@cleverbrush/otel": major
"@cleverbrush/knex-schema": patch
"@cleverbrush/scheduler-postgres": patch
"@cleverbrush/server": patch
"@cleverbrush/storage-s3": patch
---

Upgrade OpenTelemetry to SDK 3.x and API 1.10. Applications using optional
instrumentations or the underlying `NodeSDK` should upgrade their
OpenTelemetry dependencies together. See the [v5-to-v6 migration guide](https://github.com/cleverbrush/framework/blob/master/docs/MIGRATION-v6.md).

Build the framework with TypeScript 7.1.2 and refresh runtime dependencies.
