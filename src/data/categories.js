export const PRODUCT_CATEGORIES = [
  {
    name: "Men's Wellness",
    slug: 'mens-wellness',
    subtitle: 'Vitality, strength & daily vigor',
    description:
      'Traditional herbal formulations crafted to support stamina, energy, and everyday masculine balance.',
    accent: 'from-forest-800 via-forest-700 to-turmeric-600',
    badgeBg: 'bg-forest-100 text-forest-900 border-forest-200',
    iconBg: 'bg-gradient-to-br from-forest-700 to-forest-900 text-turmeric-300',
  },
  {
    name: 'Blood Sugar Care',
    slug: 'blood-sugar-care',
    subtitle: 'Botanical metabolic harmony',
    description:
      'Time-honored plant blends designed to complement mindful nutrition and healthy metabolic routines.',
    accent: 'from-turmeric-600 via-saffron-500 to-forest-700',
    badgeBg: 'bg-turmeric-100 text-bark-800 border-turmeric-300',
    iconBg: 'bg-gradient-to-br from-turmeric-500 to-saffron-600 text-white',
  },
  {
    name: 'Blood Pressure Wellness',
    slug: 'blood-pressure-wellness',
    subtitle: 'Calm circulation & heart balance',
    description:
      'Soothing Ayurvedic herbs traditionally valued for supporting calm lifestyle balance and circulatory wellness.',
    accent: 'from-saffron-600 via-turmeric-500 to-forest-800',
    badgeBg: 'bg-saffron-100 text-saffron-600 border-saffron-400/40',
    iconBg: 'bg-gradient-to-br from-saffron-500 to-saffron-600 text-white',
  },
  {
    name: 'Weight Management',
    slug: 'weight-management',
    subtitle: 'Lightness & digestive rhythm',
    description:
      'Natural herbal combinations formulated to encourage balanced digestion and active daily wellness.',
    accent: 'from-forest-600 via-forest-500 to-turmeric-500',
    badgeBg: 'bg-emerald-50 text-forest-800 border-emerald-200',
    iconBg: 'bg-gradient-to-br from-forest-500 to-forest-700 text-white',
  },
  {
    name: 'General Health & Wellness',
    slug: 'general-health-wellness',
    subtitle: 'Everyday immunity & nourishment',
    description:
      'Wholesome Ayurvedic essentials for daily rejuvenation, digestive comfort, and holistic vitality.',
    accent: 'from-turmeric-500 via-forest-600 to-forest-900',
    badgeBg: 'bg-amber-50 text-bark-800 border-amber-200',
    iconBg: 'bg-gradient-to-br from-bark-700 to-turmeric-600 text-turmeric-100',
  },
];

export const CATEGORY_NAMES = PRODUCT_CATEGORIES.map((c) => c.name);
