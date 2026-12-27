import express from 'express';
import crypto from 'node:crypto';
import { products } from '../src/data/products.js';

const API_VERSION = '2025-01-01';
const clean = (v) => String(v ?? '').trim();

export function createApp({ env = process.env, fetchImpl = fetch, saveEnquiry = null } = {}) {
  const mode = env.CASHFREE_ENV === 'production' ? 'production' : 'sandbox';
  const host = mode === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg';
  const site = clean(env.SITE_URL).replace(/\/$/, '');
  const ready = env.CASHFREE_APP_ID && env.CASHFREE_SECRET_KEY && site;
  const cashfree = (path, options = {}) => fetchImpl(host + path, { ...options, signal: AbortSignal.timeout(15000), headers: {
    'Content-Type': 'application/json', 'x-api-version': API_VERSION,
    'x-client-id': env.CASHFREE_APP_ID, 'x-client-secret': env.CASHFREE_SECRET_KEY } });

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '10kb', verify: (req, res, buf) => { req.rawBody = buf.toString('utf8'); } }));
  app.use('/api', (req, res, next) => {
    if (site) res.set({ 'Access-Control-Allow-Origin': new URL(site).origin, 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' });
    return req.method === 'OPTIONS' ? res.sendStatus(204) : next();
  });
  const hits = new Map();
  const limit = (req, res, next) => {
    const now = Date.now();
    if (hits.size > 5000) hits.clear();
    const recent = (hits.get(req.ip) || []).filter((t) => now - t < 60000);
    if (recent.length >= 10) return res.status(429).json({ error: 'Too many requests. Try again in a minute.' });
    hits.set(req.ip, [...recent, now]);
    next();
  };

  app.post('/api/orders', limit, async (req, res) => {
    if (!ready) return res.status(503).json({ error: 'Online payment is not configured yet.' });
    const { items, customer = {} } = req.body || {};
    const [name, email, phone, address, pincode] = ['name', 'email', 'phone', 'address', 'pincode'].map((k) => clean(customer?.[k]));
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 100 || !/^[6-9]\d{9}$/.test(phone) || address.length < 10 || address.length > 250 || !/^[1-9]\d{5}$/.test(pincode))
      return res.status(400).json({ error: 'Please check your name, email, mobile, address and PIN code.' });
    if (!Array.isArray(items) || !items.length || items.length > products.length) return res.status(400).json({ error: 'Invalid cart.' });
    // Prices always come from the server catalogue, never from the browser.
    let amount = 0;
    const lines = [];
    for (const item of items) {
      const p = products.find((x) => x.id === item?.id);
      if (!p || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > (p.unique ? 1 : 10))
        return res.status(400).json({ error: p?.unique ? `${p.name} is a unique piece: quantity must be 1.` : 'Invalid item or quantity (maximum 10).' });
      amount += p.price * item.qty;
      lines.push(`${p.id}x${item.qty}`);
    }
    if (amount < 25000) amount += Number(env.SHIPPING_FEE) || 0;
    const orderId = `VR_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    try {
      const r = await cashfree('/orders', { method: 'POST', body: JSON.stringify({
        order_id: orderId, order_amount: amount, order_currency: 'INR',
        customer_details: { customer_id: `C_${phone}`, customer_name: name, customer_email: email, customer_phone: phone },
        order_meta: { return_url: `${site}/payment-status?order_id={order_id}` },
        order_tags: { items: lines.join(','), address, pincode },
      }) });
      const data = await r.json();
      if (!r.ok || !data.payment_session_id) { console.error('Cashfree order failed', r.status, data.code, data.message); return res.status(502).json({ error: 'Could not start the payment. Please try again.' }); }
      res.status(201).json({ orderId, paymentSessionId: data.payment_session_id, mode });
    } catch (e) { console.error(e.message); res.status(502).json({ error: 'Payment gateway is unreachable. Please try again.' }); }
  });

  app.get('/api/orders/:id', async (req, res) => {
    if (!ready) return res.status(503).json({ error: 'Payment not configured.' });
    if (!/^VR_\d+_[a-f0-9]{8}$/.test(req.params.id)) return res.status(400).json({ error: 'Invalid order ID.' });
    try {
      const r = await cashfree(`/orders/${req.params.id}`);
      const data = await r.json();
      if (!r.ok) return res.status(r.status === 404 ? 404 : 502).json({ error: 'Order could not be checked.' });
      res.json({ status: data.order_status, amount: data.order_amount });
    } catch { res.status(502).json({ error: 'Payment gateway is unreachable.' }); }
  });

  app.post('/api/cashfree/webhook', (req, res) => {
    const ts = req.get('x-webhook-timestamp') || '';
    const given = Buffer.from(req.get('x-webhook-signature') || '');
    const expected = Buffer.from(crypto.createHmac('sha256', env.CASHFREE_SECRET_KEY || '').update(ts + (req.rawBody || '')).digest('base64'));
    if (!env.CASHFREE_SECRET_KEY || given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return res.sendStatus(401);
    console.log('Cashfree webhook', req.body?.type, req.body?.data?.order?.order_id, req.body?.data?.payment?.payment_status);
    res.sendStatus(200);
  });

  app.post('/api/enquiries', limit, async (req, res) => {
    if (!saveEnquiry) return res.status(503).json({ error: 'Enquiry storage is not configured.' });
    const [name, contact, message] = ['name', 'contact', 'message'].map((k) => clean(req.body?.[k]));
    if (!name || !contact || !message) return res.status(400).json({ error: 'All fields are required.' });
    try { await saveEnquiry({ name: name.slice(0, 100), contact: contact.slice(0, 100), message: message.slice(0, 1000) }); res.status(201).json({ ok: true }); }
    catch { res.status(500).json({ error: 'Could not save the enquiry.' }); }
  });
  return app;
}
