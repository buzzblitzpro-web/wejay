import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ImagePlus,
  Inbox,
  Lock,
  MessageCircle,
  PackagePlus,
  Pencil,
  Save,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_NAMES } from '../data/categories';

export default function AdminModal({
  open,
  onClose,
  products,
  settings,
  onRefreshData,
}) {
  const [pinInput, setPinInput] = useState('');
  const [adminPin, setAdminPin] = useState(() => sessionStorage.getItem('wejay_admin_pin') || '');
  const [authError, setAuthError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [activeTab, setActiveTab] = useState('products');
  const [notice, setNotice] = useState({ type: '', text: '' });

  // Product form state
  const [editingId, setEditingId] = useState(null);
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState(CATEGORY_NAMES[0]);
  const [prodDesc, setProdDesc] = useState('');
  const [prodFile, setProdFile] = useState(null);
  const [prodPreview, setProdPreview] = useState('');
  const [savingProduct, setSavingProduct] = useState(false);

  // Settings form state
  const [settingsForm, setSettingsForm] = useState(settings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  useEffect(() => {
    if (open && adminPin && activeTab === 'enquiries') {
      fetchEnquiries(adminPin);
    }
  }, [open, adminPin, activeTab]);

  if (!open) return null;

  const showNotice = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => setNotice({ type: '', text: '' }), 4500);
  };

  const handleVerifyPin = async (e) => {
    e.preventDefault();
    setVerifying(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Incorrect Admin PIN.');
      }
      sessionStorage.setItem('wejay_admin_pin', pinInput);
      setAdminPin(pinInput);
      setPinInput('');
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setVerifying(false);
    }
  };

  const fetchEnquiries = async (pinToUse) => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/enquiries', {
        headers: { 'x-admin-pin': pinToUse },
      });
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
      }
    } catch {
      // Ignore transient error
    } finally {
      setLoadingEnquiries(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProdFile(file);
    setProdPreview(URL.createObjectURL(file));
  };

  const resetProductForm = () => {
    setEditingId(null);
    setProdName('');
    setProdCategory(CATEGORY_NAMES[0]);
    setProdDesc('');
    setProdFile(null);
    setProdPreview('');
  };

  const startEditProduct = (product) => {
    setEditingId(product.id);
    setProdName(product.name);
    setProdCategory(product.category);
    setProdDesc(product.description || '');
    setProdFile(null);
    setProdPreview(product.imageUrl);
    setActiveTab('products');
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSavingProduct(true);
    setNotice({ type: '', text: '' });

    try {
      const formData = new FormData();
      formData.append('name', prodName);
      formData.append('category', prodCategory);
      formData.append('description', prodDesc);
      if (prodFile) {
        formData.append('image', prodFile);
      }

      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'x-admin-pin': adminPin },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) {
          sessionStorage.removeItem('wejay_admin_pin');
          setAdminPin('');
        }
        throw new Error(data.error || 'Could not save product.');
      }

      resetProductForm();
      await onRefreshData();
      showNotice(
        'success',
        editingId ? 'Product updated successfully.' : 'Original product uploaded and published!'
      );
    } catch (err) {
      showNotice('error', err.message);
    } finally {
      setSavingProduct(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product from WEJAY HERBAL?')) return;
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-pin': adminPin },
      });
      if (!res.ok) throw new Error('Failed to delete product.');
      if (editingId === id) resetProductForm();
      await onRefreshData();
      showNotice('success', 'Product removed.');
    } catch (err) {
      showNotice('error', err.message);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPin,
        },
        body: JSON.stringify(settingsForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings.');
      await onRefreshData();
      showNotice('success', 'WhatsApp and contact details saved!');
    } catch (err) {
      showNotice('error', err.message);
    } finally {
      setSavingSettings(false);
    }
  };

  const handleDeleteEnquiry = async (id) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-pin': adminPin },
      });
      if (res.ok) {
        setEnquiries((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // Ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="WEJAY HERBAL Owner Studio"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-cream-50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-forest-900/10 bg-forest-900 px-6 py-4 text-cream-50">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="WEJAY HERBAL"
              className="h-9 w-9 rounded-full bg-white object-cover p-0.5"
            />
            <div>
              <h2 className="font-display text-2xl font-bold leading-none">
                WEJAY HERBAL Owner Studio
              </h2>
              <p className="mt-0.5 text-xs text-turmeric-200">
                Upload original product photos, manage WhatsApp number &amp; view enquiries
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-cream-100 hover:bg-white/10"
            aria-label="Close Owner Studio"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!adminPin ? (
            <form onSubmit={handleVerifyPin} className="mx-auto max-w-md py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-900 text-turmeric-300 shadow">
                <Lock className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-3xl font-bold text-forest-950">
                Enter Owner PIN
              </h3>
              <p className="mt-2 text-sm text-bark-700">
                Sign in to upload product photographs or update your WhatsApp &amp; contact
                settings.
              </p>
              <p className="mt-2 rounded-xl bg-turmeric-100/80 px-3 py-2 text-xs font-medium text-bark-800">
                Default local setup PIN: <code className="font-bold">wejay2026</code> (override via{' '}
                <code>ADMIN_PIN</code> environment variable)
              </p>

              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter Admin PIN"
                className="mt-5 w-full rounded-2xl border border-forest-900/20 bg-white px-4 py-3 text-center text-sm tracking-widest outline-none focus:border-turmeric-500 focus:ring-2 focus:ring-turmeric-300/40"
              />
              {authError && <p className="mt-2 text-xs font-semibold text-red-600">{authError}</p>}
              <button
                type="submit"
                disabled={verifying}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-forest-800 to-forest-900 px-5 py-3 text-sm font-bold text-turmeric-200 shadow hover:brightness-110"
              >
                {verifying ? 'Verifying...' : 'Unlock Owner Studio'}
              </button>
            </form>
          ) : (
            <div>
              {/* Navigation Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-forest-900/10 pb-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'products', label: `Products (${products.length})`, icon: PackagePlus },
                    { id: 'settings', label: 'WhatsApp & Contact', icon: Settings },
                    { id: 'enquiries', label: 'Enquiries Inbox', icon: Inbox },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                          active
                            ? 'bg-forest-900 text-turmeric-200 shadow'
                            : 'bg-white text-forest-900 border border-forest-900/15 hover:bg-turmeric-50'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sessionStorage.removeItem('wejay_admin_pin');
                    setAdminPin('');
                  }}
                  className="text-xs font-semibold text-bark-600 hover:text-red-600"
                >
                  Lock Studio
                </button>
              </div>

              {notice.text && (
                <div
                  className={`mt-4 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium ${
                    notice.type === 'success'
                      ? 'bg-forest-50 text-forest-900 border border-forest-500/30'
                      : 'bg-red-50 text-red-700 border border-red-200'
                  }`}
                >
                  {notice.type === 'success' && <CheckCircle2 className="h-4 w-4 text-forest-600" />}
                  <span>{notice.text}</span>
                </div>
              )}

              {/* Tab 1: Products */}
              {activeTab === 'products' && (
                <div className="mt-6 grid gap-8 lg:grid-cols-12">
                  <form
                    onSubmit={handleSaveProduct}
                    className="lg:col-span-5 space-y-4 rounded-2xl border border-forest-900/10 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-2xl font-bold text-forest-950">
                        {editingId ? 'Edit Product' : 'Add Original Product'}
                      </h3>
                      {editingId && (
                        <button
                          type="button"
                          onClick={resetProductForm}
                          className="text-xs font-semibold text-saffron-600 hover:underline"
                        >
                          Cancel Edit
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Product Photograph {!editingId && '*'}
                      </label>
                      <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-turmeric-400/70 bg-turmeric-50/40 p-4 text-center transition hover:bg-turmeric-50">
                        {prodPreview ? (
                          <img
                            src={prodPreview}
                            alt="Preview"
                            className="h-36 w-full rounded-xl object-cover"
                          />
                        ) : (
                          <>
                            <ImagePlus className="h-8 w-8 text-forest-700" />
                            <span className="mt-2 text-xs font-semibold text-forest-900">
                              Click to choose original product photo
                            </span>
                            <span className="mt-0.5 text-[11px] text-bark-600">
                              JPG, PNG, WEBP, or AVIF (max 8 MB)
                            </span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Product Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        placeholder="e.g. Wejay Herbal Capsule"
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Category *
                      </label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      >
                        {CATEGORY_NAMES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Short Description
                      </label>
                      <textarea
                        rows={3}
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        placeholder="Brief factual description of the herbal preparation..."
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingProduct}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-forest-800 to-forest-900 px-4 py-3 text-sm font-bold text-turmeric-200 shadow hover:brightness-110 disabled:opacity-60"
                    >
                      <Save className="h-4 w-4" />
                      <span>
                        {savingProduct
                          ? 'Uploading...'
                          : editingId
                          ? 'Save Product Changes'
                          : 'Upload & Publish Product'}
                      </span>
                    </button>
                  </form>

                  <div className="lg:col-span-7 space-y-3">
                    <h3 className="font-display text-2xl font-bold text-forest-950">
                      Published Products ({products.length})
                    </h3>
                    {products.length === 0 ? (
                      <div className="rounded-2xl border border-forest-900/10 bg-white p-8 text-center text-sm text-bark-700">
                        No products uploaded yet. Add your first product on the left using your
                        original product photograph.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {products.map((p) => (
                          <div
                            key={p.id}
                            className="flex items-center gap-4 rounded-2xl border border-forest-900/10 bg-white p-3.5 shadow-sm"
                          >
                            <img
                              src={p.imageUrl}
                              alt={p.name}
                              className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate font-bold text-forest-950">{p.name}</p>
                              <p className="text-xs font-semibold text-saffron-600">{p.category}</p>
                              {p.description && (
                                <p className="mt-0.5 truncate text-xs text-bark-600">
                                  {p.description}
                                </p>
                              )}
                            </div>
                            <div className="flex shrink-0 gap-1.5">
                              <button
                                type="button"
                                onClick={() => startEditProduct(p)}
                                className="rounded-xl border border-forest-900/15 p-2 text-forest-800 hover:bg-turmeric-50"
                                title="Edit product"
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                className="rounded-xl border border-red-200 p-2 text-red-600 hover:bg-red-50"
                                title="Delete product"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tab 2: Settings */}
              {activeTab === 'settings' && (
                <form
                  onSubmit={handleSaveSettings}
                  className="mt-6 max-w-2xl space-y-5 rounded-2xl border border-forest-900/10 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="h-5 w-5 text-[#1fa855]" />
                    <h3 className="font-display text-2xl font-bold text-forest-950">
                      WhatsApp &amp; Company Contact Settings
                    </h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        WhatsApp Number (Include Country Code, e.g. 919876543210)
                      </label>
                      <input
                        type="text"
                        value={settingsForm.whatsappNumber || ''}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })
                        }
                        placeholder="e.g. 919876543210"
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        value={settingsForm.phoneNumber || ''}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, phoneNumber: e.target.value })
                        }
                        placeholder="+91 ..."
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={settingsForm.email || ''}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, email: e.target.value })
                        }
                        placeholder="contact@wejayherbal.com"
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Company Address
                      </label>
                      <input
                        type="text"
                        value={settingsForm.address || ''}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, address: e.target.value })
                        }
                        placeholder="City, State, India"
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-forest-900">
                        Support Hours
                      </label>
                      <input
                        type="text"
                        value={settingsForm.businessHours || ''}
                        onChange={(e) =>
                          setSettingsForm({ ...settingsForm, businessHours: e.target.value })
                        }
                        placeholder="Mon – Sat · 9:00 AM – 6:30 PM"
                        className="mt-1.5 w-full rounded-xl border border-forest-900/15 px-3.5 py-2.5 text-sm outline-none focus:border-turmeric-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-forest-800 to-forest-900 px-6 py-3 text-sm font-bold text-turmeric-200 shadow hover:brightness-110"
                  >
                    <Save className="h-4 w-4" />
                    <span>{savingSettings ? 'Saving...' : 'Save Contact Settings'}</span>
                  </button>
                </form>
              )}

              {/* Tab 3: Enquiries */}
              {activeTab === 'enquiries' && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-2xl font-bold text-forest-950">
                      Customer Enquiries ({enquiries.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() => fetchEnquiries(adminPin)}
                      className="text-xs font-bold text-forest-800 hover:underline"
                    >
                      Refresh
                    </button>
                  </div>

                  {loadingEnquiries ? (
                    <p className="text-sm text-bark-700">Loading enquiries...</p>
                  ) : enquiries.length === 0 ? (
                    <div className="rounded-2xl border border-forest-900/10 bg-white p-8 text-center text-sm text-bark-700">
                      No customer enquiries submitted yet.
                    </div>
                  ) : (
                    enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="rounded-2xl border border-forest-900/10 bg-white p-4 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-bold text-forest-950">
                              {enq.name}{' '}
                              {enq.category && (
                                <span className="ml-2 rounded-full bg-turmeric-100 px-2.5 py-0.5 text-[11px] font-bold text-bark-800">
                                  {enq.category}
                                </span>
                              )}
                            </p>
                            <p className="mt-0.5 text-xs text-bark-600">
                              {[enq.phone, enq.email].filter(Boolean).join(' · ')} ·{' '}
                              {new Date(enq.createdAt).toLocaleString()}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            title="Delete enquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-2.5 text-sm text-forest-900">{enq.message}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
