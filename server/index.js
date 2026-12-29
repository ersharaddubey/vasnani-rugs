import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { catalogStore } from './catalog.js';

let saveEnquiry = null;
let saveOrder = null;
let recordPayment = null;
let catalog = null;
if (process.env.MONGO_URL) {
  await mongoose.connect(process.env.MONGO_URL);
  catalog = catalogStore(mongoose);
  const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({ name: String, contact: String, message: String }, { timestamps: true }));
  saveEnquiry = (doc) => Enquiry.create(doc);

  const Order = mongoose.model('Order', new mongoose.Schema({
    orderId: { type: String, required: true, unique: true },
    amount: Number,
    items: [String],
    customer: { name: String, email: String, phone: String, address: String, pincode: String },
    status: { type: String, default: 'CREATED' },
    events: [{ _id: false, type: { type: String }, paymentId: String, status: String, amount: Number }],
  }, { timestamps: true }));
  saveOrder = (doc) => Order.create(doc);
  recordPayment = async (orderId, event) => {
    // $addToSet: a retried webhook is stored once. PAID is set only on SUCCESS and never reverted.
    await Order.updateOne({ orderId }, { $addToSet: { events: event }, ...(event.status === 'SUCCESS' && { $set: { status: 'PAID' } }) });
  };
} else {
  console.warn('MONGO_URL not set: orders and enquiries are NOT saved.');
}
const app = createApp({ saveEnquiry, saveOrder, recordPayment, catalog });
// Same-origin hosting: build with VITE_BASE=/ and this server also serves the site.
const dist = fileURLToPath(new URL('../dist', import.meta.url));
app.use(express.static(dist));
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile('index.html', { root: dist }, (e) => e && res.status(404).end()));
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server on ${port}`));
