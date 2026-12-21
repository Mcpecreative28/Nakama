# Nakama Architecture

## Runtime
Next.js App Router and TypeScript run on Vercel. Neon PostgreSQL stores application data. Cloudflare provides edge protection and challenge services. Upstash Redis will provide rate limits and ephemeral coordination.

## Data access
- src/db/schema.ts: canonical Drizzle schema.
- src/db/index.ts: pooled Neon runtime client.
- drizzle.config.ts: direct Neon connection for migration generation and execution.
- src/db/seed.ts: idempotent reference-data seed.

## Planned application boundaries
- app/: routes, layouts, route handlers.
- components/: reusable interface components.
- features/: domain-specific UI and workflows.
- lib/: validation and shared utilities.
- server/: authorization and business services.
- providers/: metadata and content provider adapters.
- db/: schema, migrations, and seed.
- tests/: integration and browser tests.

## Provider contract
Provider adapters normalize remote metadata into application-owned DTOs. Provider configuration must be allowlisted and validated server-side. Remote content URLs are never trusted solely because they came from a provider response.