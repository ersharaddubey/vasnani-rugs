import express from 'express';
import crypto from 'node:crypto';
import { products } from '../client/data/products.js';
import { ownSize, priceFor } from '../client/data/sizes.js';

const API_VERSION = '2025-01-01';
const clean = (v) => (typeof v === 'string' ? v.trim() : '');

export function createApp({ env = process.env, fetchImpl = fetch, saveEnquiry = null, saveOrder = null, recordPayment = null } = {}) {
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
    if (site) res.set({ 'Access-Control-Allow-Origin': new URL(site).origin, 'Access-Control-Allow-Headers': 'Content-Type, x-admin-key', Vary: 'Origin' });
    return req.method === 'OPTIONS' ? res.sendStatus(204) : next();
  });
  const limiter = (max) => {
    const hits = new Map();
    return (req, res, next) => {
      const now = Date.now();
      if (hits.size > 5000) hits.clear();
      const recent = (hits.get(req.ip) || []).filter((t) => now - t < 60000);
      if (recent.length >= max) return res.status(429).json({ error: 'Too many requests. Try again in a minute.' });
      hits.set(req.ip, [...recent, now]);
      next();
    };
  };
  const limit = limiter(10);
  const statusLimit = limiter(30);
  const uploadLimit = limiter(60);

  app.post('/api/orders', limit, async (req, res) => {
    if (!ready) return res.status(503).json({ error: 'Online payment is not configured yet.' });
    const { items, customer = {} } = req.body || {};
    const [name, email, phone, address, pincode] = ['name', 'email', 'phone', 'address', 'pincode'].map((k) => clean(customer?.[k]));
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 100 || !/^[6-9]\d{9}$/.test(phone) || address.length < 10 || address.length > 250 || !/^[1-9]\d{5}$/.test(pincode))
      return res.status(400).json({ error: 'Please check your name, email, mobile, address and PIN code.' });
    if (!Array.isArray(items) || !items.length || items.length > 50) return res.status(400).json({ error: 'Your cart is empty or invalid.' });
    const lines = [];
    let amount = 0;
    const totals = new Map();
    for (const row of items) {
      const product = products.find((p) => p.id === Number(row?.id));
      const qty = Number(row?.qty);
      const size = product && (row.size === undefined ? ownSize(product) : String(row.size));
      const price = product && priceFor(product, size);
      if (!price || !Number.isInteger(qty) || qty < 1 || qty > 10 || (product.unique && qty !== 1)) return res.status(400).json({ error: 'A cart item is invalid.' });
      const total = (totals.get(product.id) || 0) + qty;
      if (total > (product.unique ? 1 : 10)) return res.status(400).json({ error: 'A cart item is over the quantity limit.' });
      totals.set(product.id, total);
      amount += price * qty;
      lines.push(`${product.id}:${size}x${qty}`);
    }
    const ship = Math.max(0, Number(env.SHIPPING_FEE) || 0);
    if (amount < 25000) amount += ship;
    const orderId = `VR_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    try {
      const r = await cashfree('/orders', { method: 'POST', body: JSON.stringify({
        order_id: orderId, order_amount: amount, order_currency: 'INR',
        customer_details: { customer_id: `cust_${phone}`, customer_name: name, customer_email: email, customer_phone: phone },
        order_meta: { return_url: `${site}/payment-status?order_id={order_id}` },
        order_tags: { items: lines.join(','), address, pincode },
      }) });
      const data = await r.json();
      if (!r.ok || !data.payment_session_id) { console.error('Cashfree order failed', r.status, data.code, data.message); return res.status(502).json({ error: 'Could not start the payment. Please try again.' }); }
      // Save before the customer can pay, so no payment exists without a record.
      if (saveOrder) await saveOrder({ orderId, amount, items: lines, customer: { name, email, phone, address, pincode } });
      res.status(201).json({ orderId, paymentSessionId: data.payment_session_id, mode, amount });
    } catch (e) { console.error(e.message); res.status(502).json({ error: 'Could not start the payment. Please try again.' }); }
  });

  app.get('/api/orders/:id', statusLimit, async (req, res) => {
    if (!ready) return res.status(503).json({ error: 'Payment not configured.' });
    if (!/^VR_\d+_[a-f0-9]{8}$/.test(req.params.id)) return res.status(400).json({ error: 'Invalid order ID.' });
    try {
      const r = await cashfree(`/orders/${req.params.id}`);
      const data = await r.json();
      if (!r.ok) return res.status(r.status === 404 ? 404 : 502).json({ error: 'Order could not be checked.' });
      res.json({ status: data.order_status, amount: data.order_amount });
    } catch { res.status(502).json({ error: 'Payment gateway is unreachable.' }); }
  });

  app.post('/api/cashfree/webhook', async (req, res) => {
    const ts = req.get('x-webhook-timestamp') || '';
    const given = Buffer.from(req.get('x-webhook-signature') || '');
    const expected = Buffer.from(crypto.createHmac('sha256', env.CASHFREE_SECRET_KEY || '').update(ts + (req.rawBody || '')).digest('base64'));
    if (!env.CASHFREE_SECRET_KEY || given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return res.sendStatus(401);
    const { type, data: { order, payment } = {} } = req.body || {};
    console.log('Cashfree webhook', type, order?.order_id, payment?.payment_status);
    try {
      if (recordPayment && typeof order?.order_id === 'string')
        await recordPayment(order.order_id, { type: clean(type), paymentId: String(payment?.cf_payment_id ?? ''), status: clean(payment?.payment_status), amount: Number(payment?.payment_amount) || 0 });
      res.sendStatus(200);
    } catch (e) { console.error(e.message); res.sendStatus(500); } // non-200: Cashfree retries
  });

  app.post('/api/enquiries', limit, async (req, res) => {
    if (!saveEnquiry) return res.status(503).json({ error: 'Enquiry storage is not configured.' });
    const [name, contact, message] = ['name', 'contact', 'message'].map((k) => clean(req.body?.[k]));
    if (!name || !contact || !message) return res.status(400).json({ error: 'All fields are required.' });
    try { await saveEnquiry({ name: name.slice(0, 100), contact: contact.slice(0, 100), message: message.slice(0, 1000) }); res.status(201).json({ ok: true }); }
    catch { res.status(500).json({ error: 'Could not save the enquiry.' }); }
  });

  // Trim: a stray space or newline pasted into the env causes Cloudinary 401.
  const [cloudName, apiKey, apiSecret] = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'].map((k) => clean(env[k]));
  const cloudReady = !!(cloudName && apiKey && apiSecret);
  app.get('/api/upload/status', (_req, res) => {
    res.json({ configured: cloudReady, cloudName: cloudReady ? cloudName : null });
  });
  app.post('/api/upload/signature', uploadLimit, (req, res) => {
    const given = Buffer.from(req.get('x-admin-key') || '');
    const key = Buffer.from(clean(env.ADMIN_KEY));
    if (!key.length || given.length !== key.length || !crypto.timingSafeEqual(given, key)) return res.status(401).json({ error: 'Upload not allowed. Check ADMIN_KEY on the server.' });
    if (!cloudReady) {
      return res.status(503).json({ error: 'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET on the server.' });
    }
    const folder = 'vasnani-rugs/products';
    const timestamp = Math.round(Date.now() / 1000);
    const params = { folder, timestamp };
    const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&') + apiSecret;
    const signature = crypto.createHash('sha1').update(toSign).digest('hex');
    res.json({ cloudName, apiKey, timestamp, folder, signature });
  });

  return app;
}
