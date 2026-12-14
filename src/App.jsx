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

export default function App() {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({
    whatsappNumber: '918586007645',
    phoneNumber: '+91 8586007645',
    email: '',
    address: 'Padikalath Building, Chungam, Thrissur, Kerala',
    businessHours: 'Mon – Sat · 9:00 AM – 6:30 PM',
  });
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [adminOpen, setAdminOpen] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [prodRes, setRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/settings'),
      ]);
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        setProducts(Array.isArray(prodData.products) ? prodData.products : []);
      }
      if (setRes.ok) {
        const setData = await setRes.json();
        if (setData.settings) {
          setSettings(setData.settings);
        }
      }
    } catch {
      // Backend unreachable fallback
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
