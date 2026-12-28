// Uses its own database, moonlog_test, which is emptied before and after the tests.
process.env.JWT_SECRET = 'test-secret';
const TEST_URI = process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/moonlog_test';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const app = require('../app');
const User = require('../models/User');

let server;
let base;

const send = async (method, path, { body, token } = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
};

const jane = { name: 'Jane Doe', email: 'Jane@Example.com', password: 'secret123' };

before(async () => {
  await mongoose.connect(TEST_URI, { serverSelectionTimeoutMS: 5000 });
  await User.deleteMany({});
  await User.init();
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (mongoose.connection.readyState === 1) await User.deleteMany({});
  await mongoose.disconnect();
  server?.close();
});

test('signs up without returning or storing the plain password', async () => {
  const { status, data } = await send('POST', '/auth/signup', { body: jane });
  assert.equal(status, 201);
  assert.ok(data.token);
  assert.deepEqual(Object.keys(data.user).sort(), ['email', 'id', 'name']);
  assert.equal(data.user.email, 'jane@example.com');
  const saved = await User.findOne({ email: 'jane@example.com' }).select('+password');
  assert.notEqual(saved.password, jane.password);
});

test('refuses a second account with the same email', async () => {
  const { status } = await send('POST', '/auth/signup', { body: jane });
  assert.equal(status, 409);
});

test('refuses missing fields, bad passwords and bad emails', async () => {
  const changes = [{ name: '' }, { password: 'short' }, { password: 'x'.repeat(73) }, { email: 'nope' }];
  for (const change of changes) {
    const { status } = await send('POST', '/auth/signup', {
      body: { ...jane, email: 'new@example.com', ...change },
    });
    assert.equal(status, 400, JSON.stringify(change));
  }
});

test('signs in, whatever the letter case of the email', async () => {
  const { status, data } = await send('POST', '/auth/login', {
    body: { email: 'JANE@example.com', password: jane.password },
  });
  assert.equal(status, 200);
  assert.ok(data.token);
});

test('refuses a wrong password, an unknown email and a query object', async () => {
  const wrong = await send('POST', '/auth/login', { body: { email: jane.email, password: 'wrong-one' } });
  const unknown = await send('POST', '/auth/login', { body: { email: 'a@b.co', password: 'whatever' } });
  const query = await send('POST', '/auth/login', { body: { email: { $ne: null }, password: 'whatever' } });
  assert.deepEqual([wrong.status, unknown.status, query.status], [401, 401, 400]);
  assert.equal(wrong.data.message, unknown.data.message);
});

test('returns the signed-in user only for a valid token', async () => {
  const { data } = await send('POST', '/auth/login', { body: jane });
  const me = await send('GET', '/auth/me', { token: data.token });
  assert.equal(me.data.user.name, 'Jane Doe');

  const forged = jwt.sign({ id: data.user.id }, 'another-secret');
  const expired = jwt.sign({ id: data.user.id }, 'test-secret', { expiresIn: -1 });
  for (const token of [undefined, forged, expired]) {
    assert.equal((await send('GET', '/auth/me', { token })).status, 401);
  }
});
