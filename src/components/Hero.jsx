import React from 'react';
import { ArrowRight, Leaf, MapPin, MessageCircle, Sparkles, Truck } from 'lucide-react';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BotanicalCornerLeaves, MandalaWatermark } from './BotanicalBackground';

export default function Hero({ settings }) {
  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    buildProductEnquiryMessage(null)
  );

  return (
    <section
      id="home"
      className="ayurvedic-mesh relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:min-h-[90vh] lg:flex lg:items-center"
    >
      {/* Decorative botanical layers */}
      <MandalaWatermark className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] text-turmeric-300 animate-float-slower" />
      <BotanicalCornerLeaves className="pointer-events-none absolute -bottom-8 -left-8 h-64 w-64 text-forest-400 animate-float-slow" />
      <BotanicalCornerLeaves className="pointer-events-none absolute right-6 bottom-10 h-52 w-52 rotate-180 text-turmeric-300 opacity-60" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-turmeric-300/35 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-turmeric-200 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-turmeric-300" />
            <span>Ayurvedic Medicine Distribution · Thrissur</span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.06] tracking-tight text-cream-50 sm:text-6xl lg:text-7xl">
            WEJAY{' '}
            <span className="bg-gradient-to-r from-turmeric-300 via-turmeric-400 to-saffron-400 bg-clip-text text-transparent">
              HERBAL
            </span>
          </h1>

          <p className="mt-4 font-display text-2xl italic font-semibold text-turmeric-200 sm:text-3xl">
            “Ancient Goodness for a Healthier You”
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream-100/85 sm:text-lg lg:mx-0">
            Your trusted Ayurvedic medicine distribution partner based in Chungam, Thrissur —
            supplying authentic traditional and proprietary herbal formulations for everyday
            wellness, pharmacies, and direct customer enquiries.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <a
              href="#products"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-turmeric-400 via-turmeric-500 to-saffron-500 px-7 py-3.5 text-base font-bold text-forest-950 shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:w-auto"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-turmeric-300/45 bg-white/10 px-7 py-3.5 text-base font-semibold text-cream-50 backdrop-blur-md transition-all duration-300 hover:border-turmeric-300 hover:bg-white/20 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 text-turmeric-300" />
              <span>WhatsApp: +91 8586007645</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto lg:mx-0">
            {[
              { icon: Leaf, title: 'Authentic Ayurveda', sub: 'Traditional Preparations' },
              { icon: Truck, title: 'Reliable Supply', sub: 'Medicine Distribution' },
              { icon: MapPin, title: 'Thrissur Office', sub: 'Padikalath Bldg, Chungam' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="glass-dark rounded-2xl p-3.5 text-left transition-transform duration-300 hover:-translate-y-1"
                >
                  <Icon className="h-5 w-5 text-turmeric-300" />
                  <p className="mt-2 text-xs font-bold text-cream-50 sm:text-sm">{item.title}</p>
                  <p className="mt-0.5 text-[11px] text-cream-200/75">{item.sub}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Official Logo Showcase */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-turmeric-500/35 via-saffron-500/20 to-forest-400/30 blur-2xl" />
            <div className="glass-dark relative overflow-hidden rounded-[2rem] p-6 sm:p-8 shadow-glow">
              <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-inner ring-2 ring-turmeric-300/40">
                <img
                  src="/logo.jpg"
                  alt="Wejay Herbal — Pure Nature. Pure Life."
                  className="mx-auto h-auto w-full max-w-[300px] object-contain"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-turmeric-300/20 bg-forest-950/60 px-4 py-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-turmeric-300">
                    Distribution Hub
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-cream-100">
                    Padikalath Building, Chungam, Thrissur
                  </p>
                </div>
                <a
                  href="#products"
                  className="shrink-0 rounded-full bg-turmeric-400/20 px-3.5 py-1.5 text-xs font-bold text-turmeric-200 ring-1 ring-turmeric-300/40 transition hover:bg-turmeric-400/30"
                >
                  View Catalog
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Soft wave transition into Cream About Section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 70" className="h-10 w-full fill-cream-50 sm:h-14" preserveAspectRatio="none">
          <path d="M0,36 C320,82 720,0 1440,48 L1440,70 L0,70 Z" />
        </svg>
      </div>
    </section>
  );
}
