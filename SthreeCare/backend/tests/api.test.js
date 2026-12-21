// API tests. Validation/auth-guard tests need no database.
// DB tests run only if a MongoDB is reachable: set MONGODB_URI_TEST, or mongodb-memory-server can download a binary.
process.env.JWT_SECRET = 'test-secret-test-secret-test-secret';
process.env.GEMINI_API_KEY = '';
const test = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const http = require('node:http');
const app = require('../app');

let server; let base;
test.before(async () => {
  server = http.createServer(app);
  await new Promise((r) => server.listen(0, r));
  base = `http://127.0.0.1:${server.address().port}`;
});
test.after(async () => { server.close(); await mongoose.disconnect().catch(() => {}); });

const call = async (path, { method = 'GET', body, token } = {}) => {
  const res = await fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, data: await res.json().catch(() => ({})) };
};

test('health endpoint', async () => { assert.strictEqual((await call('/api/health')).status, 200); });
test('unknown route is 404', async () => { assert.strictEqual((await call('/api/nope')).status, 404); });
test('protected routes reject missing token', async () => {
  for (const p of ['/api/periods', '/api/settings', '/api/auth/me']) assert.strictEqual((await call(p)).status, 401, p);
  assert.strictEqual((await call('/api/chat', { method: 'POST', body: { message: 'hi' } })).status, 401);
});
test('protected routes reject bad token', async () => { assert.strictEqual((await call('/api/periods', { token: 'garbage' })).status, 401); });
test('register validation', async () => {
  assert.strictEqual((await call('/api/auth/register', { method: 'POST', body: { name: 'A', email: 'bad', password: '12345678' } })).status, 400);
  assert.strictEqual((await call('/api/auth/register', { method: 'POST', body: { name: 'A', email: 'a@b.com', password: 'short' } })).status, 400);
});
test('login validation', async () => { assert.strictEqual((await call('/api/auth/login', { method: 'POST', body: { email: 'x' } })).status, 400); });

// ---- DB-backed tests ----
async function tryConnect() {
  try {
    if (process.env.MONGODB_URI_TEST) { await mongoose.connect(process.env.MONGODB_URI_TEST, { serverSelectionTimeoutMS: 4000 }); return null; }
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mem = await MongoMemoryServer.create();
    await mongoose.connect(mem.getUri());
    return mem;
  } catch (e) { return e; }
}

test('database-backed flows', async (t) => {
  const failure = await tryConnect();
  if (failure) { t.skip(`No MongoDB available (${String(failure.message).slice(0, 80)})`); return; }
  const mk = async (email) => (await call('/api/auth/register', { method: 'POST', body: { name: 'Test', email, password: 'password123', language: 'te' } })).data;
  const a = await mk('a@example.com'); const b = await mk('b@example.com');
  assert.ok(a.token); assert.strictEqual(a.settings.language, 'te'); assert.strictEqual(a.user.password, undefined);
  assert.strictEqual((await call('/api/auth/register', { method: 'POST', body: { name: 'T', email: 'a@example.com', password: 'password123' } })).status, 409);
  assert.strictEqual((await call('/api/auth/login', { method: 'POST', body: { email: 'a@example.com', password: 'wrongpass1' } })).status, 401);
  assert.ok((await call('/api/auth/login', { method: 'POST', body: { email: 'a@example.com', password: 'password123' } })).data.token);

  const mkP = (token, startDate, endDate) => call('/api/periods', { method: 'POST', token, body: { startDate, endDate } });
  const p1 = await mkP(a.token, '2026-01-01', '2026-01-05'); assert.strictEqual(p1.status, 201);
  await mkP(a.token, '2026-01-29', '2026-02-02');
  assert.strictEqual((await mkP(a.token, '2026-03-10', '2026-03-01')).status, 400);
  const list = await call('/api/periods', { token: a.token });
  assert.strictEqual(list.data.records.length, 2); assert.strictEqual(list.data.stats.averageCycleLength, 28);

  const id = p1.data.record._id;
  assert.strictEqual((await call(`/api/periods/${id}`, { token: b.token })).status, 404);
  assert.strictEqual((await call(`/api/periods/${id}`, { method: 'PUT', token: b.token, body: { flow: 'heavy' } })).status, 404);
  assert.strictEqual((await call(`/api/periods/${id}`, { method: 'DELETE', token: b.token })).status, 404);
  assert.strictEqual((await call('/api/periods', { token: b.token })).data.records.length, 0);
  assert.strictEqual((await call(`/api/periods/${id}`, { method: 'PUT', token: a.token, body: { flow: 'heavy' } })).data.record.flow, 'heavy');
  assert.strictEqual((await call(`/api/periods/${id}`, { method: 'DELETE', token: a.token })).status, 200);

  assert.strictEqual((await call('/api/settings', { method: 'PUT', token: a.token, body: { language: 'fr' } })).status, 400);
  assert.strictEqual((await call('/api/settings', { method: 'PUT', token: a.token, body: { language: 'en', defaultCycleLength: 30 } })).data.settings.defaultCycleLength, 30);

  // Chat with no API key must fail gracefully
  assert.strictEqual((await call('/api/chat', { method: 'POST', token: a.token, body: { message: 'hello', language: 'en' } })).status, 503);

  assert.strictEqual((await call('/api/auth/account', { method: 'DELETE', token: a.token, body: { password: 'nope12345' } })).status, 401);
  assert.strictEqual((await call('/api/auth/account', { method: 'DELETE', token: a.token, body: { password: 'password123' } })).status, 200);
  assert.strictEqual((await call('/api/auth/me', { token: a.token })).status, 401);
});
