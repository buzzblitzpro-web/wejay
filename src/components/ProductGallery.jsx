import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Eye,
  ImagePlus,
  Leaf,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORY_NAMES, PRODUCT_CATEGORIES } from '../data/categories';
import { buildProductEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

function getProductImages(product) {
  if (!product) return [];
  const raw = Array.isArray(product.gallery) && product.gallery.length > 0
    ? product.gallery
    : product.imageUrl
      ? [{ url: product.imageUrl, label: 'Product' }]
      : [];

  const seen = new Set();
  return raw.filter((item) => {
    if (!item?.url || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}

function getShortLabel(label, index) {
  if (!label) return index === 0 ? 'Pack' : 'Poster';
  if (/pack/i.test(label)) return 'Pack';
  if (/brochure|poster/i.test(label)) return 'Brochure';
  return label;
}

export default function ProductGallery({
  products,
  loading,
  activeCategory,
  onSelectCategory,
  settings,
  onOpenAdmin,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [previewProduct, setPreviewProduct] = useState(null);
  const [cardImageIndex, setCardImageIndex] = useState({});
  const [modalImageIndex, setModalImageIndex] = useState(0);

  useEffect(() => {
    setModalImageIndex(0);
  }, [previewProduct?.id]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCat = activeCategory === 'All' || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        (product.description || '').toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, activeCategory, searchQuery]);

  const getBadgeClass = (categoryName) => {
    const match = PRODUCT_CATEGORIES.find((c) => c.name === categoryName);
    return match ? match.badgeBg : 'bg-forest-100 text-forest-900 border-forest-200';
  };

  const openPreview = (product, initialIndex = 0) => {
    setPreviewProduct(product);
    setModalImageIndex(initialIndex);
  };

  const previewImages = previewProduct ? getProductImages(previewProduct) : [];
  const activePreviewImage = previewImages[modalImageIndex] || previewImages[0] || null;
  const contactPhone = settings?.phoneNumber || '+91 8586007645';

  return (
    <section id="products" className="cream-botanical-bg relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-forest-700/15 bg-forest-50 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-forest-800">
              <Leaf className="h-3.5 w-3.5 text-forest-600" />
              <span>Our Products</span>
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold text-forest-950 sm:text-5xl">
              Featured Ayurvedic{' '}
              <span className="text-forest-700">Preparations</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bark-700 sm:text-base">
              Browse our distributed Ayurvedic products below. Switch between product pack photos
              and brochures, click to inspect full size, or tap <strong>WhatsApp Enquiry</strong>{' '}
              to chat directly with our team.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-700/60" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products or categories..."
              aria-label="Search products"
              className="w-full rounded-full border border-forest-900/15 bg-white/90 py-3 pl-11 pr-4 text-sm text-forest-950 shadow-sm outline-none transition focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
            />
          </div>
        </div>

        {/* Filter pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {['All', ...CATEGORY_NAMES].map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isSelected
                    ? 'bg-gradient-to-r from-forest-800 to-forest-900 text-turmeric-200 shadow-md ring-2 ring-turmeric-400/70'
                    : 'border border-forest-900/12 bg-white/80 text-forest-900 hover:border-turmeric-400 hover:bg-turmeric-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[520px] animate-pulse rounded-3xl border border-forest-900/10 bg-cream-200/60"
              />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const images = getProductImages(product);
              const activeIdx = cardImageIndex[product.id] ?? 0;
              const currentImage = images[activeIdx] || images[0];
              const hasMultipleImages = images.length > 1;
              const isPackView = activeIdx === 0 && hasMultipleImages;

              const waHref = buildWhatsAppUrl(
                settings?.whatsappNumber,
                buildProductEnquiryMessage(product)
              );

              return (
                <article
                  key={product.id}
                  className="glass-card group flex flex-col overflow-hidden rounded-3xl border border-forest-900/10 shadow-glass transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
                >
                  {/* Full uncropped product image showcase */}
                  <div
                    onClick={() => openPreview(product, activeIdx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openPreview(product, activeIdx);
                      }
                    }}
                    className={`relative aspect-[3/4] cursor-pointer overflow-hidden bg-gradient-to-b from-[#f8f3e7] via-[#f6efe0] to-[#efe7d6] ${
                      isPackView ? 'p-0' : 'p-2.5'
                    }`}
                  >
                    {currentImage && (
                      <img
                        src={currentImage.url}
                        alt={`${product.name} — ${currentImage.label}`}
                        loading="lazy"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          isPackView ? 'object-cover object-center' : 'rounded-2xl object-contain'
                        }`}
                      />
                    )}

                    <span
                      className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md ${getBadgeClass(
                        product.category
                      )}`}
                    >
                      {product.category}
                    </span>

                    {hasMultipleImages && (
                      <div
                        className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-0.5 rounded-full border border-forest-950/10 bg-white/90 p-1 shadow-md backdrop-blur-md"
                        onClick={(e) => e.stopPropagation()}
                        role="tablist"
                        aria-label={`Images for ${product.name}`}
                      >
                        {images.map((img, idx) => {
                          const isSelected = idx === activeIdx;
                          return (
                            <button
                              key={img.url}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() =>
                                setCardImageIndex((prev) => ({ ...prev, [product.id]: idx }))
                              }
                              className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide transition ${
                                isSelected
                                  ? 'bg-forest-900 text-turmeric-200 shadow-sm'
                                  : 'text-forest-900/75 hover:bg-cream-100 hover:text-forest-950'
                              }`}
                            >
                              {getShortLabel(img.label, idx)}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-forest-950/80 px-3 py-1.5 text-xs font-bold text-turmeric-200 opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                      <Eye className="h-3.5 w-3.5" />
                      <span>Zoom</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 pt-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-forest-950">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-bark-700">
                        {product.description ||
                          `Traditional Ayurvedic preparation under ${product.category}. Reach out on WhatsApp for order and distribution details.`}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2.5 border-t border-forest-900/10 pt-4">
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-forest-800 via-forest-700 to-forest-900 px-4 py-3 text-sm font-bold text-turmeric-200 shadow-md transition-all duration-200 hover:brightness-110"
                      >
                        <MessageCircle className="h-4 w-4 text-turmeric-300" />
                        <span>WhatsApp Enquiry</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => openPreview(product, activeIdx)}
                        className="rounded-2xl border border-forest-900/15 bg-white px-3.5 py-3 text-xs font-bold text-forest-900 transition hover:bg-turmeric-50"
                        aria-label={`View details for ${product.name}`}
                      >
                        View
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 overflow-hidden rounded-3xl border-2 border-dashed border-turmeric-400/60 bg-gradient-to-br from-cream-50 via-turmeric-50/70 to-forest-50/70 p-8 text-center shadow-glass sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-800 to-forest-900 text-turmeric-300 shadow-md">
              <ImagePlus className="h-8 w-8" />
            </div>
            <h3 className="mt-5 font-display text-3xl font-bold text-forest-950">
              No Matching Products Found
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-bark-700 sm:text-base">
              Try clearing your search filter or selecting &ldquo;All&rdquo; categories to view all
              Ayurvedic preparations.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('All');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-forest-800 px-6 py-3 text-sm font-bold text-cream-50 transition hover:bg-forest-900"
              >
                <span>Show All Products</span>
              </button>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-2 rounded-full border border-forest-800/20 bg-white px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-forest-50"
              >
                <Sparkles className="h-4 w-4 text-turmeric-600" />
                <span>Manage Products</span>
              </button>
            </div>
          </div>
        )}

        {/* Medical Disclaimer Banner */}
        <div className="mt-12 flex items-start gap-3.5 rounded-2xl border border-turmeric-400/40 bg-turmeric-50/90 p-5 text-xs leading-relaxed text-bark-800 sm:text-sm">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-saffron-600" />
          <div>
            <strong className="font-bold text-forest-950">Ayurvedic &amp; Medical Disclaimer:</strong>{' '}
            WEJAY HERBAL distributes traditional Ayurvedic and herbal wellness preparations intended
            to support general well-being. They are not intended to diagnose, treat, cure, or
            prevent any disease. Please consult a qualified physician or Ayurvedic practitioner
            before use if you are pregnant, nursing, taking prescription medication, or managing a
            medical condition.
          </div>
        </div>
      </div>

      {/* Product Quick View Modal */}
      {previewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={previewProduct.name}
          onClick={() => setPreviewProduct(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-cream-50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewProduct(null)}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/95 p-2 text-forest-900 shadow hover:bg-turmeric-200"
              aria-label="Close product preview"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-7 flex flex-col items-center justify-center bg-gradient-to-b from-[#f8f3e7] to-[#efe7d6] p-4 sm:p-6">
                {activePreviewImage && (
                  <img
                    src={activePreviewImage.url}
                    alt={`${previewProduct.name} — ${activePreviewImage.label}`}
                    className="max-h-[62vh] w-full rounded-2xl object-contain"
                  />
                )}

                {previewImages.length > 1 && (
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    {previewImages.map((img, idx) => {
                      const isSelected = idx === modalImageIndex;
                      return (
                        <button
                          key={img.url}
                          type="button"
                          onClick={() => setModalImageIndex(idx)}
                          className={`group/thumb flex items-center gap-2 rounded-2xl border p-1.5 pr-3 text-left transition ${
                            isSelected
                              ? 'border-forest-800 bg-white shadow-md ring-2 ring-turmeric-400/70'
                              : 'border-forest-900/15 bg-white/70 hover:bg-white'
                          }`}
                        >
                          <img
                            src={img.url}
                            alt={img.label}
                            className="h-12 w-10 rounded-xl object-cover"
                          />
                          <span className="text-xs font-bold text-forest-950">{img.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${getBadgeClass(
                      previewProduct.category
                    )}`}
                  >
                    {previewProduct.category}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold text-forest-950">
                    {previewProduct.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bark-700">
                    {previewProduct.description ||
                      'Prepared using traditional Ayurvedic principles. Contact our distribution office on WhatsApp for pack availability and guidance.'}
                  </p>
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      settings?.whatsappNumber,
                      buildProductEnquiryMessage(previewProduct)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-forest-800 to-forest-900 px-5 py-3.5 text-sm font-bold text-turmeric-200 shadow-md hover:brightness-110"
                  >
                    <MessageCircle className="h-4 w-4 text-turmeric-300" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <p className="text-center text-[11px] text-bark-600">
                    Opens WhatsApp ({contactPhone}) with &ldquo;{previewProduct.name}&rdquo;
                    pre-filled.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
