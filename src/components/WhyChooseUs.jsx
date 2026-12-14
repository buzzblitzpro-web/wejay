import React from 'react';
import {
  Building2,
  Flower2,
  HeartHandshake,
  Leaf,
  MessageCircleHeart,
  Sprout,
} from 'lucide-react';
import { MandalaWatermark } from './BotanicalBackground';

const REASONS = [
  {
    icon: Sprout,
    title: 'Traditional Ayurvedic Formulations',
    description:
      'Distributing authentic preparations rooted in classical texts such as Sahasrayogam and time-tested herbal blends.',
    tone: 'from-forest-600 to-forest-800 text-turmeric-200',
  },
  {
    icon: Leaf,
    title: 'Pure Botanical Focus',
    description:
      'Featuring herbal roots, lehyams, capsules, and powders crafted with natural plant ingredients for daily balance.',
    tone: 'from-turmeric-500 to-saffron-600 text-white',
  },
  {
    icon: Building2,
    title: 'Thrissur Distribution Hub',
    description:
      'Directly managed from our office at Padikalath Building, Chungam, Thrissur for reliable regional supply.',
    tone: 'from-saffron-500 to-bark-700 text-turmeric-100',
  },
  {
    icon: Flower2,
    title: 'Focused Wellness Categories',
    description:
      'Organized across Men’s Wellness, Blood Sugar Care, Blood Pressure Wellness, Weight Management, and General Health.',
    tone: 'from-forest-700 to-turmeric-600 text-white',
  },
  {
    icon: HeartHandshake,
    title: 'Retail & Wholesale Support',
    description:
      'Dedicated service for individual customers, Ayurvedic clinics, and retail stockists looking for dependable supply.',
    tone: 'from-bark-700 to-forest-800 text-turmeric-200',
  },
  {
    icon: MessageCircleHeart,
    title: 'Instant WhatsApp Enquiry',
    description:
      'Connect directly on +91 8586007645 for product availability, pricing, and quick order coordination.',
    tone: 'from-turmeric-600 to-forest-800 text-cream-50',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="ayurvedic-mesh relative overflow-hidden py-20 sm:py-24">
      <MandalaWatermark className="pointer-events-none absolute -left-28 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-turmeric-300" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-turmeric-300/35 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-turmeric-200">
            <Sprout className="h-3.5 w-3.5 text-turmeric-300" />
            <span>Why Choose WEJAY HERBAL</span>
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-cream-50 sm:text-5xl">
            Dependable Ayurvedic{' '}
            <span className="text-turmeric-300">Distribution &amp; Care</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream-100/80 sm:text-lg">
            We combine authentic Ayurvedic products with simple, responsive communication from our
            Thrissur distribution center.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="glass-dark group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-turmeric-300/50"
              >
                <div
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br p-3 shadow-md transition-transform duration-300 group-hover:scale-110 ${reason.tone}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-cream-50">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream-100/80">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
