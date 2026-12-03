import test from 'node:test';
import assert from 'node:assert/strict';
import { requireApiKey } from '../src/middleware/api-key.js';

function response() {
  return {
    statusCode: 200,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

test('rejects requests when the service key is missing', () => {
  const previous = process.env.NOTIFICATION_API_KEY;
  delete process.env.NOTIFICATION_API_KEY;
  const res = response();
  let called = false;
  requireApiKey({ get: () => 'anything' }, res, () => { called = true; });
  assert.equal(res.statusCode, 503);
  assert.equal(called, false);
  if (previous !== undefined) process.env.NOTIFICATION_API_KEY = previous;
});

test('rejects an incorrect API key', () => {
  process.env.NOTIFICATION_API_KEY = 'a'.repeat(40);
  const res = response();
  let called = false;
  requireApiKey({ get: () => 'b'.repeat(40) }, res, () => { called = true; });
  assert.equal(res.statusCode, 401);
  assert.equal(called, false);
});

test('accepts a matching API key', () => {
  process.env.NOTIFICATION_API_KEY = 'c'.repeat(40);
  const res = response();
  let called = false;
  requireApiKey({ get: () => 'c'.repeat(40) }, res, () => { called = true; });
  assert.equal(called, true);
});
