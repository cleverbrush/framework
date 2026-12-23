# ── Stage 1: builder ──────────────────────────────────────────────────────────
# Build context must be the monorepo root
FROM node:24-alpine AS builder

WORKDIR /app

# Copy root workspace manifest for npm workspaces resolution
COPY package.json package-lock.json turbo.json tsconfig.json tsconfig.build.json ./

# Copy every workspace manifest so npm ci validates the complete lockfile.
COPY libs/async/package.json ./libs/async/
COPY libs/auth/package.json ./libs/auth/
COPY libs/benchmarks/package.json ./libs/benchmarks/
COPY libs/client/package.json ./libs/client/
COPY libs/deep/package.json ./libs/deep/
COPY libs/di/package.json ./libs/di/
COPY libs/env/package.json ./libs/env/
COPY libs/knex-clickhouse/package.json ./libs/knex-clickhouse/
COPY libs/knex-schema/package.json ./libs/knex-schema/
COPY libs/log/package.json ./libs/log/
COPY libs/mapper/package.json ./libs/mapper/
COPY libs/orm/package.json ./libs/orm/
COPY libs/orm-cli/package.json ./libs/orm-cli/
COPY libs/otel/package.json ./libs/otel/
COPY libs/react-form/package.json ./libs/react-form/
COPY libs/scheduler/package.json ./libs/scheduler/
COPY libs/scheduler-postgres/package.json ./libs/scheduler-postgres/
COPY libs/schema/package.json ./libs/schema/
COPY libs/schema-json/package.json ./libs/schema-json/
COPY libs/server/package.json ./libs/server/
COPY libs/server-integration-tests/package.json ./libs/server-integration-tests/
COPY libs/server-openapi/package.json ./libs/server-openapi/
COPY libs/storage/package.json ./libs/storage/
COPY libs/storage-s3/package.json ./libs/storage-s3/
COPY demos/e2e/package.json ./demos/e2e/
COPY demos/todo-backend/package.json ./demos/todo-backend/
COPY demos/todo-frontend/package.json ./demos/todo-frontend/
COPY websites/docs/package.json ./websites/docs/
COPY websites/schema/package.json ./websites/schema/
COPY websites/shared/package.json ./websites/shared/
COPY scripts/api-docs/package.json ./scripts/api-docs/

# Install all workspace dependencies
RUN npm ci --ignore-scripts

# Copy all lib sources (needed for workspace build)
COPY libs/ ./libs/

# Copy backend source, build config, and migrations
COPY demos/todo-backend/tsconfig.build.json demos/todo-backend/tsup.config.ts ./demos/todo-backend/
COPY demos/todo-backend/src/ ./demos/todo-backend/src/
COPY demos/todo-backend/migrations/ ./demos/todo-backend/migrations/

# Build the backend and its workspace dependencies via turbo
RUN npx turbo run build --filter=@cleverbrush/todo-backend

# Prepare a flat node_modules for the runtime stage:
# - dereference symlinks so workspace packages become real copies
# - remove @cleverbrush/* since they are bundled by tsup (noExternal)
RUN cp -rL /app/node_modules /app/runtime_modules && \
    rm -rf /app/runtime_modules/@cleverbrush
# ── Stage 2: runtime ──────────────────────────────────────────────────────────
FROM node:24-alpine AS runtime

LABEL org.opencontainers.image.title="ToDo Management API"
LABEL org.opencontainers.image.description="Production-ready ToDo REST API built with @cleverbrush/* framework"
LABEL org.opencontainers.image.licenses="BSD-3-Clause"

# Run as non-root for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

# Copy only what is needed at runtime
# @cleverbrush/* packages are bundled by tsup (noExternal), so only
# third-party deps (knex, pg, google-auth-library, etc.) are needed.
COPY --chown=appuser:appgroup --from=builder /app/runtime_modules/ ./node_modules/
COPY --chown=appuser:appgroup --from=builder /app/demos/todo-backend/dist/ ./dist/
COPY --chown=appuser:appgroup --from=builder /app/demos/todo-backend/migrations/ ./migrations/

# Create logs directory for file sink
RUN mkdir -p /app/logs && chown appuser:appgroup /app /app/logs
USER appuser

ENV NODE_ENV=production

EXPOSE 3000

CMD ["node", "--experimental-loader=@opentelemetry/instrumentation/hook.mjs", "--import", "./dist/telemetry.js", "dist/index.js"]
