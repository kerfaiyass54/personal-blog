# Standalone Notification Service

A self-contained Node.js/Express API using MongoDB. It has no dependency on the Spring Boot application, Kafka, Elasticsearch, or any other project service.

## Requirements

- Node.js 22+
- MongoDB 6+

## Run locally

```bash
cd notification-service
cp .env.example .env
# Set NOTIFICATION_API_KEY to a random secret of at least 32 characters.
npm install
npm run dev
```

The service listens on `http://localhost:8090`. MongoDB database and collection indexes are created by Mongoose when the service connects.

## API

All `/api/notifications` endpoints require the `X-Notification-Api-Key` header. The key is a temporary standalone boundary until a central identity provider is introduced. Do not expose this shared key in a browser application; keep calls server-to-server until proper user authentication is integrated.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Liveness check |
| POST | `/api/notifications` | Create a notification |
| GET | `/api/notifications?recipientId=...&page=1&limit=20` | Paginated recipient inbox |
| GET | `/api/notifications?recipientId=...&unreadOnly=true` | Unread inbox |
| PATCH | `/api/notifications/:id/read` | Mark one notification as read |
| PATCH | `/api/notifications/read-all` | Mark recipient notifications as read |
| DELETE | `/api/notifications/:id?recipientId=...` | Delete one notification |

Create payload:

```json
{
  "recipientId": "user-123",
  "type": "system",
  "title": "Welcome",
  "message": "Your account is ready.",
  "data": { "source": "onboarding" }
}
```

## Security and operations

- API key is compared using a constant-time comparison.
- Helmet security headers, strict CORS allow-list, JSON body size limit and rate limiting are enabled.
- All list, update and delete operations are scoped by recipientId.
- Never commit `.env`; use a secret manager in deployed environments.
- The API key is service-level protection, not per-user identity. Before connecting a browser client, replace it with verified user identity and authorization; do not ship the shared key to Angular.
- Add TLS and restrict network access in production.

## Tests

```bash
npm test
```
