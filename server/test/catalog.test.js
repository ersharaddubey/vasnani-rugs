import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';

test('catalogue: admin key, unique names, save and read', async () => {
  let stored = [];
  const catalog = { list: async () => stored, save: async (l) => { stored = l; } };
  const server = createApp({ env: { ADMIN_KEY: 'k' }, catalog }).listen(0);
  const url = `http://localhost:${server.address().port}/api/products`;
  const put = (key, products) => fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify({ products }) });
  const rug = { id: 1, name: 'Aria', price: 100, image: 'https://x/y.jpg', description: 'a'.repeat(20000) };
  try {
    assert.equal((await put('bad', [rug])).status, 401);
    assert.equal((await put('k', [rug, { ...rug, id: 2 }])).status, 400);
    assert.equal((await put('k', [])).status, 400);
    assert.equal((await put('k', [rug])).status, 200);
    assert.equal((await (await fetch(url)).json()).products[0].name, 'Aria');
  } finally { server.close(); }
});
