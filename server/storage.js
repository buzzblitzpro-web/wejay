import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const UPLOADS_DIR = path.join(__dirname, 'uploads');
export const DATA_DIR = path.join(__dirname, 'data');
export const DB_PATH = path.join(DATA_DIR, 'db.json');

export const PRODUCT_CATEGORIES = [
  "Men's Wellness",
  'Blood Sugar Care',
  'Blood Pressure Wellness',
  'Weight Management',
  'General Health & Wellness',
];

const DEFAULT_DB = {
  settings: {
    whatsappNumber: '918586007645',
    phoneNumber: '+91 8586007645',
    email: '',
    address: 'Padikalath Building, Chungam, Thrissur, Kerala',
    businessHours: 'Mon – Sat · 9:00 AM – 6:30 PM',
  },
  products: [
    {
      id: 'prod-ikshuradi-lehyam-200g',
      name: 'Ikshuradi Lehyam (200g)',
      category: "Men's Wellness",
      description:
        'Traditional Ayurvedic preparation (Ref: Sahasrayogam, 200g) crafted to support natural energy, digestion, and everyday vitality.',
      imageUrl: '/uploads/ikshuradi-lehyam-pack.jpg',
      gallery: [
        { url: '/uploads/ikshuradi-lehyam-pack.jpg', label: 'Product Pack' },
        { url: '/uploads/ikshuradi-lehyam-natural.jpg', label: 'Brochure' },
      ],
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-30T06:26:00.000Z',
    },
    {
      id: 'prod-d10-dia-care-powder',
      name: 'D 10 Dia Care Powder (200g)',
      category: 'Blood Sugar Care',
      description:
        'Ayurvedic herbal powder preparation (200g) formulated without added preservatives to support healthy blood sugar routines and daily living.',
      imageUrl: '/uploads/d10-dia-care-powder-pack.jpg',
      gallery: [
        { url: '/uploads/d10-dia-care-powder-pack.jpg', label: 'Product Pack' },
        { url: '/uploads/d10-dia-care-powder.jpg', label: 'Brochure' },
      ],
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-30T06:26:00.000Z',
    },
    {
      id: 'prod-ajamamsarasayanam-500g',
      name: 'Ajamamsarasayanam (500g)',
      category: 'General Health & Wellness',
      description:
        'Traditional Ayurvedic preparation (500g) valued for supporting strength, vitality, and overall everyday wellness.',
      imageUrl: '/uploads/ajamamsarasayanam-500g-pack.jpg',
      gallery: [
        { url: '/uploads/ajamamsarasayanam-500g-pack.jpg', label: 'Product Pack' },
        { url: '/uploads/ajamamsarasayanam-500g.jpg', label: 'Brochure' },
      ],
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-30T06:26:00.000Z',
    },
    {
      id: 'prod-dia-yoga-range',
      name: 'Dia Yoga Capsules & Powder',
      category: 'Blood Sugar Care',
      description:
        'Herbal capsules and powder range prepared with traditional Ayurvedic botanicals for blood sugar wellness support.',
      imageUrl: '/uploads/dia-yoga-capsules-powder.jpg',
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-14T14:55:00.000Z',
    },
    {
      id: 'prod-ikshuradi-vitality',
      name: 'Ikshuradi Lehyam — Vitality Edition',
      category: "Men's Wellness",
      description:
        'Sahasrayogam-referenced Ayurvedic lehyam formulation traditionally chosen to support stamina, strength, and daily vigor.',
      imageUrl: '/uploads/ikshuradi-lehyam-vitality-pack.jpg',
      gallery: [
        { url: '/uploads/ikshuradi-lehyam-vitality-pack.jpg', label: 'Product Pack' },
        { url: '/uploads/ikshuradi-lehyam-vitality.jpg', label: 'Brochure' },
      ],
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-30T06:26:00.000Z',
    },
    {
      id: 'prod-dia-yoga-combo',
      name: 'Dia Yoga Capsules (60N) & Powder (200g)',
      category: 'Blood Sugar Care',
      description:
        'Dual herbal presentation featuring Dia Yoga 60 Capsules and 200g Powder for daily metabolic and blood sugar care routines.',
      imageUrl: '/uploads/dia-yoga-combo-pack.jpg',
      createdAt: '2026-12-14T14:55:00.000Z',
      updatedAt: '2026-12-14T14:55:00.000Z',
    },
  ],
  enquiries: [],
};

export function ensureDirectories() {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf8');
  }
}

export function readDb() {
  ensureDirectories();
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      settings: { ...DEFAULT_DB.settings, ...(parsed.settings || {}) },
      products: Array.isArray(parsed.products) ? parsed.products : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return structuredClone(DEFAULT_DB);
  }
}

export function writeDb(data) {
  ensureDirectories();
  const tempPath = `${DB_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tempPath, DB_PATH);
}

export function deleteUploadIfLocal(imageUrl) {
  if (!imageUrl || !imageUrl.startsWith('/uploads/')) return;
  const filename = path.basename(imageUrl);
  const fullPath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(fullPath)) {
    try {
      fs.unlinkSync(fullPath);
    } catch {
      // Ignore cleanup error if file is already removed
    }
  }
}
