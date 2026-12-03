import { timingSafeEqual } from 'node:crypto';

export function requireApiKey(req, res, next) {
  const configuredKey = process.env.NOTIFICATION_API_KEY;
  const suppliedKey = req.get('x-notification-api-key') ?? '';

  if (!configuredKey || configuredKey.length < 32) {
    return res.status(503).json({ error: 'Notification API is not configured securely' });
  }

  const expected = Buffer.from(configuredKey);
  const actual = Buffer.from(suppliedKey);

  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  return next();
}
