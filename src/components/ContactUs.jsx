import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CATEGORY_NAMES } from '../data/categories';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactUs({ settings }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    category: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const whatsappHref = buildWhatsAppUrl(
    settings?.whatsappNumber,
    buildProductEnquiryMessage(null)
  );
  const displayPhone = settings?.phoneNumber || '+91 8586007645';
  const displayWhatsApp = settings?.whatsappNumber
    ? `+${settings.whatsappNumber.replace(/^\+/, '')}`
    : '+91 8586007645';
  const displayAddress =
    settings?.address || 'Padikalath Building, Chungam, Thrissur, Kerala';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send your enquiry.');
      }
      setStatus({
        type: 'success',
        text: 'Thank you! Your enquiry has been saved. Our Thrissur distribution team will respond shortly.',
      });
      setForm({ name: '', phone: '', email: '', category: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to submit enquiry right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="cream-botanical-bg relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-forest-700/15 bg-forest-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-forest-800">
            <MessageCircle className="h-3.5 w-3.5 text-forest-600" />
            <span>Contact WEJAY HERBAL</span>
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-forest-950 sm:text-5xl">
            Visit or Message Our{' '}
            <span className="text-saffron-600">Thrissur Office</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-bark-700 sm:text-lg">
            For Ayurvedic medicine orders, dealership enquiries, or product details, connect
            directly on WhatsApp or visit us at Padikalath Building, Chungam, Thrissur.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact details panel */}
          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 p-7 text-cream-50 shadow-glow sm:p-8">
              <div className="flex items-center gap-3.5">
                <img
                  src="/logo.jpg"
                  alt="WEJAY HERBAL"
                  className="h-14 w-14 rounded-2xl bg-white object-cover p-1 ring-2 ring-turmeric-300/60"
                />
                <div>
                  <h3 className="font-display text-2xl font-bold text-cream-50">WEJAY HERBAL</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-turmeric-300">
                    Ayurvedic Medicine Distribution
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#4ade80]" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-turmeric-200">
                      WhatsApp Deep Link
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-cream-50">
                      {displayWhatsApp}
                    </p>
                    <p className="mt-0.5 text-xs text-turmeric-200/80">
                      Tap to start a WhatsApp chat immediately →
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${displayPhone.replace(/\s+/g, '')}`}
                  className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-300" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-turmeric-200">
                      Phone Number
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-cream-50">{displayPhone}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-300" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-turmeric-200">
                      Office Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-cream-50">
                      {displayAddress}
                    </p>
                  </div>
                </div>

                {settings?.email && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-300" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-turmeric-200">
                        Email Address
                      </p>
                      <p className="mt-0.5 break-all text-sm font-medium text-cream-50">
                        {settings.email}
                      </p>
                    </div>
                  </a>
                )}

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-turmeric-300" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-turmeric-200">
                      Office Hours
                    </p>
                    <p className="mt-0.5 text-sm text-cream-50">
                      {settings?.businessHours || 'Mon – Sat · 9:00 AM – 6:30 PM'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-turmeric-400 via-turmeric-500 to-saffron-500 px-5 py-3.5 text-sm font-bold text-forest-950 shadow-gold transition hover:brightness-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp (+91 8586007645)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-card rounded-3xl p-7 shadow-glass sm:p-9"
            >
              <h3 className="font-display text-3xl font-bold text-forest-950">
                Send a Product or Distribution Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-bark-700">
                Leave your enquiry below or reach us directly on WhatsApp at{' '}
                <strong>+91 8586007645</strong>.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-2xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Your contact number"
                    className="mt-2 w-full rounded-2xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
                  />
                </div>

                <div>
                  <label htmlFor="contact-category" className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                    Wellness Category
                  </label>
                  <select
                    id="contact-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-2 w-full rounded-2xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
                  >
                    <option value="">General / Distribution Enquiry</option>
                    {CATEGORY_NAMES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                  Your Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share the product name or distribution requirement you would like to enquire about..."
                  className="mt-2 w-full rounded-2xl border border-forest-900/15 bg-white px-4 py-3 text-sm text-forest-950 outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
                />
              </div>

              {status.text && (
                <div
                  className={`mt-5 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium ${
                    status.type === 'success'
                      ? 'border border-forest-500/30 bg-forest-50 text-forest-900'
                      : 'border border-red-300 bg-red-50 text-red-800'
                  }`}
                >
                  {status.type === 'success' && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-forest-800 via-forest-700 to-forest-900 px-6 py-3.5 text-sm font-bold text-turmeric-200 shadow-md transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-forest-900/15 bg-turmeric-100/80 px-6 py-3.5 text-sm font-bold text-forest-950 transition hover:bg-turmeric-200"
                >
                  <MessageCircle className="h-4 w-4 text-forest-700" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
