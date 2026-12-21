# Nakama

A unified anime and comics platform: discover anime, manga, manhwa, and manhua.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Auth.js (Phase B)
- Neon PostgreSQL + Drizzle ORM
- Upstash Redis (later phase)
- Cloudflare edge security (deployment phase)
- Vercel hosting

## Requirements
- Node.js 22.14+
- npm
- A Neon PostgreSQL project

## Setup
1. Clone this repository.
2. Install packages with npm install.
3. Copy .env.example to .env.
4. Fill DATABASE_URL with the Neon pooled connection string.
5. Fill DATABASE_URL_UNPOOLED with the Neon direct connection string.
6. Generate and apply migrations:

    npm run db:generate
    npm run db:migrate
    npm run db:seed

7. Start development with npm run dev.

## Database connections
- DATABASE_URL: pooled connection for serverless runtime.
- DATABASE_URL_UNPOOLED: direct connection for Drizzle migrations.
- Keep sslmode=require in both Neon URLs.
- Never commit real connection strings.

## Quality checks
    npm run typecheck
    npm run lint
    npm test
    npm run build

## Repository structure
- src/app: Next.js routes and global styles.
- src/db: Drizzle schema, database client, seed.
- src/lib: environment validation and shared validation.
- docs: architecture and security notes.
- src/db/migrations: generated SQL migrations (commit after review).

## Deployment
Connect this GitHub repository to Vercel. Add environment variables in Vercel Project Settings. Cloudflare DNS/WAF/Turnstile will be configured once the deployment hostname is known.

## Adding a provider
Implement the normalized provider contract in the provider phase. Validate remote URLs and hostnames, enforce timeouts and response-size limits, cache metadata, and normalize errors before data reaches the UI.

## Security
See docs/SECURITY.md. The project is being built in phases; the checklist distinguishes planned controls from verified controls.

## License
Not selected yet.

## Authentication setup

Google and GitHub OAuth configuration, callback URLs, session behavior, and required environment variables are documented in [docs/AUTHENTICATION.md](docs/AUTHENTICATION.md).
