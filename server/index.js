import express from 'express';
import mongoose from 'mongoose';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

let saveEnquiry = null;
if (process.env.MONGO_URL) {
  await mongoose.connect(process.env.MONGO_URL);
  const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({ name: String, contact: String, message: String }, { timestamps: true }));
  saveEnquiry = (doc) => Enquiry.create(doc);
}
const app = createApp({ saveEnquiry });
// Same-origin hosting: build with VITE_BASE=/ and this server also serves the site.
const dist = fileURLToPath(new URL('../dist', import.meta.url));
app.use(express.static(dist));
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile('index.html', { root: dist }, (e) => e && res.status(404).end()));
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server on ${port}`));
