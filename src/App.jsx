import React, { useCallback, useEffect, useState } from 'react';
import AboutUs from './components/AboutUs';
import AdminModal from './components/AdminModal';
import ContactUs from './components/ContactUs';
import { FloatingWhatsAppButton } from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProductCategories from './components/ProductCategories';
import ProductGallery from './components/ProductGallery';
import WhyChooseUs from './components/WhyChooseUs';
import { DEFAULT_PRODUCTS, DEFAULT_SETTINGS } from './data/products';

export default function App() {
  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [adminOpen, setAdminOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [prodRes, setRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/settings'),
      ]);
      const prodIsJson = prodRes.headers.get('content-type')?.includes('application/json');
      if (prodRes.ok && prodIsJson) {
        const prodData = await prodRes.json();
        if (Array.isArray(prodData.products)) {
          setProducts(prodData.products);
        }
      }
      const setIsJson = setRes.headers.get('content-type')?.includes('application/json');
      if (setRes.ok && setIsJson) {
        const setData = await setRes.json();
        if (setData.settings) {
          setSettings(setData.settings);
        }
      }
    } catch {
      // Static hosting fallback (e.g. Vercel) keeps DEFAULT_PRODUCTS & DEFAULT_SETTINGS
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="min-h-screen bg-cream-50 text-forest-950">
      <Navbar
        onOpenAdmin={() => setAdminOpen(true)}
        settings={settings}
        productCount={products.length}
      />

      <main>
        <Hero settings={settings} />
        <AboutUs />
        <ProductCategories
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          products={products}
        />
        <ProductGallery
          products={products}
          loading={loadingProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          settings={settings}
          onOpenAdmin={() => setAdminOpen(true)}
        />
        <WhyChooseUs />
        <ContactUs settings={settings} />
      </main>

      <Footer
        settings={settings}
        onSelectCategory={setActiveCategory}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <FloatingWhatsAppButton settings={settings} />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        products={products}
        settings={settings}
        onRefreshData={loadData}
      />
    </div>
  );
}
