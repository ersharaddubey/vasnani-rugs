/**
 * Vercel serverless entry for the Express API (Cashfree + Cloudinary + orders).
 * Deploy from repo root. Routes under /api/* hit this function.
 */
import mongoose from 'mongoose';
import { catalogStore } from '../server/catalog.js';
import { createApp } from '../server/app.js';

const g = globalThis;

async function mongoHandlers() {
  const url = process.env.MONGO_URL;
  if (!url) {
    console.warn('MONGO_URL not set: orders and enquiries are NOT saved.');
    return { saveEnquiry: null, saveOrder: null, recordPayment: null };
  }

  if (!g.__vasnani_mongoose) {
    g.__vasnani_mongoose = mongoose.connect(url).then((m) => m);
  }
  await g.__vasnani_mongoose;

  if (!g.__vasnani_handlers) {
    const Enquiry =
      mongoose.models.Enquiry ||
      mongoose.model(
        'Enquiry',
        new mongoose.Schema(
          { name: String, contact: String, message: String },
          { timestamps: true }
        )
      );

    const Order =
      mongoose.models.Order ||
      mongoose.model(
        'Order',
        new mongoose.Schema(
          {
            orderId: { type: String, required: true, unique: true },
            amount: Number,
            items: [String],
            customer: {
              name: String,
              email: String,
              phone: String,
              address: String,
              pincode: String,
            },
            status: { type: String, default: 'CREATED' },
            events: [
              {
                _id: false,
                type: { type: String },
                paymentId: String,
                status: String,
                amount: Number,
              },
            ],
          },
          { timestamps: true }
        )
      );

    g.__vasnani_handlers = {
      catalog: catalogStore(mongoose),
      saveEnquiry: (doc) => Enquiry.create(doc),
      saveOrder: (doc) => Order.create(doc),
      recordPayment: async (orderId, event) => {
        await Order.updateOne(
          { orderId },
          {
            $addToSet: { events: event },
            ...(event.status === 'SUCCESS' && { $set: { status: 'PAID' } }),
          }
        );
      },
    };
  }

  return g.__vasnani_handlers;
}

const handlers = await mongoHandlers();
const app = createApp({
  env: process.env,
  ...handlers,
});

export default app;
