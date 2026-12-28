import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { createApp } from '../app.js';

const env = { CASHFREE_APP_ID: 'id', CASHFREE_SECRET_KEY: 'secret', SITE_URL: 'https://x.test/shop' };
const customer = { name: 'Test User', email: 'a@b.com', phone: '9876543210', address: '12 Long Street, Jaipur', pincode: '302001' };
async function run(options, fn) {
  const server = createApp(options).listen(0);
  try { await fn(`http://127.0.0.1:${server.address().port}`); } finally { server.close(); }
}
const post = (url, body, headers = {}) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });

test('order uses server price and validates input', async () => {
  let sent;
  const fetchImpl = async (url, o) => { sent = JSON.parse(o.body); return Response.json({ payment_session_id: 'sess' }); };
  await run({ env, fetchImpl }, async (base) => {
    const ok = await post(`${base}/api/orders`, { items: [{ id: 1, qty: 2, price: 1 }], customer });
    assert.equal(ok.status, 201);
    assert.equal(sent.order_amount, 96000);
    assert.equal((await post(`${base}/api/orders`, { items: [{ id: 1, qty: 1, size: '1×1' }], customer })).status, 400);
    assert.match(sent.order_meta.return_url, /payment-status\?order_id=\{order_id\}$/);
    for (const items of [[], [{ id: 999, qty: 1 }], [{ id: 1, qty: -1 }], [{ id: 12, qty: 2 }]])
      assert.equal((await post(`${base}/api/orders`, { items, customer })).status, 400);
    assert.equal((await post(`${base}/api/orders`, { items: [{ id: 1, qty: 1 }], customer: { ...customer, phone: '1' } })).status, 400);
  });
});
test('status, webhook signature and unconfigured server', async () => {
  await run({ env, fetchImpl: async () => Response.json({ order_status: 'PAID', order_amount: 5 }) }, async (base) => {
    assert.equal((await (await fetch(`${base}/api/orders/VR_1_abcdef12`)).json()).status, 'PAID');
    assert.equal((await fetch(`${base}/api/orders/bad`)).status, 400);
    const body = '{"type":"X"}';
    const sig = crypto.createHmac('sha256', 'secret').update('1' + body).digest('base64');
    assert.equal((await post(`${base}/api/cashfree/webhook`, body, { 'x-webhook-timestamp': '1', 'x-webhook-signature': sig })).status, 200);
    assert.equal((await post(`${base}/api/cashfree/webhook`, body, { 'x-webhook-signature': 'no' })).status, 401);
  });
  await run({ env: {} }, async (base) => assert.equal((await post(`${base}/api/orders`, {})).status, 503));
});
test('rejects split lines over the limit and non-string fields', async () => {
  await run({ env, fetchImpl: async () => Response.json({ payment_session_id: 's' }) }, async (base) => {
    for (const body of [{ items: [{ id: 12, qty: 1 }, { id: 12, qty: 1 }], customer }, { items: [{ id: 1, qty: 1 }], customer: { ...customer, name: {} } }])
      assert.equal((await post(`${base}/api/orders`, body)).status, 400);
  });
});

test('order is saved, webhook is recorded, status is rate limited', async () => {
  const saved = [], paid = [];
  let fail = false;
  const options = { env, fetchImpl: async () => Response.json({ payment_session_id: 's', order_status: 'ACTIVE' }),
    saveOrder: async (o) => { if (fail) throw new Error('db down'); saved.push(o); },
    recordPayment: async (id, e) => { if (fail) throw new Error('db down'); paid.push([id, e]); } };
  await run(options, async (base) => {
    const order = () => post(`${base}/api/orders`, { items: [{ id: 1, qty: 1 }], customer });
    assert.equal((await order()).status, 201);
    assert.equal(saved[0].amount, 48000);
    const body = JSON.stringify({ type: 'PAYMENT_SUCCESS_WEBHOOK', data: { order: { order_id: saved[0].orderId }, payment: { cf_payment_id: 7, payment_status: 'SUCCESS', payment_amount: 48000 } } });
    const hook = () => post(`${base}/api/cashfree/webhook`, body, { 'x-webhook-timestamp': '1', 'x-webhook-signature': crypto.createHmac('sha256', 'secret').update('1' + body).digest('base64') });
    assert.equal((await hook()).status, 200);
    assert.equal(paid[0][1].status, 'SUCCESS');
    fail = true;
    assert.equal((await order()).status, 502);
    assert.equal((await hook()).status, 500);
    for (let n = 0; n < 30; n++) await fetch(`${base}/api/orders/VR_1_abcdef12`);
    assert.equal((await fetch(`${base}/api/orders/VR_1_abcdef12`)).status, 429);
  });
});
