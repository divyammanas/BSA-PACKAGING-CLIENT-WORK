import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Package,
  Layers,
  ShieldCheck,
  ArrowLeft,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Search,
  Download,
  MessageSquare,
  Phone,
  Mail,
  X,
  Check,
  RotateCcw,
  Sun,
  Moon,
  Lock,
  Upload,
  Menu,
  Eye,
  EyeOff,
  UserPlus,
  KeyRound,
  AlertTriangle
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const QUOTE_STATUSES = ['New', 'Contacted', 'Quoted', 'Converted', 'Archived'];

const STATUS_BADGE = {
  New: 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-500/20 dark:text-orange-300 dark:border-orange-500/40',
  Contacted: 'bg-sky-100 text-sky-700 border-sky-300 dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-500/40',
  Quoted: 'bg-indigo-100 text-indigo-700 border-indigo-300 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/40',
  Converted: 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/40',
  Archived: 'bg-slate-200 text-slate-600 border-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:border-slate-600'
};

const AVAILABLE_IMAGES = [
  { label: 'Screw-Cap Spout', src: '/assets/products/cap-screw-centered.jpg' },
  { label: 'Flip-Top Spout', src: '/assets/products/cap-fliptop-studio-centered.jpg' },
  { label: 'Red Weld Boat', src: '/assets/products/cap-red-boat-centered.jpg' },
  { label: 'Anti-Choke Flower Cap', src: '/assets/products/cap-antichoke-centered.jpg' },
  { label: 'Stand-Up Pouches', src: '/assets/products/new-bakers-kissan-epigamia.jpg' },
  { label: 'FunFoods & Veeba Mayo', src: '/assets/products/new-funfoods-veeba-mayo.jpg' },
  { label: 'Sip King Juices', src: '/assets/products/new-juices-sipking-ketchup.jpg' },
  { label: 'Handwash & Rin Matic', src: '/assets/products/new-handwash-detergent-rin.jpg' },
  { label: '5L Presto Handle Pack', src: '/assets/products/new-presto-5l-handle.jpg' },
  { label: 'Plain Silver & White', src: '/assets/products/new-plain-silver-white.jpg' },
  { label: 'Mini 20ml Sachet', src: '/assets/products/new-sachet-shampoo-cap.jpg' },
  { label: 'JCB Industrial & Tyre', src: '/assets/products/new-industrial-jcb-tyre.jpg' }
];

const ICON_OPTIONS = [
  'CupSoda', 'Utensils', 'Flame', 'Sparkles', 'Droplets', 'Shirt', 'Smile', 'ShieldAlert', 'Sprout', 'PackageCheck'
];

const CAP_TYPE_OPTIONS = ['Normal Cap', 'Flip Cap', 'Flower Cap', 'With Lock', 'Without Lock'];

// Normalize Indian phone numbers for wa.me links (auto-prepend 91 for 10-digit numbers)
function formatWhatsAppNumber(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith('0')) return `91${digits.slice(1)}`;
  return digits;
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 720;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          const ratio = Math.min(maxSide / width, maxSide / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return iso;
  }
}

export default function AdminPortal({ onBackToSite }) {
  const { isDark, toggleTheme } = useTheme();
  const {
    isAuthenticated,
    authLoading,
    currentAdmin,
    admins,
    unauthorizedNotice,
    login,
    logout,
    resetPasswordByEmail,
    changePassword,
    addAdminAccount,
    removeAdminAccount,
    getLockoutRemainingSec
  } = useAuth();

  const {
    quotes,
    spoutTypes,
    specialtyCaps,
    industryCategories,
    galleryCategories,
    galleryItems,
    spoutSizes,
    cloudStatus,
    cloudError,
    updateQuoteStatus,
    updateQuoteNotes,
    deleteQuote,
    addSpoutType,
    updateSpoutType,
    deleteSpoutType,
    addSpecialtyCap,
    deleteSpecialtyCap,
    addIndustryCategory,
    deleteIndustryCategory,
    addGalleryCategory,
    deleteGalleryCategory,
    addGalleryItem,
    deleteGalleryItem,
    addSpoutSize,
    updateSpoutSize,
    deleteSpoutSize,
    resetCatalogToDefaults
  } = useStore();

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(0);

  // Navigation & UI state
  const [activeTab, setActiveTab] = useState('overview'); // overview | quotes | products | types | security
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState('');

  // Quotations filter & modal
  const [quoteSearch, setQuoteSearch] = useState('');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState('All');
  const [selectedQuoteId, setSelectedQuoteId] = useState(null);

  // Product modal state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    tag: 'Direct Supply',
    highlight: 'Bulk Ready',
    featuredBadge: '',
    image: AVAILABLE_IMAGES[0].src,
    description: '',
    specsText: 'Neck Sizes: 8.5mm – 28mm\nSupply: Assembled / Unassembled',
    applicationsText: 'Sauces, Juices, Handwash'
  });

  // Specialty cap quick form
  const [newCap, setNewCap] = useState({
    name: '',
    tag: 'Custom Option',
    image: AVAILABLE_IMAGES[2].src,
    desc: ''
  });

  // Product types forms
  const nonAllCategories = useMemo(
    () => galleryCategories.filter((c) => c !== 'All'),
    [galleryCategories]
  );

  const [newIndustry, setNewIndustry] = useState({ name: '', icon: 'PackageCheck', desc: '' });
  const [newGalCat, setNewGalCat] = useState('');
  const [newGalItem, setNewGalItem] = useState({
    category: nonAllCategories[0] || 'Food & Beverages',
    title: '',
    placement: '',
    desc: '',
    src: AVAILABLE_IMAGES[4].src
  });
  const [newSize, setNewSize] = useState({
    id: '',
    channel: 'Standard Nozzle',
    caps: ['Normal Cap'],
    supportsWholeUnit: false
  });
  const [editingSizeId, setEditingSizeId] = useState(null);

  // Security tab state
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwFeedback, setPwFeedback] = useState({ type: '', text: '' });
  const [newAdminForm, setNewAdminForm] = useState({ name: '', email: '', password: '', role: 'Admin' });
  const [adminFeedback, setAdminFeedback] = useState({ type: '', text: '' });

  // Sync gallery item category dropdown if active tab gets deleted
  useEffect(() => {
    if (nonAllCategories.length > 0 && !nonAllCategories.includes(newGalItem.category)) {
      setNewGalItem((p) => ({ ...p, category: nonAllCategories[0] }));
    }
  }, [nonAllCategories, newGalItem.category]);

  // Countdown timer when brute-force lockout is active
  useEffect(() => {
    const syncLock = () => setLockSeconds(getLockoutRemainingSec());
    syncLock();
    const timer = setInterval(syncLock, 1000);
    return () => clearInterval(timer);
  }, [getLockoutRemainingSec]);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);
    const result = await login(loginEmail, loginPassword);
    setIsLoggingIn(false);
    if (!result.ok) {
      setAuthError(result.error);
      setLockSeconds(getLockoutRemainingSec());
    } else {
      setLoginPassword('');
      notify('Signed in securely');
    }
  };

  // Filtered Quotes
  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) => {
      const matchesStatus = quoteStatusFilter === 'All' || q.status === quoteStatusFilter;
      const needle = quoteSearch.toLowerCase().trim();
      const matchesSearch =
        !needle ||
        q.fullName?.toLowerCase().includes(needle) ||
        q.companyName?.toLowerCase().includes(needle) ||
        q.phone?.toLowerCase().includes(needle) ||
        q.location?.toLowerCase().includes(needle) ||
        q.serviceRequired?.toLowerCase().includes(needle) ||
        q.id?.toLowerCase().includes(needle);
      return matchesStatus && matchesSearch;
    });
  }, [quotes, quoteSearch, quoteStatusFilter]);

  const selectedQuote = quotes.find((q) => q.id === selectedQuoteId) || null;
  const newQuotesCount = quotes.filter((q) => q.status === 'New').length;
  const convertedCount = quotes.filter((q) => q.status === 'Converted').length;

  const handleExportCsv = () => {
    const headers = ['ID', 'Date', 'Status', 'Name', 'Company', 'Phone', 'Email', 'Location', 'Service', 'Spout', 'Format', 'Volume', 'Samples', 'Notes', 'Admin Notes'];
    const rows = filteredQuotes.map((q) => [
      q.id,
      formatDate(q.createdAt),
      q.status,
      q.fullName,
      q.companyName,
      q.phone,
      q.email || '',
      q.location,
      q.serviceRequired,
      q.spoutPreference,
      q.supplyFormat,
      q.approximateQuantity,
      q.requestSamples ? 'Yes' : 'No',
      (q.message || '').replace(/\n/g, ' '),
      (q.adminNotes || '').replace(/\n/g, ' ')
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bsa-packaging-quotes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Quotations exported as CSV');
  };

  const openAddProduct = () => {
    setEditingProductId(null);
    setProductForm({
      name: '',
      tag: 'Direct Supply',
      highlight: 'Bulk Ready',
      featuredBadge: '',
      image: AVAILABLE_IMAGES[0].src,
      description: '',
      specsText: 'Neck Sizes: 8.5mm – 28mm\nMaterial: Food-Grade PP/PE\nSupply: Assembled / Unassembled',
      applicationsText: 'Juices, Sauces, Detergents'
    });
    setProductModalOpen(true);
  };

  const openEditProduct = (prod) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name || '',
      tag: prod.tag || '',
      highlight: prod.highlight || '',
      featuredBadge: prod.featuredBadge || '',
      image: prod.image || AVAILABLE_IMAGES[0].src,
      description: prod.description || '',
      specsText: (prod.specs || []).map((s) => `${s.label}: ${s.value}`).join('\n'),
      applicationsText: (prod.applications || []).join(', ')
    });
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;

    const specs = productForm.specsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const idx = line.indexOf(':');
        if (idx === -1) return { label: 'Spec', value: line };
        return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
      });

    const applications = productForm.applicationsText
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean);

    const payload = {
      name: productForm.name.trim(),
      tag: productForm.tag.trim() || 'Direct Supply',
      highlight: productForm.highlight.trim() || 'Available',
      featuredBadge: productForm.featuredBadge.trim(),
      image: productForm.image.trim() || AVAILABLE_IMAGES[0].src,
      imageAlt: productForm.name.trim(),
      description: productForm.description.trim() || 'High-grade spout product supplied by BSA Packaging.',
      specs,
      applications
    };

    if (editingProductId) {
      updateSpoutType(editingProductId, payload);
      notify('Product updated & synced with live website');
    } else {
      addSpoutType(payload);
      notify('New product added to live website');
    }
    setProductModalOpen(false);
  };

  const handleImageUpload = async (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setter(dataUrl);
      notify('Image uploaded successfully');
    } catch {
      notify('Could not process image file');
    }
  };

  const handleAddSizeSubmit = (e) => {
    e.preventDefault();
    const cleanId = newSize.id.trim().replace(/\s*mm$/i, '');
    if (!cleanId || newSize.caps.length === 0) return;
    if (spoutSizes.some((s) => s.id === cleanId)) {
      notify(`${cleanId} mm already exists — click it to edit caps`);
      return;
    }
    addSpoutSize({
      id: cleanId,
      label: `${cleanId} mm`,
      channel: newSize.channel.trim() || 'Standard Nozzle',
      caps: newSize.caps,
      supportsWholeUnit: newSize.supportsWholeUnit
    });
    setNewSize({ id: '', channel: 'Standard Nozzle', caps: ['Normal Cap'], supportsWholeUnit: false });
    notify(`Added ${cleanId} mm size to customizer`);
  };

  const toggleCapOption = (capName) => {
    setNewSize((prev) => ({
      ...prev,
      caps: prev.caps.includes(capName)
        ? prev.caps.filter((c) => c !== capName)
        : [...prev.caps, capName]
    }));
  };

  const toggleExistingSizeCap = (sizeObj, capName) => {
    const exists = sizeObj.caps.includes(capName);
    if (exists && sizeObj.caps.length <= 1) {
      notify('Each size must keep at least 1 cap option');
      return;
    }
    const nextCaps = exists
      ? sizeObj.caps.filter((c) => c !== capName)
      : [...sizeObj.caps, capName];
    updateSpoutSize(sizeObj.id, { ...sizeObj, caps: nextCaps });
    notify(`Updated caps for ${sizeObj.label}`);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwFeedback({ type: '', text: '' });
    if (pwForm.next !== pwForm.confirm) {
      setPwFeedback({ type: 'error', text: 'New password and confirmation do not match.' });
      return;
    }
    const res = await changePassword(pwForm.current, pwForm.next);
    if (!res.ok) {
      setPwFeedback({ type: 'error', text: res.error });
    } else {
      setPwForm({ current: '', next: '', confirm: '' });
      setPwFeedback({ type: 'success', text: 'Password updated securely.' });
      notify('Admin password updated');
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    setAdminFeedback({ type: '', text: '' });
    const res = await addAdminAccount(newAdminForm);
    if (!res.ok) {
      setAdminFeedback({ type: 'error', text: res.error });
    } else if (res.alreadyExisted) {
      setNewAdminForm({ name: '', email: '', password: '', role: 'Admin' });
      setAdminFeedback({ type: 'warning', text: res.warning });
      notify('Authorized in Firestore (existing password kept)');
    } else {
      setNewAdminForm({ name: '', email: '', password: '', role: 'Admin' });
      setAdminFeedback({ type: 'success', text: 'New admin account created.' });
      notify('Authorized admin added');
    }
  };

  // === AUTHENTICATION LOADING STATE ===
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#07122E] via-[#0E265D] to-[#0B3A5E] text-white">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 mx-auto border-4 border-sky-400/30 border-t-sky-400 rounded-full animate-spin" />
          <p className="text-xs font-semibold text-sky-200 tracking-wide">
            Verifying Firebase Admin Session...
          </p>
        </div>
      </div>
    );
  }

  // === AUTHENTICATED GATE ===
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#07122E] via-[#0E265D] to-[#0B3A5E] relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-400/20 blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-orange-400/20 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="relative z-10 w-full max-w-md rounded-2xl bg-white/95 dark:bg-navy-900/95 border border-sky-200 dark:border-sky-500/30 shadow-2xl overflow-hidden"
        >
          <div className="h-1.5 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F97316]" />
          <div className="p-7 sm:p-8">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm mb-3">
                <img src="/assets/bsa-logo.png" alt="BSA Packaging" className="h-12 w-auto object-contain" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-100 text-[#0284C7] dark:bg-sky-500/20 dark:text-sky-300 mb-2">
                <Lock className="w-3 h-3" /> Authorized Access Only
              </span>
              <h1 className="font-display text-xl font-extrabold text-[#0F2758] dark:text-white">
                BSA Packaging Admin Sign In
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Sign in with your authorized admin email &amp; password.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoComplete="username"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@company.com"
                    autoFocus
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {lockSeconds > 0 && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/30 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Login temporarily locked. Try again in <strong>{lockSeconds}s</strong>.</span>
                </div>
              )}

              {(authError || unauthorizedNotice) && lockSeconds === 0 && (
                <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                  {authError || unauthorizedNotice}
                </p>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={async () => {
                    const res = await resetPasswordByEmail(loginEmail);
                    if (!res.ok) setAuthError(res.error);
                    else {
                      setAuthError('');
                      notify('Password reset link sent to your email');
                    }
                  }}
                  className="text-[11px] font-semibold text-[#0284C7] dark:text-sky-400 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn || lockSeconds > 0}
                className="btn-vibrant w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isLoggingIn ? 'Verifying...' : 'Sign In Securely'}</span>
              </button>
            </form>

            <p className="mt-5 text-center text-[11px] text-slate-500 dark:text-slate-400">
              Secured by <strong>Firebase Authentication</strong> &amp; Cloud Firestore admin allowlist.
            </p>

            <button
              type="button"
              onClick={onBackToSite}
              className="mt-4 w-full py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-sky-300 inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const navItems = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'quotes', label: 'Quotations', icon: FileText, badge: newQuotesCount },
    { key: 'products', label: 'Manage Products', icon: Package, count: spoutTypes.length + specialtyCaps.length },
    { key: 'types', label: 'Product Types', icon: Layers, count: industryCategories.length + spoutSizes.length },
    { key: 'security', label: 'Admin Auth', icon: ShieldCheck, count: admins.length }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF6FF] via-[#F8FAFC] to-[#FFF7ED] dark:from-[#07122E] dark:via-[#0B193D] dark:to-[#0A223D] text-slate-800 dark:text-slate-100 flex">

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-4 right-4 z-[60] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0F2758] to-[#0284C7] text-white text-xs font-bold shadow-xl flex items-center gap-2 border border-sky-300/30"
          >
            <Check className="w-4 h-4 text-emerald-300" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-gradient-to-b from-[#0C1F4A] to-[#081533] text-slate-100 border-r border-sky-400/20 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F97316]" />
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-white p-1.5 rounded-lg">
                <img src="/assets/bsa-logo.png" alt="BSA Packaging" className="h-8 w-auto object-contain" />
              </div>
              <div>
                <div className="font-display text-sm font-extrabold text-white leading-tight">Admin Console</div>
                <div className={`text-[10px] uppercase tracking-wider font-semibold ${cloudStatus === 'error' ? 'text-amber-300' : 'text-emerald-300'}`}>
                  {cloudStatus === 'connected' ? 'Firebase Live' : cloudStatus === 'error' ? 'Cloud Setup Needed' : 'Connecting...'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1.5">
            {navItems.map(({ key, label, icon: Icon, badge, count }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setActiveTab(key);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-sky-500/25'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </span>
                  {badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-orange-500 text-white">
                      {badge}
                    </span>
                  )}
                  {count !== undefined && !badge && (
                    <span className="text-[11px] text-sky-200/80">{count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <div className="px-2 text-[11px]">
            <div className="font-bold text-white truncate">{currentAdmin?.name}</div>
            <div className="text-sky-300/80 truncate">{currentAdmin?.email}</div>
          </div>
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </button>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-rose-300 hover:bg-rose-500/15 text-xs font-semibold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/85 dark:bg-[#0B193D]/90 backdrop-blur-md border-b border-sky-200/80 dark:border-sky-500/20 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-navy-700 text-slate-700 dark:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2758] dark:text-white leading-tight">
                {activeTab === 'overview' && 'Dashboard Overview'}
                {activeTab === 'quotes' && 'Quotation Requests'}
                {activeTab === 'products' && 'Manage Products'}
                {activeTab === 'types' && 'Manage Product Types & Categories'}
                {activeTab === 'security' && 'Admin Auth & Accounts'}
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                Live synced with BSA Packaging website • Signed in as {currentAdmin?.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-sky-200 dark:border-sky-500/30 bg-sky-50 dark:bg-navy-900 text-[#0284C7] dark:text-amber-300"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={async () => {
                try {
                  await resetCatalogToDefaults();
                  notify('Default catalog synced to Cloud Firestore');
                } catch (err) {
                  notify(err?.message || 'Could not sync catalog');
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 hover:border-sky-400 text-slate-600 dark:text-slate-200 transition-colors"
              title="Seed or restore default catalog & categories in Firestore"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sync / Reset Catalog</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">

          {cloudStatus === 'error' && cloudError && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/30 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              <div>
                <strong className="font-bold">Cloud Firestore Status:</strong> {cloudError}
              </div>
            </div>
          )}

          {/* === OVERVIEW TAB === */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Quotations', value: quotes.length, sub: `${newQuotesCount} waiting review`, bar: 'from-[#2563EB] to-[#06B6D4]', text: 'text-[#2563EB] dark:text-sky-400' },
                  { label: 'New Inquiries', value: newQuotesCount, sub: 'Status: New', bar: 'from-[#F97316] to-[#F59E0B]', text: 'text-[#EA580C] dark:text-orange-400' },
                  { label: 'Spout Products', value: spoutTypes.length + specialtyCaps.length, sub: `${spoutTypes.length} main • ${specialtyCaps.length} specialty`, bar: 'from-[#0D9488] to-[#10B981]', text: 'text-[#059669] dark:text-emerald-400' },
                  { label: 'Types & Sizes', value: industryCategories.length + spoutSizes.length, sub: `${spoutSizes.length} mm sizes • ${convertedCount} converted`, bar: 'from-[#4F46E5] to-[#0EA5E9]', text: 'text-[#4F46E5] dark:text-indigo-400' }
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.bar}`} />
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                      {kpi.label}
                    </div>
                    <div className={`font-display text-3xl font-extrabold mt-2 ${kpi.text}`}>
                      {kpi.value}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{kpi.sub}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('quotes')}
                  className="btn-vibrant px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Review Quotations</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('products');
                    openAddProduct();
                  }}
                  className="btn-primary px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('types')}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-sky-200 dark:border-sky-500/30 text-[#0F2758] dark:text-white hover:border-sky-400 inline-flex items-center gap-2"
                >
                  <Layers className="w-4 h-4 text-[#0284C7]" />
                  <span>Edit Product Types &amp; Sizes</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('security')}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:border-emerald-400 inline-flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Manage Admin Auth</span>
                </button>
              </div>

              <div className="rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-navy-700 flex items-center justify-between">
                  <h2 className="font-display text-base font-extrabold text-[#0F2758] dark:text-white">
                    Recent Quotation Requests
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quotes')}
                    className="text-xs font-bold text-[#0284C7] dark:text-sky-400 hover:underline"
                  >
                    View All ({quotes.length}) →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-sky-50/70 dark:bg-navy-850 text-slate-500 dark:text-slate-400 uppercase text-[11px]">
                      <tr>
                        <th className="px-5 py-3">Buyer / Company</th>
                        <th className="px-4 py-3">Service</th>
                        <th className="px-4 py-3">Volume</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                      {quotes.slice(0, 5).map((q) => (
                        <tr key={q.id} className="hover:bg-sky-50/40 dark:hover:bg-navy-850/40">
                          <td className="px-5 py-3.5">
                            <div className="font-bold text-[#0F2758] dark:text-white">
                              {q.companyName}{' '}
                              {q.isSample && (
                                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 ml-1">
                                  Sample
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 dark:text-slate-400">
                              {q.fullName} • {q.location}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300 text-xs">
                            {q.serviceRequired}
                          </td>
                          <td className="px-4 py-3.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                            {q.approximateQuantity}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_BADGE[q.status] || STATUS_BADGE.New}`}>
                              {q.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveTab('quotes');
                                setSelectedQuoteId(q.id);
                              }}
                              className="text-xs font-bold text-[#0284C7] dark:text-sky-400 hover:underline"
                            >
                              Open
                            </button>
                          </td>
                        </tr>
                      ))}
                      {quotes.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-5 py-10 text-center text-slate-500 text-sm">
                            No quotation requests yet. Submit the form on the main website to see it appear here live!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* === QUOTATIONS TAB === */}
          {activeTab === 'quotes' && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quoteSearch}
                    onChange={(e) => setQuoteSearch(e.target.value)}
                    placeholder="Search company, name, phone, city, ID..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-navy-900 border border-sky-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="btn-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {['All', ...QUOTE_STATUSES].map((st) => {
                  const active = quoteStatusFilter === st;
                  const count = st === 'All' ? quotes.length : quotes.filter((q) => q.status === st).length;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setQuoteStatusFilter(st)}
                      className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        active
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white border-transparent shadow-sm'
                          : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-sky-200 dark:border-navy-700 hover:border-sky-400'
                      }`}
                    >
                      {st} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {filteredQuotes.map((q) => (
                  <div
                    key={q.id}
                    className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{q.id}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_BADGE[q.status] || STATUS_BADGE.New}`}>
                          {q.status}
                        </span>
                        {q.requestSamples && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                            Samples Requested
                          </span>
                        )}
                        {q.customSpoutSpec && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                            Custom: {q.customSpoutSpec.sizeLabel} {q.customSpoutSpec.capType}
                          </span>
                        )}
                        {q.isSample && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500">
                            Demo Sample
                          </span>
                        )}
                      </div>

                      <div className="font-display text-base font-extrabold text-[#0F2758] dark:text-white">
                        {q.companyName} <span className="font-medium text-sm text-slate-500">• {q.fullName}</span>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                        <span>{q.location}</span>
                        <span>• {q.phone}</span>
                        <span>• {q.serviceRequired}</span>
                        <span className="font-semibold text-[#0284C7] dark:text-sky-400">• {q.approximateQuantity}</span>
                      </div>
                      <div className="text-[11px] text-slate-400">{formatDate(q.createdAt)}</div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={q.status}
                        onChange={(e) => {
                          updateQuoteStatus(q.id, e.target.value);
                          notify(`Status updated to ${e.target.value}`);
                        }}
                        className="px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                      >
                        {QUOTE_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => setSelectedQuoteId(q.id)}
                        className="btn-primary px-3.5 py-2 rounded-xl text-xs font-bold"
                      >
                        View Details
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          deleteQuote(q.id);
                          notify('Quotation deleted');
                        }}
                        className="p-2 rounded-xl border border-rose-200 dark:border-rose-500/30 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                        aria-label="Delete quote"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {filteredQuotes.length === 0 && (
                  <div className="p-10 text-center rounded-2xl bg-white dark:bg-navy-900 border border-dashed border-sky-300 dark:border-navy-700 text-sm text-slate-500">
                    No matching quotation requests found.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* === MANAGE PRODUCTS TAB === */}
          {activeTab === 'products' && (
            <div className="space-y-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                      Main Spout Products ({spoutTypes.length})
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Synced live with <strong>Spouts &amp; Supply Configurations</strong> and the <strong>Quote Form</strong> dropdown.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openAddProduct}
                    className="btn-vibrant px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Spout Product</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {spoutTypes.map((prod) => (
                    <div
                      key={prod.id}
                      className="rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 overflow-hidden shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-[4/3] bg-[#EDF4FA] dark:bg-navy-850 overflow-hidden relative">
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-full h-full object-cover object-center"
                          />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 text-[11px] font-bold text-[#0F2758] shadow-sm">
                            {prod.highlight}
                          </span>
                        </div>
                        <div className="p-4">
                          <div className="text-[11px] font-bold text-[#0284C7] dark:text-sky-400">{prod.tag}</div>
                          <h3 className="font-display text-base font-extrabold text-[#0F2758] dark:text-white mt-0.5">
                            {prod.name}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                            {prod.description}
                          </p>
                        </div>
                      </div>
                      <div className="p-4 pt-0 flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProduct(prod)}
                          className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-sky-50 dark:bg-sky-500/15 text-[#0284C7] dark:text-sky-300 border border-sky-200 dark:border-sky-500/30 hover:bg-sky-100 inline-flex items-center justify-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteSpoutType(prod.id);
                            notify(`Removed "${prod.name}" from live website`);
                          }}
                          className="py-2 px-3 rounded-xl text-xs font-bold bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 hover:bg-rose-100 inline-flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specialty Caps */}
              <div className="pt-6 border-t border-sky-200/80 dark:border-navy-700">
                <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white mb-1">
                  Specialty Caps &amp; Hardware ({specialtyCaps.length})
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  Displayed below the main spout cards on the website.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {specialtyCaps.map((cap) => (
                    <div
                      key={cap.id}
                      className="p-4 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-navy-700 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={cap.image}
                          alt={cap.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200 dark:border-navy-700"
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold text-[#0284C7] dark:text-sky-400">{cap.tag}</div>
                          <div className="font-bold text-sm text-[#0F2758] dark:text-white truncate">{cap.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">{cap.desc}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteSpecialtyCap(cap.id);
                          notify('Specialty hardware removed');
                        }}
                        className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/15 shrink-0"
                        aria-label="Remove specialty cap"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newCap.name.trim()) return;
                    addSpecialtyCap({ ...newCap, imageAlt: newCap.name });
                    setNewCap({ name: '', tag: 'Custom Option', image: AVAILABLE_IMAGES[2].src, desc: '' });
                    notify('Added specialty cap to live website');
                  }}
                  className="p-5 rounded-2xl bg-white dark:bg-navy-900 border border-dashed border-sky-300 dark:border-sky-500/40 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
                >
                  <div className="md:col-span-3">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Cap / Hardware Name</label>
                    <input
                      type="text"
                      value={newCap.name}
                      onChange={(e) => setNewCap((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g., NRV Silicone Valve"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Tag</label>
                    <input
                      type="text"
                      value={newCap.tag}
                      onChange={(e) => setNewCap((p) => ({ ...p, tag: e.target.value }))}
                      placeholder="Anti-Leak"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Description</label>
                    <input
                      type="text"
                      value={newCap.desc}
                      onChange={(e) => setNewCap((p) => ({ ...p, desc: e.target.value }))}
                      placeholder="One-way liquid control..."
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="md:col-span-3 flex gap-1.5 items-end">
                    <div className="flex-1 min-w-0">
                      <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Photo</label>
                      <select
                        value={AVAILABLE_IMAGES.some((i) => i.src === newCap.image) ? newCap.image : ''}
                        onChange={(e) => e.target.value && setNewCap((p) => ({ ...p, image: e.target.value }))}
                        className="w-full px-2 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                      >
                        <option value="">Custom upload</option>
                        {AVAILABLE_IMAGES.map((img) => (
                          <option key={img.src} value={img.src}>{img.label}</option>
                        ))}
                      </select>
                    </div>
                    <label className="px-2.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-[#0284C7] dark:text-sky-300 text-xs font-bold cursor-pointer inline-flex items-center shrink-0" title="Upload photo">
                      <Upload className="w-3.5 h-3.5" />
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setNewCap((p) => ({ ...p, image: url })))} />
                    </label>
                  </div>
                  <div className="md:col-span-2">
                    <button type="submit" className="btn-primary w-full py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* === PRODUCT TYPES & CATEGORIES TAB === */}
          {activeTab === 'types' && (
            <div className="space-y-8">
              {/* 1. Customizer Spout Sizes (mm) with Live Cap Editor */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm space-y-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                    Spout Customizer Sizes ({spoutSizes.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click any size badge to edit its cap types, or add/remove mm diameters — synced live with <strong>Customize Spout</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {spoutSizes.map((s) => {
                    const isEditing = editingSizeId === s.id;
                    return (
                      <div
                        key={s.id}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs transition-colors ${
                          isEditing
                            ? 'bg-sky-100 dark:bg-sky-500/20 border-[#0284C7]'
                            : 'bg-sky-50 dark:bg-navy-850 border-sky-200 dark:border-navy-700'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setEditingSizeId(isEditing ? null : s.id)}
                          className="text-left"
                        >
                          <span className="font-extrabold text-[#0F2758] dark:text-white">{s.label}</span>
                          <span className="text-slate-500 dark:text-slate-400 ml-1.5">• {s.caps.join(', ')}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (spoutSizes.length <= 1) {
                              notify('At least 1 spout size must remain');
                              return;
                            }
                            if (editingSizeId === s.id) setEditingSizeId(null);
                            deleteSpoutSize(s.id);
                            notify(`Removed ${s.label}`);
                          }}
                          className="text-rose-500 hover:text-rose-700 p-0.5"
                          aria-label={`Remove ${s.label}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Inline Cap Editor for Selected Existing Size */}
                {editingSizeId && spoutSizes.find((s) => s.id === editingSizeId) && (() => {
                  const target = spoutSizes.find((s) => s.id === editingSizeId);
                  return (
                    <div className="p-3.5 rounded-xl bg-sky-50/80 dark:bg-navy-850 border border-[#0284C7]/35 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-[#0F2758] dark:text-white mr-1">
                        Edit caps for {target.label}:
                      </span>
                      {CAP_TYPE_OPTIONS.map((cap) => {
                        const active = target.caps.includes(cap);
                        return (
                          <button
                            key={cap}
                            type="button"
                            onClick={() => toggleExistingSizeCap(target, cap)}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                              active
                                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                                : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-navy-700'
                            }`}
                          >
                            {cap}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => setEditingSizeId(null)}
                        className="ml-auto text-[11px] font-bold text-[#0284C7] hover:underline"
                      >
                        Done
                      </button>
                    </div>
                  );
                })()}

                <form onSubmit={handleAddSizeSubmit} className="pt-4 border-t border-slate-200 dark:border-navy-700 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Add New Size (mm)</label>
                      <input
                        type="text"
                        value={newSize.id}
                        onChange={(e) => setNewSize((p) => ({ ...p, id: e.target.value }))}
                        placeholder="e.g., 42"
                        className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Nozzle Type / Channel</label>
                      <input
                        type="text"
                        value={newSize.channel}
                        onChange={(e) => setNewSize((p) => ({ ...p, channel: e.target.value }))}
                        placeholder="e.g., Double Channel Nozzle"
                        className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                      />
                    </div>
                    <div className="flex items-end">
                      <button type="submit" className="btn-vibrant w-full py-2 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5">
                        <Plus className="w-4 h-4" />
                        <span>Add Spout Size</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500">Cap Options:</span>
                    {CAP_TYPE_OPTIONS.map((cap) => {
                      const active = newSize.caps.includes(cap);
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => toggleCapOption(cap)}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                            active
                              ? 'bg-[#0284C7] text-white border-[#0284C7]'
                              : 'bg-white dark:bg-navy-850 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-navy-700'
                          }`}
                        >
                          {cap}
                        </button>
                      );
                    })}
                  </div>
                </form>
              </div>

              {/* 2. Industry & Liquid Product Categories */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm space-y-4">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                    Industries &amp; Liquids We Pack ({industryCategories.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Manage product application types shown in the <strong>Pouch Formats &amp; Industries</strong> grid.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {industryCategories.map((cat, idx) => (
                    <div
                      key={`${cat.name}-${idx}`}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#0F2758] dark:text-white truncate">{cat.name}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{cat.desc}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          deleteIndustryCategory(idx);
                          notify(`Removed "${cat.name}"`);
                        }}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15 shrink-0"
                        aria-label="Remove category"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newIndustry.name.trim()) return;
                    addIndustryCategory({
                      name: newIndustry.name.trim(),
                      icon: newIndustry.icon,
                      desc: newIndustry.desc.trim() || 'Custom liquid packaging'
                    });
                    setNewIndustry({ name: '', icon: 'PackageCheck', desc: '' });
                    notify('Added new industry product type');
                  }}
                  className="pt-4 border-t border-slate-200 dark:border-navy-700 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-4">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Type Name</label>
                    <input
                      type="text"
                      value={newIndustry.name}
                      onChange={(e) => setNewIndustry((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g., Dairy & Ghee"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Short Description</label>
                    <input
                      type="text"
                      value={newIndustry.desc}
                      onChange={(e) => setNewIndustry((p) => ({ ...p, desc: e.target.value }))}
                      placeholder="e.g., Milkshakes, lassi, desi ghee"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Icon</label>
                    <select
                      value={newIndustry.icon}
                      onChange={(e) => setNewIndustry((p) => ({ ...p, icon: e.target.value }))}
                      className="w-full px-2.5 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    >
                      {ICON_OPTIONS.map((ic) => (
                        <option key={ic} value={ic}>{ic}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn-primary w-full py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* 3. Gallery Categories & Sample Photos */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm space-y-5">
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                    Showroom Gallery Categories &amp; Samples ({galleryItems.length} photos)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Add or remove filter tabs and sample photos shown in the <strong>Sample Showcase</strong>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {galleryCategories.map((cat) => (
                    <span
                      key={cat}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-500/30"
                    >
                      <span>{cat}</span>
                      {cat !== 'All' && (
                        <button
                          type="button"
                          onClick={() => {
                            deleteGalleryCategory(cat);
                            notify(`Removed category "${cat}"`);
                          }}
                          className="hover:text-rose-600"
                          aria-label={`Remove ${cat}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newGalCat.trim()) return;
                    addGalleryCategory(newGalCat);
                    setNewGalCat('');
                    notify('Gallery category added');
                  }}
                  className="flex flex-col sm:flex-row gap-2 max-w-md"
                >
                  <input
                    type="text"
                    value={newGalCat}
                    onChange={(e) => setNewGalCat(e.target.value)}
                    placeholder="New gallery tab (e.g., Dairy & Oils)"
                    className="flex-1 px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                  />
                  <button type="submit" className="btn-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Tab</span>
                  </button>
                </form>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newGalItem.title.trim()) return;
                    addGalleryItem({
                      ...newGalItem,
                      placement: newGalItem.placement.trim() || 'Custom Spout Weld',
                      desc: newGalItem.desc.trim() || 'Added via BSA Admin Console'
                    });
                    setNewGalItem((p) => ({ ...p, title: '', placement: '', desc: '' }));
                    notify('New sample photo added to showroom gallery');
                  }}
                  className="pt-4 border-t border-slate-200 dark:border-navy-700 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-3">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Sample Title</label>
                    <input
                      type="text"
                      value={newGalItem.title}
                      onChange={(e) => setNewGalItem((p) => ({ ...p, title: e.target.value }))}
                      placeholder="e.g., Custom Cold Brew Pouch"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Category</label>
                    <select
                      value={newGalItem.category}
                      onChange={(e) => setNewGalItem((p) => ({ ...p, category: e.target.value }))}
                      className="w-full px-2 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    >
                      {nonAllCategories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Placement</label>
                    <input
                      type="text"
                      value={newGalItem.placement}
                      onChange={(e) => setNewGalItem((p) => ({ ...p, placement: e.target.value }))}
                      placeholder="Corner Spout"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                    />
                  </div>
                  <div className="sm:col-span-3 flex gap-1.5 items-end">
                    <div className="flex-1 min-w-0">
                      <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300 block mb-1">Image</label>
                      <select
                        value={AVAILABLE_IMAGES.some((i) => i.src === newGalItem.src) ? newGalItem.src : ''}
                        onChange={(e) => e.target.value && setNewGalItem((p) => ({ ...p, src: e.target.value }))}
                        className="w-full px-2 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700"
                      >
                        <option value="">Custom upload</option>
                        {AVAILABLE_IMAGES.map((img) => (
                          <option key={img.src} value={img.src}>{img.label}</option>
                        ))}
                      </select>
                    </div>
                    <label className="px-2.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-[#0284C7] dark:text-sky-300 text-xs font-bold cursor-pointer inline-flex items-center shrink-0" title="Upload photo">
                      <Upload className="w-3.5 h-3.5" />
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setNewGalItem((p) => ({ ...p, src: url })))} />
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <button type="submit" className="btn-vibrant w-full py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Photo</span>
                    </button>
                  </div>
                </form>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                  {galleryItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl overflow-hidden border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-850 flex flex-col justify-between"
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <img src={item.src} alt={item.title} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            deleteGalleryItem(item.id);
                            notify('Gallery photo removed');
                          }}
                          className="absolute top-1.5 right-1.5 p-1 rounded-full bg-rose-600/90 text-white hover:bg-rose-700"
                          aria-label="Delete photo"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="p-2">
                        <div className="text-[10px] font-bold text-[#0284C7] dark:text-sky-400 truncate">{item.category}</div>
                        <div className="text-[11px] font-semibold text-[#0F2758] dark:text-white truncate">{item.title}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* === SECURITY & ADMIN AUTH TAB === */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/30 flex items-start gap-3 text-xs text-emerald-900 dark:text-emerald-200">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <strong className="font-bold">Server-Side Firebase Auth Enabled:</strong> Authentication and database permissions are enforced server-side by <strong>Firebase Authentication</strong> and <strong>Cloud Firestore Security Rules</strong> on project <code>bsa-packaging-web</code>. Only emails listed in the <code>admins</code> collection can sign in, read quotations, or modify live products.
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Change My Password */}
                <form
                  onSubmit={handlePasswordChange}
                  className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-[#0284C7] dark:text-sky-400" />
                    <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                      Change Your Password
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Signed in as <strong>{currentAdmin?.email}</strong> ({currentAdmin?.role})
                  </p>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Current Password</label>
                    <input
                      type="password"
                      required
                      value={pwForm.current}
                      onChange={(e) => setPwForm((p) => ({ ...p, current: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">New Password (min 6 chars)</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.next}
                      onChange={(e) => setPwForm((p) => ({ ...p, next: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Confirm New Password</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.confirm}
                      onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>

                  {pwFeedback.text && (
                    <p className={`text-xs font-semibold ${pwFeedback.type === 'error' ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                      {pwFeedback.text}
                    </p>
                  )}

                  <button type="submit" className="btn-primary w-full py-2.5 rounded-xl text-xs font-bold">
                    Update Password
                  </button>
                </form>

                {/* Add Admin Account */}
                <form
                  onSubmit={handleAddAdmin}
                  className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm space-y-4"
                >
                  <div className="flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-[#F97316]" />
                    <h2 className="font-display text-lg font-extrabold text-[#0F2758] dark:text-white">
                      Add Authorized Admin
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newAdminForm.name}
                        onChange={(e) => setNewAdminForm((p) => ({ ...p, name: e.target.value }))}
                        placeholder="e.g., Sales Manager"
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Role</label>
                      <select
                        value={newAdminForm.role}
                        onChange={(e) => setNewAdminForm((p) => ({ ...p, role: e.target.value }))}
                        className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                      >
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Owner">Owner</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={newAdminForm.email}
                      onChange={(e) => setNewAdminForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="manager@bsapackaging.com"
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Initial Password (min 6 chars)</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={newAdminForm.password}
                      onChange={(e) => setNewAdminForm((p) => ({ ...p, password: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>

                  {adminFeedback.text && (
                    <p
                      className={`text-xs font-semibold ${
                        adminFeedback.type === 'error'
                          ? 'text-rose-600 dark:text-rose-400'
                          : adminFeedback.type === 'warning'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {adminFeedback.text}
                    </p>
                  )}

                  <button type="submit" className="btn-vibrant w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <Plus className="w-4 h-4" />
                    <span>Create Admin Account</span>
                  </button>
                </form>
              </div>

              {/* Authorized Admins Table */}
              <div className="rounded-2xl bg-white dark:bg-navy-900 border border-sky-200/80 dark:border-sky-500/20 shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 dark:border-navy-700">
                  <h3 className="font-display text-base font-extrabold text-[#0F2758] dark:text-white">
                    Authorized Admin Accounts ({admins.length})
                  </h3>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-navy-800">
                  {admins.map((a) => {
                    const isSelf = a.id === currentAdmin?.adminId;
                    return (
                      <div key={a.id} className="px-5 py-3.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
                        <div>
                          <div className="font-bold text-[#0F2758] dark:text-white">
                            {a.name}{' '}
                            <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-[#0284C7] dark:bg-sky-500/20 dark:text-sky-300">
                              {a.role}
                            </span>
                            {isSelf && (
                              <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                                You
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{a.email}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              const res = await resetPasswordByEmail(a.email);
                              if (!res.ok) notify(res.error);
                              else notify(`Password reset email sent to ${a.email}`);
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#0284C7] dark:text-sky-300 border border-sky-200 dark:border-sky-500/30 hover:bg-sky-50 dark:hover:bg-sky-500/15"
                          >
                            Send Reset Link
                          </button>
                          <button
                            type="button"
                            disabled={isSelf || admins.length <= 1}
                            onClick={async () => {
                              const res = await removeAdminAccount(a.id);
                              if (!res.ok) notify(res.error);
                              else notify(`Removed admin ${a.email}`);
                            }}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold text-rose-600 border border-rose-200 dark:border-rose-500/30 hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* === QUOTE DETAILS MODAL === */}
      <AnimatePresence>
        {selectedQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedQuoteId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-2xl max-h-[90vh] rounded-2xl bg-white dark:bg-navy-900 border border-sky-200 dark:border-sky-500/30 shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-gradient-to-r from-[#0F2758] via-[#2563EB] to-[#06B6D4] text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-sky-100 font-semibold">{selectedQuote.id} • {formatDate(selectedQuote.createdAt)}</div>
                  <h3 className="font-display text-lg font-extrabold">{selectedQuote.companyName}</h3>
                </div>
                <button type="button" onClick={() => setSelectedQuoteId(null)} className="p-2 rounded-lg hover:bg-white/15">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850">
                    <div className="text-slate-400 mb-0.5">Contact Person</div>
                    <div className="font-bold text-[#0F2758] dark:text-white">{selectedQuote.fullName}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850">
                    <div className="text-slate-400 mb-0.5">Phone / WhatsApp</div>
                    <div className="font-bold text-[#0F2758] dark:text-white">{selectedQuote.phone}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850">
                    <div className="text-slate-400 mb-0.5">Email</div>
                    <div className="font-bold text-[#0F2758] dark:text-white break-all">{selectedQuote.email || 'Not provided'}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850">
                    <div className="text-slate-400 mb-0.5">Location</div>
                    <div className="font-bold text-[#0F2758] dark:text-white">{selectedQuote.location}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-navy-850 border border-sky-200 dark:border-navy-700 text-xs space-y-1.5">
                  <div><strong>Service:</strong> {selectedQuote.serviceRequired}</div>
                  <div><strong>Spout Type:</strong> {selectedQuote.spoutPreference}</div>
                  <div><strong>Supply Format:</strong> {selectedQuote.supplyFormat}</div>
                  <div><strong>Monthly Volume:</strong> {selectedQuote.approximateQuantity}</div>
                  <div><strong>Physical Samples:</strong> {selectedQuote.requestSamples ? 'YES — Requested Sample Kit' : 'No'}</div>
                </div>

                {selectedQuote.customSpoutSpec && (
                  <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-500/15 border border-orange-200 dark:border-orange-500/30 text-xs space-y-1">
                    <div className="font-bold text-orange-700 dark:text-orange-300 mb-1">Customized Spout Configuration</div>
                    <div><strong>Size:</strong> {selectedQuote.customSpoutSpec.sizeLabel} ({selectedQuote.customSpoutSpec.channel})</div>
                    <div><strong>Cap Type:</strong> {selectedQuote.customSpoutSpec.capType} {selectedQuote.customSpoutSpec.unitOption ? `— ${selectedQuote.customSpoutSpec.unitOption}` : ''}</div>
                    <div><strong>Colors:</strong> Cap: {selectedQuote.customSpoutSpec.capColorName} • Nozzle: {selectedQuote.customSpoutSpec.nozzleColorName}</div>
                  </div>
                )}

                {selectedQuote.message && (
                  <div className="text-xs">
                    <div className="font-bold text-slate-600 dark:text-slate-300 mb-1">Buyer Message</div>
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-200 dark:border-navy-700 whitespace-pre-wrap">
                      {selectedQuote.message}
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">
                    Status
                  </label>
                  <select
                    value={selectedQuote.status}
                    onChange={(e) => {
                      updateQuoteStatus(selectedQuote.id, e.target.value);
                      notify(`Status updated to ${e.target.value}`);
                    }}
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                  >
                    {QUOTE_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 block mb-1">
                    Internal Admin Notes
                  </label>
                  <textarea
                    rows={3}
                    value={selectedQuote.adminNotes || ''}
                    onChange={(e) => updateQuoteNotes(selectedQuote.id, e.target.value)}
                    placeholder="Track follow-ups, pricing quoted, courier tracking..."
                    className="w-full px-3 py-2 rounded-xl text-xs bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                  />
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${formatWhatsAppNumber(selectedQuote.phone)}?text=${encodeURIComponent(`Hello ${selectedQuote.fullName}, regarding your quotation request (${selectedQuote.id}) for ${selectedQuote.serviceRequired} from BSA Packaging.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold inline-flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Reply on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${selectedQuote.phone}`}
                    className="py-2.5 px-4 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-[#0284C7] dark:text-sky-300 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </a>
                  {selectedQuote.email && (
                    <a
                      href={`mailto:${selectedQuote.email}?subject=Quotation ${selectedQuote.id} - BSA Packaging`}
                      className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-navy-850 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === ADD / EDIT PRODUCT MODAL === */}
      <AnimatePresence>
        {productModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setProductModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-xl max-h-[92vh] rounded-2xl bg-white dark:bg-navy-900 border border-sky-200 dark:border-sky-500/30 shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-gradient-to-r from-[#0F2758] via-[#2563EB] to-[#06B6D4] text-white flex items-center justify-between">
                <h3 className="font-display text-lg font-extrabold">
                  {editingProductId ? 'Edit Spout Product' : 'Add New Spout Product'}
                </h3>
                <button type="button" onClick={() => setProductModalOpen(false)} className="p-2 rounded-lg hover:bg-white/15">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g., 28mm Heavy-Flow Spout"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Subtitle Tag</label>
                    <input
                      type="text"
                      value={productForm.tag}
                      onChange={(e) => setProductForm((p) => ({ ...p, tag: e.target.value }))}
                      placeholder="e.g., Direct Supply"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Highlight Pill</label>
                    <input
                      type="text"
                      value={productForm.highlight}
                      onChange={(e) => setProductForm((p) => ({ ...p, highlight: e.target.value }))}
                      placeholder="e.g., Wide-Bore Flow"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Optional Badge</label>
                    <input
                      type="text"
                      value={productForm.featuredBadge}
                      onChange={(e) => setProductForm((p) => ({ ...p, featuredBadge: e.target.value }))}
                      placeholder="e.g., Best Seller"
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Product Image (Preset or Upload)</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={AVAILABLE_IMAGES.some((i) => i.src === productForm.image) ? productForm.image : ''}
                      onChange={(e) => {
                        if (e.target.value) setProductForm((p) => ({ ...p, image: e.target.value }));
                      }}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                    >
                      <option value="">Pick preset photo...</option>
                      {AVAILABLE_IMAGES.map((img) => (
                        <option key={img.src} value={img.src}>{img.label}</option>
                      ))}
                    </select>
                    <label className="px-3.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-[#0284C7] dark:text-sky-300 font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e, (url) => setProductForm((p) => ({ ...p, image: url })))}
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Description</label>
                  <textarea
                    rows={2}
                    value={productForm.description}
                    onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Concise B2B description..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Specs (one per line, `Label: Value`)</label>
                  <textarea
                    rows={3}
                    value={productForm.specsText}
                    onChange={(e) => setProductForm((p) => ({ ...p, specsText: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-200 block mb-1">Applications (comma separated)</label>
                  <input
                    type="text"
                    value={productForm.applicationsText}
                    onChange={(e) => setProductForm((p) => ({ ...p, applicationsText: e.target.value }))}
                    placeholder="Juices, Sauces, Handwash"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-navy-850 border border-slate-300 dark:border-navy-700"
                  />
                </div>

                <div className="pt-2 flex gap-2.5">
                  <button type="submit" className="btn-vibrant flex-1 py-3 rounded-xl text-sm font-bold">
                    {editingProductId ? 'Save Changes' : 'Add to Live Website'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProductModalOpen(false)}
                    className="px-5 py-3 rounded-xl text-sm font-bold bg-slate-100 dark:bg-navy-850 text-slate-700 dark:text-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
