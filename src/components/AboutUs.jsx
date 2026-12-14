import React from 'react';
import { Award, Building2, Compass, HeartHandshake } from 'lucide-react';

const ABOUT_PILLARS = [
  {
    icon: Building2,
    title: 'Company Profile',
    accent: 'from-forest-700 to-forest-900 text-turmeric-200',
    body: 'WEJAY HERBAL is an Ayurvedic medicine distribution company operating from Padikalath Building, Chungam, Thrissur, supplying genuine Ayurvedic and herbal wellness preparations with dependability and care.',
  },
  {
    icon: Compass,
    title: 'Our Vision',
    accent: 'from-turmeric-500 to-saffron-600 text-white',
    body: 'To make authentic, traditional Ayurvedic formulations easily accessible to families, wellness seekers, and regional partners across Kerala and beyond.',
  },
  {
    icon: HeartHandshake,
    title: 'Our Mission',
    accent: 'from-saffron-500 to-forest-800 text-turmeric-100',
    body: 'To distribute trusted herbal preparations across key daily wellness categories while offering prompt, transparent product support via direct WhatsApp enquiry.',
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="cream-botanical-bg relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-700/15 bg-forest-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-forest-800">
            <Award className="h-3.5 w-3.5 text-turmeric-600" />
            <span>About WEJAY HERBAL</span>
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-forest-950 sm:text-5xl">
            Trusted Ayurvedic{' '}
            <span className="text-forest-700">Medicine Distribution</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-bark-700 sm:text-lg">
            Guided by our motto —{' '}
            <strong className="font-semibold text-forest-900">Pure Nature. Pure Life.</strong> —
            WEJAY HERBAL focuses on honest distribution, genuine products, and responsive service
            from our Thrissur office.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ABOUT_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="glass-card group relative overflow-hidden rounded-3xl p-7 shadow-glass transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-bl from-turmeric-200/45 to-transparent transition-transform duration-300 group-hover:scale-110" />
                <div
                  className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br p-3 shadow-md ${item.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-forest-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bark-700 sm:text-base">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Commitment to Quality Banner */}
        <div className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-forest-900 p-7 text-cream-50 shadow-glow sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-turmeric-300">
                Commitment to Quality &amp; Distribution
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold text-cream-50 sm:text-4xl">
                Authentic Products, Direct From Our Thrissur Office
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream-100/85 sm:text-base">
                Whether you are enquiring for personal family wellness or bulk Ayurvedic
                distribution orders, our team at Padikalath Building, Chungam, Thrissur ensures
                clear product information and direct WhatsApp assistance.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-2.5 lg:justify-end">
              {[
                'Genuine Ayurvedic Formulations',
                'Thrissur Distribution Office',
                'Direct WhatsApp Ordering',
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-turmeric-300/35 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-turmeric-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
