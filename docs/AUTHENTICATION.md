# Authentication

Nakama uses Auth.js with the Drizzle adapter and database-backed sessions stored in Neon.

## Enabled providers

- Google OAuth
- GitHub OAuth

A provider is registered only when both of its server-side credentials exist. Configure the callback URLs in the provider consoles:

- Local: `http://localhost:3000/api/auth/callback/google`
- Local: `http://localhost:3000/api/auth/callback/github`
- Vercel: `https://YOUR-VERCEL-DOMAIN/api/auth/callback/google`
- Vercel: `https://YOUR-VERCEL-DOMAIN/api/auth/callback/github`

Replace the Vercel placeholder with the actual deployment hostname. Do not configure the custom domain until the site is ready.

## Required environment variables

- `AUTH_SECRET`: a unique, high-entropy secret. Generate with `openssl rand -base64 32`.
- `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`
- `AUTH_GITHUB_ID` and `AUTH_GITHUB_SECRET`
- `DATABASE_URL`: Neon pooled runtime connection.

Set secrets in Vercel Environment Variables; never commit them to Git.

## Session and access rules

- Sessions use the database strategy.
- The server-side session callback attaches the internal user ID and role.
- Banned or soft-deleted accounts are rejected when an existing user signs in and are not returned as valid sessions.
- Use `requireUser()` for authenticated server routes and `requireRole([...])` for role-gated server pages/actions.
- Authorization must still be checked inside every mutation/API handler. Hiding UI is not access control.

## Deliberately deferred

Email/password login is not enabled. It requires a verified email delivery provider, Argon2id hashing, token hashing and expiry, single-use reset tokens, per-account and per-IP rate limits, and abuse monitoring. TOTP enrollment is also not active until encrypted secret storage and recovery flows are implemented.
