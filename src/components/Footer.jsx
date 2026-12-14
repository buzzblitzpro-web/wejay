import React from 'react';
import { MapPin, MessageCircle, Phone, Settings2 } from 'lucide-react';
import { CATEGORY_NAMES } from '../data/categories';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer({ settings, onSelectCategory, onOpenAdmin }) {
  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    buildProductEnquiryMessage(null)
  );
  const displayPhone = settings?.phoneNumber || '+91 8586007645';
  const displayAddress =
    settings?.address || 'Padikalath Building, Chungam, Thrissur, Kerala';

  const handleCategoryJump = (category) => {
    onSelectCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.jpg"
                alt="WEJAY HERBAL Logo"
                className="h-14 w-14 rounded-2xl bg-white object-cover p-1 ring-2 ring-turmeric-400/60"
              />
              <div>
                <h3 className="font-display text-2xl font-bold text-cream-50">WEJAY HERBAL</h3>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turmeric-300">
                  Ancient Goodness for a Healthier You
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream-200/80">
              Ayurvedic medicine distribution company dedicated to authentic herbal preparations.
              Pure Nature. Pure Life.
            </p>
            <div className="mt-4 space-y-1.5 text-xs text-cream-200/80">
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-turmeric-300" />
                <span>{displayAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-turmeric-300" />
                <span>{displayPhone}</span>
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-turmeric-400 to-saffron-500 px-4 py-2 text-xs font-bold text-forest-950 shadow hover:brightness-105"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-cream-100 hover:bg-white/10"
              >
                <Settings2 className="h-3.5 w-3.5 text-turmeric-300" />
                <span>Owner Studio</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-turmeric-300">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/80">
              <li>
                <a href="#home" className="hover:text-turmeric-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-turmeric-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-turmeric-300">
                  Product Categories
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-turmeric-300">
                  Our Products
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-turmeric-300">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-turmeric-300">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-turmeric-300">
              Wellness Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/80">
              {CATEGORY_NAMES.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(cat)}
                    className="text-left hover:text-turmeric-300"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-10 rounded-2xl border border-turmeric-300/20 bg-white/5 p-4 text-xs leading-relaxed text-cream-200/75">
          <strong className="text-turmeric-200">Medical Disclaimer:</strong> Information on this
          website is provided for general wellness awareness only and is not a substitute for
          professional medical advice, diagnosis, or treatment. Results may vary from person to
          person. Always seek the guidance of your physician or qualified Ayurvedic practitioner
          regarding any medical condition or before beginning any herbal regimen.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-cream-200/60 sm:flex-row">
          <p>© {new Date().getFullYear()} WEJAY HERBAL · Chungam, Thrissur. All rights reserved.</p>
          <p>Pure Nature. Pure Life.</p>
        </div>
      </div>
    </footer>
  );
}
