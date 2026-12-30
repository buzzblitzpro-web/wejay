import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import multer from 'multer';
import {
  PRODUCT_CATEGORIES,
  UPLOADS_DIR,
  deleteUploadIfLocal,
  ensureDirectories,
  readDb,
  writeDb,
} from './storage.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT) || 5000;
const ADMIN_PIN = process.env.ADMIN_PIN || 'wejay2026';

ensureDirectories();

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/avif',
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const safeBase = path
      .basename(file.originalname || 'product', ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40);
    const id = crypto.randomBytes(4).toString('hex');
    cb(null, `${safeBase || 'product'}-${Date.now()}-${id}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      cb(new Error('Only JPG, PNG, WEBP, or AVIF product photographs are allowed.'));
      return;
    }
    cb(null, true);
  },
});

function requireAdmin(req, res, next) {
  const providedPin = req.header('x-admin-pin') || '';
  if (providedPin !== ADMIN_PIN) {
    return res.status(401).json({ error: 'Invalid or missing Admin PIN.' });
  }
  return next();
}

function sanitizeText(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'wejay-herbal-api',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/categories', (_req, res) => {
  res.json({ categories: PRODUCT_CATEGORIES });
});

app.post('/api/admin/verify', (req, res) => {
  const pin = sanitizeText(req.body?.pin, 64);
  if (pin !== ADMIN_PIN) {
    return res.status(401).json({ ok: false, error: 'Incorrect Admin PIN.' });
  }
  return res.json({ ok: true });
});

app.get('/api/settings', (_req, res) => {
  const db = readDb();
  res.json({ settings: db.settings });
});

app.put('/api/settings', requireAdmin, (req, res) => {
  const db = readDb();
  const body = req.body || {};
  const nextSettings = {
    whatsappNumber: sanitizeText(body.whatsappNumber ?? db.settings.whatsappNumber, 30).replace(
      /[^\d+]/g,
      ''
    ),
    phoneNumber: sanitizeText(body.phoneNumber ?? db.settings.phoneNumber, 40),
    email: sanitizeText(body.email ?? db.settings.email, 120),
    address: sanitizeText(body.address ?? db.settings.address, 240),
    businessHours: sanitizeText(body.businessHours ?? db.settings.businessHours, 120),
  };
  db.settings = nextSettings;
  writeDb(db);
  res.json({ settings: db.settings });
});

app.get('/api/products', (req, res) => {
  const db = readDb();
  const categoryFilter = sanitizeText(req.query.category, 80);
  const queryFilter = sanitizeText(req.query.q, 80).toLowerCase();

  let items = db.products;
  if (categoryFilter && categoryFilter !== 'All') {
    items = items.filter((p) => p.category === categoryFilter);
  }
  if (queryFilter) {
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(queryFilter) ||
        p.description.toLowerCase().includes(queryFilter) ||
        p.category.toLowerCase().includes(queryFilter)
    );
  }

  res.json({ products: items });
});

app.post('/api/products', requireAdmin, upload.single('image'), (req, res) => {
  const name = sanitizeText(req.body?.name, 100);
  const category = sanitizeText(req.body?.category, 80);
  const description = sanitizeText(req.body?.description, 350);

  if (!name) {
    if (req.file) deleteUploadIfLocal(`/uploads/${req.file.filename}`);
    return res.status(400).json({ error: 'Product name is required.' });
  }
  if (!PRODUCT_CATEGORIES.includes(category)) {
    if (req.file) deleteUploadIfLocal(`/uploads/${req.file.filename}`);
    return res.status(400).json({ error: 'Please select a valid product category.' });
  }
  if (!req.file) {
    return res
      .status(400)
      .json({ error: 'Please upload an original product photograph (JPG, PNG, WEBP, or AVIF).' });
  }

  const db = readDb();
  const now = new Date().toISOString();
  const product = {
    id: crypto.randomUUID(),
    name,
    category,
    description,
    imageUrl: `/uploads/${req.file.filename}`,
    createdAt: now,
    updatedAt: now,
  };

  db.products.unshift(product);
  writeDb(db);
  return res.status(201).json({ product });
});

app.put('/api/products/:id', requireAdmin, upload.single('image'), (req, res) => {
  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    if (req.file) deleteUploadIfLocal(`/uploads/${req.file.filename}`);
    return res.status(404).json({ error: 'Product not found.' });
  }

  const existing = db.products[idx];
  const name = sanitizeText(req.body?.name ?? existing.name, 100);
  const category = sanitizeText(req.body?.category ?? existing.category, 80);
  const description = sanitizeText(req.body?.description ?? existing.description, 350);

  if (!name || !PRODUCT_CATEGORIES.includes(category)) {
    if (req.file) deleteUploadIfLocal(`/uploads/${req.file.filename}`);
    return res.status(400).json({ error: 'Valid product name and category are required.' });
  }

  let imageUrl = existing.imageUrl;
  let gallery = Array.isArray(existing.gallery) ? existing.gallery : undefined;
  if (req.file) {
    deleteUploadIfLocal(existing.imageUrl);
    imageUrl = `/uploads/${req.file.filename}`;
    if (gallery && gallery.length > 0) {
      gallery = [
        { ...gallery[0], url: imageUrl },
        ...gallery.slice(1).filter((item) => item?.url && item.url !== existing.imageUrl),
      ];
    }
  }

  const updated = {
    ...existing,
    name,
    category,
    description,
    imageUrl,
    ...(gallery ? { gallery } : {}),
    updatedAt: new Date().toISOString(),
  };

  db.products[idx] = updated;
  writeDb(db);
  return res.json({ product: updated });
});

app.delete('/api/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Product not found.' });
  }

  const [removed] = db.products.splice(idx, 1);
  const urlsToRemove = new Set([removed.imageUrl]);
  if (Array.isArray(removed.gallery)) {
    for (const item of removed.gallery) {
      if (item?.url) urlsToRemove.add(item.url);
    }
  }
  for (const url of urlsToRemove) {
    deleteUploadIfLocal(url);
  }
  writeDb(db);
  return res.json({ ok: true, id: removed.id });
});

app.post('/api/enquiries', (req, res) => {
  const name = sanitizeText(req.body?.name, 100);
  const phone = sanitizeText(req.body?.phone, 40);
  const email = sanitizeText(req.body?.email, 120);
  const category = sanitizeText(req.body?.category, 80);
  const productName = sanitizeText(req.body?.productName, 100);
  const message = sanitizeText(req.body?.message, 1000);

  if (!name || (!phone && !email) || !message) {
    return res.status(400).json({
      error: 'Please enter your name, a phone number or email, and your enquiry message.',
    });
  }

  const db = readDb();
  const enquiry = {
    id: crypto.randomUUID(),
    name,
    phone,
    email,
    category,
    productName,
    message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  db.enquiries.unshift(enquiry);
  writeDb(db);
  return res.status(201).json({ ok: true, enquiry });
});

app.get('/api/enquiries', requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({ enquiries: db.enquiries });
});

app.delete('/api/enquiries/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const idx = db.enquiries.findIndex((e) => e.id === req.params.id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Enquiry not found.' });
  }
  db.enquiries.splice(idx, 1);
  writeDb(db);
  return res.json({ ok: true });
});

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError || err?.message) {
    return res.status(400).json({ error: err.message || 'Upload failed.' });
  }
  return res.status(500).json({ error: 'Internal server error.' });
});

if (fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
      return next();
    }
    return res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`WEJAY HERBAL API server listening on http://localhost:${PORT}`);
});
