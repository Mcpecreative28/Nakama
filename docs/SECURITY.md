# Nakama Security Architecture

## Security principles
Least privilege, defense in depth, secure defaults, explicit authorization, input validation, and data minimization.

## STRIDE threat model

| Threat | Example | Planned control |
| --- | --- | --- |
| Spoofing | Account/session impersonation | Auth.js, Argon2id, TOTP, secure cookies |
| Tampering | Modified requests or records | Zod, CSRF/origin checks, database constraints |
| Repudiation | Untraceable admin changes | Append-only audit events |
| Information disclosure | Cross-account data access | Ownership checks, RBAC, minimal logs |
| Denial of service | Login/chat/search floods | Upstash rate limits, Cloudflare WAF and Turnstile |
| Elevation of privilege | User invokes admin actions | Server-side role checks on every mutation |

## OWASP Top 10 / ASVS Level 2 verification

- [ ] A01 Broken Access Control
- [ ] A02 Cryptographic Failures
- [ ] A03 Injection
- [ ] A04 Insecure Design
- [ ] A05 Security Misconfiguration
- [ ] A06 Vulnerable Components
- [ ] A07 Identification and Authentication Failures
- [ ] A08 Software and Data Integrity Failures
- [ ] A09 Security Logging and Monitoring Failures
- [ ] A10 Mishandling of Exceptional Conditions
- [ ] ASVS V2 Authentication
- [ ] ASVS V3 Session Management
- [ ] ASVS V4 Access Control
- [ ] ASVS V5 Validation, Sanitization and Encoding
- [ ] ASVS V6 Stored Cryptography
- [ ] ASVS V9 Communications
- [ ] ASVS V10 Malicious Code
- [ ] ASVS V12 Files and Resources
- [ ] ASVS V13 API and Web Service
- [ ] ASVS V14 Configuration

## Database controls
- Drizzle ORM and parameterized queries.
- UUID identifiers for application-owned records.
- Foreign keys, unique constraints, checks, and indexes.
- Runtime connection uses Neon pooled URL.
- Migration connection uses Neon direct URL.
- Production runtime role should have only required table privileges.
- Audit log writes must be append-only at the application and database permission layers.

## Secrets and deployment
- Never commit .env files or credentials.
- Validate server environment variables at startup.
- Keep production, preview, and development secrets separate.
- Enable secret scanning and dependency alerts.
- Do not expose provider credentials in client components or logs.

## External content and SSRF
- Provider adapters must enforce exact hostname allowlists.
- Reject redirects to hosts outside the allowlist.
- Restrict protocols to HTTPS for external provider requests.
- Do not accept arbitrary user-supplied proxy URLs.
- Scraper selectors are configuration, not a trust boundary.

## Status
This is a threat model and implementation checklist, not a security certification. Unchecked controls are not verified.