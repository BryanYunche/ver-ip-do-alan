import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET } from '../api/ip.js';

const call = (headers) => GET(new Request('http://localhost/api/ip', { headers }));

test('usa x-real-ip e não permite cache', async () => {
  const res = call({ 'x-real-ip': '203.0.113.7' });
  assert.deepEqual(await res.json(), { ip: '203.0.113.7' });
  assert.equal(res.headers.get('cache-control'), 'no-store');
});

test('usa o primeiro IP de x-forwarded-for', async () => {
  const res = call({ 'x-forwarded-for': '203.0.113.8, 10.0.0.1' });
  assert.deepEqual(await res.json(), { ip: '203.0.113.8' });
});

test('responde 500 quando não há IP', () => {
  assert.equal(call({}).status, 500);
});
