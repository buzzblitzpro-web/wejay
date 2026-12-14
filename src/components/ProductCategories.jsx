import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Droplets,
  HeartPulse,
  Scale,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/categories';

const CATEGORY_ICONS = {
  "Men's Wellness": Sparkles,
  'Blood Sugar Care': Droplets,
  'Blood Pressure Wellness': HeartPulse,
  'Weight Management': Scale,
  'General Health & Wellness': ShieldPlus,
};

export default function ProductCategories({ activeCategory, onSelectCategory, products }) {
  const counts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const handleCategoryClick = (categoryName) => {
    onSelectCategory(categoryName);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-turmeric-50/60 to-cream-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-turmeric-400/40 bg-turmeric-100/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-bark-800">
              <Activity className="h-3.5 w-3.5 text-saffron-600" />
              <span>Product Categories</span>
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-forest-950 sm:text-5xl">
              Focused Ayurvedic Care for{' '}
              <span className="text-saffron-600">Every Stage of Balance</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-bark-700 sm:text-base">
            Select a wellness category below to filter our product gallery and enquire directly
            with our team on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {PRODUCT_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.name] || Sparkles;
            const count = counts[category.name] || 0;
            const isActive = activeCategory === category.name;

            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => handleCategoryClick(category.name)}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 hover:-translate-y-1.5 ${
                  isActive
                    ? 'bg-forest-900 text-cream-50 shadow-glow ring-2 ring-turmeric-400'
                    : 'glass-card text-forest-950 shadow-glass hover:shadow-glow'
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${category.accent}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 ${category.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isActive ? 'text-turmeric-300' : 'text-forest-700/50'
                      }`}
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold leading-snug">
                    {category.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-semibold uppercase tracking-wider ${
                      isActive ? 'text-turmeric-300' : 'text-saffron-600'
                    }`}
                  >
                    {category.subtitle}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? 'text-cream-100/85' : 'text-bark-700'
                    }`}
                  >
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-3 text-xs font-semibold">
                  <span className={isActive ? 'text-turmeric-200' : 'text-forest-800'}>
                    {count === 1 ? '1 Product' : `${count} Products`}
                  </span>
                  <span className={isActive ? 'text-cream-50' : 'text-forest-700'}>
                    View Category →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
