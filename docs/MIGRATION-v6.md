# Migrate from Framework v5 to v6

## OpenTelemetry

Framework v6 uses OpenTelemetry SDK 3.x. Upgrade the application's OpenTelemetry
API to the 1.10.x line and upgrade the SDK packages and optional instrumentations
together. Supported optional instrumentations are HTTP 0.303.x, Undici 0.37.x,
and Node runtime metrics 0.40.x.

Import the Logs API from `@opentelemetry/api` and trace SDK classes from
`@opentelemetry/sdk-trace`. The `sdk` field on the handle returned by
`setupOtel` exposes the SDK 3.x `NodeSDK`. Applications using it directly
should follow the [OpenTelemetry migration guide](https://github.com/open-telemetry/opentelemetry-js/blob/main/doc/3.x/migration-guide.md)
when updating their SDK code.
