# Security hardening notes

## Implemented on this branch

- Public endpoint allow-list reduced to registration, login and password-reset endpoints; other APIs require authentication by default.
- Writer-only mutations and writer/reader statistics routes receive backend role checks.
- Public registration always creates a READER account; clients cannot self-assign WRITER.
- Login verifies the BCrypt password before issuing a JWT and uses a generic credential error.
- JWT lifetime defaults to 15 minutes; secret strength and lifetime are validated at startup.
- MongoDB, mail and JWT credentials are externalized to environment variables.
- CORS is centrally configured and wildcard controller-level CORS declarations are removed.

## Required incident response

The previous default-branch configuration contained committed mail credentials and a JWT signing secret. Treat both as compromised:
1. Revoke/rotate the mail account's app password immediately.
2. Generate a new random JWT signing secret (at least 32 bytes) and invalidate all existing tokens.
3. Set `MAIL_USERNAME`, `MAIL_PASSWORD`, `JWT_SECRET`, `MONGODB_URI`, and `CORS_ALLOWED_ORIGINS` in the deployment secret store.
4. Remove exposed values from repository history using a coordinated history rewrite after rotating them. Deleting a secret in a new commit does not erase it from old commits, forks, or caches.

Example secret generation (PowerShell):
```powershell
$bytes = New-Object byte[] 48
[Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
[Convert]::ToBase64String($bytes)
```

## Remaining security work before production

- Audit every controller/service for object-level authorization (IDOR), especially endpoints that accept an email, username or resource ID from the caller. The current authentication principal must own the resource or have an explicit privileged role.
- Review all role-sensitive endpoints and add authorization tests for every HTTP method.
- Add rate limiting and account lockout/backoff to login and password-reset flows.
- Move access tokens to short-lived in-memory storage with a refresh strategy, or use Secure/HttpOnly/SameSite cookies with CSRF protection. Session storage is still exposed to successful XSS.
- Add dependency scanning, secret scanning and integration tests against the actual MongoDB-backed security flows.
- Confirm the deployed CORS origin list and TLS configuration; never use wildcard origins with credentials.
