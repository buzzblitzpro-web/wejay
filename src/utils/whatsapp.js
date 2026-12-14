export const DEFAULT_WHATSAPP_NUMBER = '918586007645';

export function sanitizeWhatsAppDigits(rawNumber) {
  if (!rawNumber) return '';
  const digits = String(rawNumber).replace(/[^\d]/g, '');
  if (!digits) return '';
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildProductEnquiryMessage(product) {
  if (!product) {
    return 'Hello WEJAY HERBAL, I would like to enquire about your Ayurvedic medicine distribution and products.';
  }
  return `Hello WEJAY HERBAL, I would like to enquire about "${product.name}" (${product.category}). Please share product & order details.`;
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const digits = sanitizeWhatsAppDigits(whatsappNumber || DEFAULT_WHATSAPP_NUMBER);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
