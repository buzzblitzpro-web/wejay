import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Settings2, X } from 'lucide-react';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'Our Products', href: '#products' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenAdmin, settings, productCount }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    buildProductEnquiryMessage(null)
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/92 backdrop-blur-lg shadow-glass border-b border-turmeric-300/30 py-2.5'
          : 'bg-forest-950/35 backdrop-blur-md border-b border-white/10 py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-3">
          <div className="h-11 w-11 overflow-hidden rounded-full bg-white p-0.5 shadow-md ring-2 ring-turmeric-400/70 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/logo.jpg"
              alt="WEJAY HERBAL Logo"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <div>
            <span
              className={`block font-display text-xl font-bold tracking-wide sm:text-2xl ${
                scrolled ? 'text-forest-900' : 'text-cream-50'
              }`}
            >
              WEJAY HERBAL
            </span>
            <span
              className={`block text-[10px] font-semibold uppercase tracking-[0.22em] ${
                scrolled ? 'text-turmeric-600' : 'text-turmeric-300'
              }`}
            >
              Pure Nature · Pure Life
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                scrolled
                  ? 'text-forest-900/85 hover:bg-forest-100 hover:text-forest-900'
                  : 'text-cream-50/90 hover:bg-white/15 hover:text-turmeric-200'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
              scrolled
                ? 'border border-forest-900/15 bg-white text-forest-900 hover:border-turmeric-500 hover:bg-turmeric-50'
                : 'border border-white/25 bg-white/10 text-cream-50 hover:bg-white/20'
            }`}
            title="Manage products & WhatsApp settings"
          >
            <Settings2 className="h-3.5 w-3.5 text-turmeric-500" />
            <span>Manage ({productCount})</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-turmeric-500 via-turmeric-400 to-saffron-500 px-4 py-2 text-sm font-bold text-forest-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`inline-flex items-center justify-center rounded-xl p-2 lg:hidden ${
            scrolled
              ? 'text-forest-900 hover:bg-forest-100'
              : 'text-cream-50 hover:bg-white/15'
          }`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-turmeric-300/25 bg-cream-50/98 px-4 pb-5 pt-3 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-forest-900 hover:bg-forest-100"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-forest-900/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdmin();
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest-900/15 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900"
            >
              <Settings2 className="h-4 w-4 text-turmeric-600" />
              <span>Owner Studio · Manage Products ({productCount})</span>
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-forest-700 to-forest-900 px-4 py-2.5 text-sm font-bold text-turmeric-200 shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
