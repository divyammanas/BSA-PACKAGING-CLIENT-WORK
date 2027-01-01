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
  AlertTriangle,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Inbox
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const QUOTE_STATUSES = ['New', 'Contacted', 'Quoted', 'Converted', 'Archived'];

const STATUS_BADGE = {
  New: 'bg-[#EAF3FA] text-[#1870B0] border-[#1870B0]/30 dark:bg-[#1870B0]/20 dark:text-[#38BDF8] dark:border-[#38BDF8]/40',
  Contacted: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  Quoted: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  Converted: 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-[#059669]/20 dark:text-[#34D399] dark:border-[#10B981]/40',
  Archived: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
};

const PIPELINE_COLORS = {
  New: 'from-[#1870B0] to-[#38BDF8]',
  Contacted: 'from-amber-500 to-amber-400',
  Quoted: 'from-indigo-600 to-indigo-400',
  Converted: 'from-[#059669] to-[#10B981]',
  Archived: 'from-slate-500 to-slate-400'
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

// Smooth animated count-up number for KPI cards
function AnimatedCounter({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const target = Number(value) || 0;
    const duration = 550;
    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);
  return <>{display}</>;
}

// Reusable drifting aurora backdrop for Sign-In & Admin Workspace
function AdminAuroraBackdrop({ isDark }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #0A1120 0%, #0F1A2E 45%, #122347 100%)'
            : 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 55%, #EAF3FA 100%)'
        }}
      />
      <div
        className="aurora-blob-a absolute -top-28 -left-24 w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] rounded-full blur-[95px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(24, 112, 176, 0.28) 0%, rgba(18, 35, 71, 0.12) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(24, 112, 176, 0.12) 0%, rgba(234, 243, 250, 0.35) 55%, transparent 75%)'
        }}
      />
      <div
        className="aurora-blob-b absolute top-1/4 -right-24 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full blur-[100px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(24, 112, 176, 0.08) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(24, 112, 176, 0.06) 55%, transparent 75%)'
        }}
      />
      <div
        className="aurora-blob-c absolute -bottom-28 left-1/3 w-[460px] h-[460px] sm:w-[600px] sm:h-[600px] rounded-full blur-[100px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(18, 35, 71, 0.36) 0%, transparent 70%)'
            : 'radial-gradient(circle, rgba(18, 35, 71, 0.06) 0%, transparent 70%)'
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)'
            : 'radial-gradient(rgba(18, 35, 71, 0.10) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />
    </div>
  );
}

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

const cardHover = { y: -4, transition: { type: 'spring', stiffness: 320, damping: 22 } };
const glassPanel = 'bg-white/95 dark:bg-[#132038]/90 backdrop-blur-xl border border-[#E2E8F0] dark:border-[#1E3254] shadow-lg shadow-[#122347]/5';
const inputClass = 'w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0F1A2E] border border-[#CBD5E1] dark:border-[#1E3254] text-[#122347] dark:text-white placeholder-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1870B0]/40 focus:border-[#1870B0] dark:focus:border-[#38BDF8] transition-all';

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
    restoreMissingDefaults,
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

  useEffect(() => {
    if (nonAllCategories.length > 0 && !nonAllCategories.includes(newGalItem.category)) {
      setNewGalItem((p) => ({ ...p, category: nonAllCategories[0] }));
    }
  }, [nonAllCategories, newGalItem.category]);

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
      notify('Welcome back — signed in securely');
    }
  };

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

  const handleSaveProduct = async (e) => {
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

    try {
      if (editingProductId) {
        await updateSpoutType(editingProductId, payload);
        notify('Product updated & synced live');
      } else {
        await addSpoutType(payload);
        notify('New product published live');
      }
      setProductModalOpen(false);
    } catch (err) {
      notify(err?.message || 'Could not save product');
    }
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

  // === AUTHENTICATION LOADING SCREEN ===
  if (authLoading) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 text-white overflow-hidden">
        <AdminAuroraBackdrop isDark={true} />
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 text-center space-y-4"
        >
          <div className="relative w-14 h-14 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-[#1E3254]" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#1870B0] border-r-[#38BDF8] animate-spin" />
          </div>
          <p className="text-sm font-bold text-[#E2E8F0] tracking-wide">
            Verifying Firebase Admin Session...
          </p>
        </motion.div>
      </div>
    );
  }

  // === VIBRANT ANIMATED SIGN-IN SCREEN ===
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
        <AdminAuroraBackdrop isDark={true} />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-md p-[2px] rounded-[26px] bg-gradient-to-br from-[#1870B0] via-[#38BDF8] to-[#122347] shadow-2xl shadow-[#0A1120]/60"
        >
          <div className="rounded-[24px] bg-[#0F1A2E]/95 backdrop-blur-2xl p-7 sm:p-8 text-white">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center mb-6"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotate: -1 }}
                className="bg-white p-3 rounded-2xl shadow-lg shadow-[#122347]/15 mb-4"
              >
                <img src="/assets/bsa-logo.png" alt="BSA Packaging" className="h-12 w-auto object-contain" />
              </motion.div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#1870B0]/20 text-[#E2E8F0] border border-[#1870B0]/30 mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                Authorized Admin Access
              </span>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
                BSA <span className="text-gradient-warm">Admin Studio</span>
              </h1>
              <p className="text-xs text-[#CBD5E1] mt-1">
                Sign in to manage live quotes, products &amp; categories.
              </p>
            </motion.div>

            <form onSubmit={handleLogin} className="space-y-4">
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                <label className="block text-xs font-bold text-[#E2E8F0] mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoComplete="username"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@company.com"
                    autoFocus
                    className="w-full pl-10 pr-3.5 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1870B0]/40 focus:border-[#1870B0] transition-all"
                  />
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <label className="block text-xs font-bold text-[#E2E8F0] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1870B0]/40 focus:border-[#1870B0] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white transition-colors"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </motion.div>

              {lockSeconds > 0 && (
                <div className="p-3 rounded-xl bg-[#1870B0]/20 border border-[#1870B0]/40 text-xs text-[#E2E8F0] flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Login locked temporarily. Retry in <strong>{lockSeconds}s</strong>.</span>
                </div>
              )}

              {(authError || unauthorizedNotice) && lockSeconds === 0 && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-[#7DD3FC] font-semibold bg-[#1870B0]/20 border border-[#38BDF8]/35 px-3 py-2 rounded-xl"
                >
                  {authError || unauthorizedNotice}
                </motion.p>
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
                  className="text-[11px] font-bold text-[#CBD5E1] hover:text-[#38BDF8] transition-colors"
                >
                  Forgot Password?
                </button>
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.015, y: -1 }}
                whileTap={{ scale: 0.98 }}
                disabled={isLoggingIn || lockSeconds > 0}
                className="btn-vibrant w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isLoggingIn ? 'Verifying Credentials...' : 'Sign In to Admin Studio'}</span>
              </motion.button>
            </form>

            <p className="mt-5 text-center text-[11px] text-[#94A3B8]">
              Secured by <strong className="text-[#E2E8F0]">Firebase Authentication</strong> &amp; Cloud Firestore Rules.
            </p>

            <button
              type="button"
              onClick={onBackToSite}
              className="mt-4 w-full py-2 text-xs font-semibold text-[#CBD5E1] hover:text-white inline-flex items-center justify-center gap-1.5 transition-colors"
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

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen relative text-[#122347] dark:text-[#F8FAFC] flex overflow-x-hidden">
      <AdminAuroraBackdrop isDark={isDark} />

      {/* Spring-Animated Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="fixed top-4 right-4 z-[70] px-4 py-3 rounded-2xl bg-gradient-to-r from-[#122347] via-[#1870B0] to-[#38BDF8] text-white text-xs font-bold shadow-2xl shadow-[#0A1120]/30 flex items-center gap-2 border border-white/25"
          >
            <span className="w-5 h-5 rounded-full bg-[#059669]/25 flex items-center justify-center">
              <Check className="w-3.5 h-3.5 text-white" />
            </span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#0A1120]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sleek Glassmorphic Sidebar with Gliding layoutId Active Pill */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-[#0F1A2E] text-[#F8FAFC] border-r border-[#1E3254] flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-1.5 bg-gradient-to-r from-[#1870B0] to-[#38BDF8]" />
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.06, rotate: -2 }} className="bg-white p-1.5 rounded-xl shadow-md">
                <img src="/assets/bsa-logo.png" alt="BSA Packaging" className="h-8 w-auto object-contain" />
              </motion.div>
              <div>
                <div className="font-display text-sm font-extrabold text-white leading-tight flex items-center gap-1">
                  <span>Admin Studio</span>
                </div>
                <div className={`text-[10px] uppercase tracking-wider font-bold flex items-center gap-1.5 mt-0.5 ${cloudStatus === 'error' ? 'text-rose-300' : 'text-[#34D399]'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${cloudStatus === 'error' ? 'bg-[#1870B0]' : 'bg-[#122347]'}`} />
                  {cloudStatus === 'connected' ? 'Firebase Live' : cloudStatus === 'error' ? 'Setup Needed' : 'Connecting...'}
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

          <nav className="p-3 space-y-1.5 relative">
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
                  className={`relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#E2E8F0] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="admin-active-nav"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#1870B0] to-[#38BDF8] shadow-lg shadow-[#122347]/25"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </span>
                  {badge > 0 && (
                    <span className="relative z-10 px-2 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#1870B0] to-[#38BDF8] text-white shadow-sm">
                      {badge}
                    </span>
                  )}
                  {count !== undefined && !badge && (
                    <span className="relative z-10 text-[11px] text-[#CBD5E1] font-bold">{count}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2.5 bg-white/5">
          <div className="flex items-center gap-2.5 px-1">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1870B0] to-[#38BDF8] text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0 shadow">
              {(currentAdmin?.name || 'A')[0].toUpperCase()}
            </div>
            <div className="min-w-0 text-[11px]">
              <div className="font-bold text-white truncate">{currentAdmin?.name}</div>
              <div className="text-[#CBD5E1] truncate">{currentAdmin?.email}</div>
            </div>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBackToSite}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </motion.button>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-rose-300 hover:bg-rose-500/15 hover:text-rose-200 text-xs font-semibold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        {/* Glass Topbar */}
        <header className="sticky top-0 z-30 bg-white/75 dark:bg-[#0F1A2E]/90 backdrop-blur-xl border-b border-white/80 dark:border-[#1E3254] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E3254] bg-white/80 dark:bg-navy-900 text-[#475569] dark:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#122347] dark:text-white leading-tight">
                {activeTab === 'overview' && 'Dashboard Overview'}
                {activeTab === 'quotes' && 'Quotation Requests'}
                {activeTab === 'products' && 'Manage Products'}
                {activeTab === 'types' && 'Product Types & Categories'}
                {activeTab === 'security' && 'Admin Auth & Accounts'}
              </h1>
              <p className="text-[11px] sm:text-xs text-[#475569] dark:text-[#CBD5E1]">
                {todayLabel} • Live synced with BSA Packaging website
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ rotate: 18, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-[#E2E8F0] dark:border-[#1E3254] bg-white/90 dark:bg-navy-900/90 text-[#1870B0] dark:text-[#38BDF8] shadow-sm"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={async () => {
                try {
                  const count = await restoreMissingDefaults();
                  notify(
                    count > 0
                      ? `Restored ${count} missing default item${count === 1 ? '' : 's'} (kept your edits!)`
                      : 'All default items are already present'
                  );
                } catch (err) {
                  notify(err?.message || 'Could not restore defaults');
                }
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-[#E2E8F0] dark:border-[#10B981]/30 bg-[#F1F5F9] dark:bg-[#1870B0]/15 hover:border-[#E2E8F0] text-[#475569] dark:text-[#CBD5E1] shadow-sm transition-colors"
              title="Restores missing default products like Flip-Top Spouts without overwriting your edited photos"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Restore Missing</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={async () => {
                if (!window.confirm('Reset ALL products, caps, industries & gallery back to original defaults? Your edited photos will be replaced (quotes stay safe).')) return;
                try {
                  await resetCatalogToDefaults();
                  notify('Full catalog reset to original defaults');
                } catch (err) {
                  notify(err?.message || 'Could not reset catalog');
                }
              }}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border border-[#E2E8F0] dark:border-[#1E3254] bg-white/90 dark:bg-navy-900/90 hover:border-[#1870B0] text-[#122347] dark:text-[#CBD5E1] shadow-sm transition-colors"
              title="Full reset back to siteData defaults"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#1870B0] dark:text-[#38BDF8]" />
              <span>Reset All</span>
            </motion.button>
          </div>
        </header>

        {/* Smoothly Animated Workspace */}
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {cloudStatus === 'error' && cloudError && (
            <div className="mb-5 p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/15 border border-amber-300 dark:border-amber-500/40 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200 shadow-sm">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#1870B0] dark:text-[#38BDF8]" />
              <div>
                <strong className="font-bold">Cloud Firestore Status:</strong> {cloudError}
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {/* === OVERVIEW TAB === */}
              {activeTab === 'overview' && (
                <>
                  {/* Vibrant Welcome Hero Banner */}
                  <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#0F1A2E] via-[#122347] to-[#1870B0] text-white shadow-xl shadow-[#122347]/15">
                    <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#38BDF8]/25 blur-[60px] pointer-events-none" />
                    <div className="absolute left-1/3 -bottom-16 w-60 h-60 rounded-full bg-[#38BDF8]/20 blur-[60px] pointer-events-none" />
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold uppercase tracking-wider text-[#7DD3FC] mb-3">
                          <Sparkles className="w-3.5 h-3.5" />
                          Welcome Back, {currentAdmin?.name?.split(' ')[0] || 'Admin'}
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                          Your Live Command Center
                        </h2>
                        <p className="text-xs sm:text-sm text-[#E2E8F0] mt-1.5 max-w-xl">
                          Track incoming B2B bulk inquiries, manage spout products, and customize sizes — every change reflects immediately on the main website.
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2.5 shrink-0">
                        <motion.button
                          type="button"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setActiveTab('quotes')}
                          className="btn-vibrant px-5 py-3 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                        >
                          <Inbox className="w-4 h-4" />
                          <span>Review Quotes ({newQuotesCount})</span>
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => {
                            setActiveTab('products');
                            openAddProduct();
                          }}
                          className="px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/15 hover:bg-white/25 border border-white/30 text-white backdrop-blur-sm inline-flex items-center gap-2 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add Product</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Animated KPI Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Total Quotations', value: quotes.length, sub: `${newQuotesCount} awaiting reply`, bar: 'from-[#1870B0] to-[#38BDF8]', iconBg: 'from-[#1870B0] to-[#38BDF8]', text: 'text-[#1870B0] dark:text-[#38BDF8]', Icon: FileText },
                      { label: 'New Inquiries', value: newQuotesCount, sub: 'Needs action', bar: 'from-[#1870B0] to-[#38BDF8]', iconBg: 'from-[#1870B0] to-[#38BDF8]', text: 'text-[#1870B0] dark:text-[#38BDF8]', Icon: Clock },
                      { label: 'Live Products', value: spoutTypes.length + specialtyCaps.length, sub: `${spoutTypes.length} main • ${specialtyCaps.length} specialty`, bar: 'from-[#122347] to-[#1870B0]', iconBg: 'from-[#122347] to-[#1870B0]', text: 'text-[#475569] dark:text-[#CBD5E1]', Icon: Package },
                      { label: 'Converted Orders', value: convertedCount, sub: `${spoutSizes.length} mm sizes active`, bar: 'from-[#122347] to-[#38BDF8]', iconBg: 'from-[#122347] to-[#38BDF8]', text: 'text-[#475569] dark:text-[#38BDF8]', Icon: TrendingUp }
                    ].map((kpi, idx) => (
                      <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.06, duration: 0.35 }}
                        whileHover={cardHover}
                        className={`relative overflow-hidden p-5 rounded-2xl ${glassPanel}`}
                      >
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${kpi.bar}`} />
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] uppercase tracking-wider">
                            {kpi.label}
                          </div>
                          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.iconBg} text-white flex items-center justify-center shrink-0 shadow-md`}>
                            <kpi.Icon className="w-4 h-4" />
                          </div>
                        </div>
                        <div className={`font-display text-3xl sm:text-4xl font-extrabold mt-2 ${kpi.text}`}>
                          <AnimatedCounter value={kpi.value} />
                        </div>
                        <div className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1 font-medium">
                          {kpi.sub}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated Quotation Pipeline Breakdown Bar */}
                  <div className={`p-5 sm:p-6 rounded-2xl ${glassPanel}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display text-base font-extrabold text-[#122347] dark:text-white">
                          Inquiry Pipeline Breakdown
                        </h3>
                        <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                          Real-time status distribution across all {quotes.length} inquiries
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('types')}
                        className="text-xs font-bold text-[#1870B0] dark:text-[#38BDF8] hover:underline"
                      >
                        Manage Product Types →
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      {QUOTE_STATUSES.map((st) => {
                        const count = quotes.filter((q) => q.status === st).length;
                        const pct = quotes.length > 0 ? Math.round((count / quotes.length) * 100) : 0;
                        return (
                          <div key={st} className="p-3 rounded-xl bg-white/75 dark:bg-navy-850/75 border border-[#E2E8F0] dark:border-[#1E3254]">
                            <div className="flex items-center justify-between text-xs mb-1.5">
                              <span className="font-bold text-[#122347] dark:text-white">{st}</span>
                              <span className="font-extrabold text-[#475569] dark:text-[#CBD5E1]">{count}</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-[#F1F5F9] dark:bg-[#132038] overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className={`h-full rounded-full bg-gradient-to-r ${PIPELINE_COLORS[st]}`}
                              />
                            </div>
                            <div className="text-[10px] text-[#475569] dark:text-[#CBD5E1] mt-1">{pct}% of total</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent Quotes Preview */}
                  <div className={`rounded-2xl overflow-hidden ${glassPanel}`}>
                    <div className="px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-between">
                      <h2 className="font-display text-base font-extrabold text-[#122347] dark:text-white">
                        Recent Quotation Requests
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('quotes')}
                        className="text-xs font-bold text-[#1870B0] dark:text-[#38BDF8] hover:underline"
                      >
                        View All ({quotes.length}) →
                      </button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#F1F5F9]/60 dark:bg-navy-850/80 text-[#475569] dark:text-[#CBD5E1] uppercase text-[11px]">
                          <tr>
                            <th className="px-5 py-3">Buyer / Company</th>
                            <th className="px-4 py-3">Service</th>
                            <th className="px-4 py-3">Volume</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]/70 dark:divide-navy-800">
                          {quotes.slice(0, 5).map((q) => (
                            <tr key={q.id} className="hover:bg-[#F1F5F9]/70 dark:hover:bg-[#EAF3FA] transition-colors">
                              <td className="px-5 py-3.5">
                                <div className="font-bold text-[#122347] dark:text-white">{q.companyName}</div>
                                <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                                  {q.fullName} • {q.location}
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-[#475569] dark:text-[#CBD5E1] text-xs">
                                {q.serviceRequired}
                              </td>
                              <td className="px-4 py-3.5 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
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
                                  className="px-3 py-1 rounded-full bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] text-xs font-bold hover:bg-[#125A8F] transition-colors"
                                >
                                  Open
                                </button>
                              </td>
                            </tr>
                          ))}
                          {quotes.length === 0 && (
                            <tr>
                              <td colSpan={5} className="px-5 py-12 text-center text-[#475569] dark:text-[#CBD5E1] text-sm">
                                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-[#1870B0] opacity-70" />
                                No quotation requests yet. Submit the quote form on the main website to watch it appear here live!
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
                      <Search className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={quoteSearch}
                        onChange={(e) => setQuoteSearch(e.target.value)}
                        placeholder="Search company, name, phone, city, ID..."
                        className={`${inputClass} pl-10 text-sm`}
                      />
                    </div>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleExportCsv}
                      className="btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </motion.button>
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
                          className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                            active
                              ? 'bg-gradient-to-r from-[#1870B0] to-[#38BDF8] text-white border-transparent shadow-md shadow-[#122347]/20'
                              : 'bg-white/80 dark:bg-navy-900/80 text-[#475569] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-[#1E3254] hover:border-[#1870B0]'
                          }`}
                        >
                          {st} ({count})
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-3">
                    {filteredQuotes.map((q, idx) => (
                      <motion.div
                        key={q.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        whileHover={{ y: -2 }}
                        className={`relative overflow-hidden p-4 sm:p-5 rounded-2xl ${glassPanel} flex flex-col lg:flex-row lg:items-center justify-between gap-4`}
                      >
                        <div className={`absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b ${PIPELINE_COLORS[q.status] || PIPELINE_COLORS.New}`} />
                        <div className="space-y-1.5 min-w-0 pl-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1]">{q.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_BADGE[q.status] || STATUS_BADGE.New}`}>
                              {q.status}
                            </span>
                            {q.requestSamples && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F9] text-[#475569] dark:bg-[#1870B0]/20 dark:text-[#CBD5E1]">
                                Samples Requested
                              </span>
                            )}
                            {q.customSpoutSpec && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F9] text-[#1870B0] dark:bg-[#1870B0]/20 dark:text-[#38BDF8]">
                                Custom: {q.customSpoutSpec.sizeLabel} {q.customSpoutSpec.capType}
                              </span>
                            )}
                          </div>
                          <div className="font-display text-base font-extrabold text-[#122347] dark:text-white">
                            {q.companyName} <span className="font-medium text-sm text-[#475569] dark:text-[#CBD5E1]">• {q.fullName}</span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
                            <span>{q.location}</span>
                            <span>• {q.phone}</span>
                            <span>• {q.serviceRequired}</span>
                            <span className="font-bold text-[#1870B0] dark:text-[#38BDF8]">• {q.approximateQuantity}</span>
                          </div>
                          <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{formatDate(q.createdAt)}</div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <select
                            value={q.status}
                            onChange={(e) => {
                              updateQuoteStatus(q.id, e.target.value);
                              notify(`Status updated to ${e.target.value}`);
                            }}
                            className="px-3 py-2 rounded-xl text-xs font-bold bg-white/90 dark:bg-navy-850 border border-[#E2E8F0] dark:border-[#1E3254]"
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
                            className="p-2 rounded-xl border border-[#1870B0] dark:border-[#1E3254] text-[#1870B0] hover:bg-[#F1F5F9] dark:hover:bg-[#1870B0]/15"
                            aria-label="Delete quote"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                    {filteredQuotes.length === 0 && (
                      <div className={`p-12 text-center rounded-2xl ${glassPanel} text-sm text-[#475569] dark:text-[#CBD5E1]`}>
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
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white">
                          Main Spout Products ({spoutTypes.length})
                        </h2>
                        <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                          Synced live with <strong>Spouts &amp; Supply Configurations</strong> and the <strong>Quote Form</strong> dropdown.
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={openAddProduct}
                        className="btn-vibrant px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add Spout Product</span>
                      </motion.button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {spoutTypes.map((prod, idx) => (
                        <motion.div
                          key={prod.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          whileHover={cardHover}
                          className={`rounded-2xl overflow-hidden flex flex-col justify-between group ${glassPanel}`}
                        >
                          <div className={`h-1 bg-gradient-to-r ${idx % 2 === 0 ? 'from-[#1870B0] to-[#38BDF8]' : 'from-[#1870B0] to-[#38BDF8]'}`} />
                          <div>
                            <div className="aspect-[4/3] bg-[#F1F5F9] dark:bg-navy-850 overflow-hidden relative">
                              <img
                                src={prod.image}
                                alt={prod.name}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#122347] shadow-md">
                                {prod.highlight}
                              </span>
                            </div>
                            <div className="p-4">
                              <div className="text-[11px] font-bold text-[#1870B0] dark:text-[#38BDF8]">{prod.tag}</div>
                              <h3 className="font-display text-base font-extrabold text-[#122347] dark:text-white mt-0.5">
                                {prod.name}
                              </h3>
                              <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mt-1 line-clamp-2">
                                {prod.description}
                              </p>
                            </div>
                          </div>
                          <div className="p-4 pt-0 flex gap-2">
                            <button
                              type="button"
                              onClick={() => openEditProduct(prod)}
                              className="flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#1E3254] hover:bg-[#F1F5F9] inline-flex items-center justify-center gap-1.5 transition-colors"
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
                              className="py-2 px-3 rounded-xl text-xs font-bold bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#38BDF8] border border-[#1870B0] dark:border-[#1E3254] hover:bg-[#F1F5F9] inline-flex items-center justify-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Specialty Caps */}
                  <div className="pt-6 border-t border-[#E2E8F0]/60 dark:border-[#1E3254]">
                    <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white mb-1">
                      Specialty Caps &amp; Hardware ({specialtyCaps.length})
                    </h2>
                    <p className="text-xs text-[#475569] dark:text-[#CBD5E1] mb-4">
                      Displayed below the main spout cards on the website.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                      {specialtyCaps.map((cap) => (
                        <motion.div
                          key={cap.id}
                          whileHover={cardHover}
                          className={`p-4 rounded-2xl flex items-center justify-between gap-3 ${glassPanel}`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={cap.image}
                              alt={cap.name}
                              className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#E2E8F0] dark:border-navy-700"
                            />
                            <div className="min-w-0">
                              <div className="text-[11px] font-bold text-[#1870B0] dark:text-[#38BDF8]">{cap.tag}</div>
                              <div className="font-bold text-sm text-[#122347] dark:text-white truncate">{cap.name}</div>
                              <div className="text-xs text-[#475569] dark:text-[#CBD5E1] line-clamp-1">{cap.desc}</div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              deleteSpecialtyCap(cap.id);
                              notify('Specialty hardware removed');
                            }}
                            className="p-2 rounded-xl text-[#1870B0] hover:bg-[#F1F5F9] dark:hover:bg-[#1870B0]/15 shrink-0"
                            aria-label="Remove specialty cap"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </motion.div>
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
                      className={`p-5 rounded-2xl ${glassPanel} grid grid-cols-1 md:grid-cols-12 gap-3 items-end`}
                    >
                      <div className="md:col-span-3">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Cap / Hardware Name</label>
                        <input
                          type="text"
                          value={newCap.name}
                          onChange={(e) => setNewCap((p) => ({ ...p, name: e.target.value }))}
                          placeholder="e.g., NRV Silicone Valve"
                          className={`${inputClass} text-xs py-2`}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Tag</label>
                        <input
                          type="text"
                          value={newCap.tag}
                          onChange={(e) => setNewCap((p) => ({ ...p, tag: e.target.value }))}
                          placeholder="Anti-Leak"
                          className={`${inputClass} text-xs py-2`}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Description</label>
                        <input
                          type="text"
                          value={newCap.desc}
                          onChange={(e) => setNewCap((p) => ({ ...p, desc: e.target.value }))}
                          placeholder="One-way liquid control..."
                          className={`${inputClass} text-xs py-2`}
                        />
                      </div>
                      <div className="md:col-span-3 flex gap-1.5 items-end">
                        <div className="flex-1 min-w-0">
                          <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Photo</label>
                          <select
                            value={AVAILABLE_IMAGES.some((i) => i.src === newCap.image) ? newCap.image : ''}
                            onChange={(e) => e.target.value && setNewCap((p) => ({ ...p, image: e.target.value }))}
                            className={`${inputClass} text-xs py-2`}
                          >
                            <option value="">Custom upload</option>
                            {AVAILABLE_IMAGES.map((img) => (
                              <option key={img.src} value={img.src}>{img.label}</option>
                            ))}
                          </select>
                        </div>
                        <label className="px-2.5 py-2.5 rounded-xl bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] text-xs font-bold cursor-pointer inline-flex items-center shrink-0" title="Upload photo">
                          <Upload className="w-3.5 h-3.5" />
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setNewCap((p) => ({ ...p, image: url })))} />
                        </label>
                      </div>
                      <div className="md:col-span-2">
                        <button type="submit" className="btn-primary w-full py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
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
                  <div className={`p-5 sm:p-6 rounded-2xl space-y-4 ${glassPanel}`}>
                    <div>
                      <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white">
                        Spout Customizer Sizes ({spoutSizes.length})
                      </h2>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                        Click any size pill to toggle its cap types, or add/remove mm diameters live.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {spoutSizes.map((s) => {
                        const isEditing = editingSizeId === s.id;
                        return (
                          <motion.div
                            key={s.id}
                            whileHover={{ scale: 1.03 }}
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs transition-colors ${
                              isEditing
                                ? 'bg-[#F1F5F9] dark:bg-[#132038]/25 border-[#1870B0] shadow-sm'
                                : 'bg-white/80 dark:bg-navy-850/80 border-[#E2E8F0] dark:border-[#1E3254]'
                            }`}
                          >
                            <button type="button" onClick={() => setEditingSizeId(isEditing ? null : s.id)} className="text-left">
                              <span className="font-extrabold text-[#122347] dark:text-white">{s.label}</span>
                              <span className="text-[#475569] dark:text-[#CBD5E1] ml-1.5">• {s.caps.join(', ')}</span>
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
                              className="text-[#1870B0] hover:text-[#1870B0] p-0.5"
                              aria-label={`Remove ${s.label}`}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>

                    {editingSizeId && spoutSizes.find((s) => s.id === editingSizeId) && (() => {
                      const target = spoutSizes.find((s) => s.id === editingSizeId);
                      return (
                        <div className="p-3.5 rounded-xl bg-[#F1F5F9] dark:bg-navy-850 border border-[#1870B0]/40 flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-[#122347] dark:text-white mr-1">Edit caps for {target.label}:</span>
                          {CAP_TYPE_OPTIONS.map((cap) => {
                            const active = target.caps.includes(cap);
                            return (
                              <button
                                key={cap}
                                type="button"
                                onClick={() => toggleExistingSizeCap(target, cap)}
                                className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                                  active
                                    ? 'bg-gradient-to-r from-[#1870B0] to-[#38BDF8] text-white border-transparent'
                                    : 'bg-white dark:bg-navy-900 text-[#475569] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-navy-700'
                                }`}
                              >
                                {cap}
                              </button>
                            );
                          })}
                          <button type="button" onClick={() => setEditingSizeId(null)} className="ml-auto text-[11px] font-bold text-[#1870B0] hover:underline">
                            Done
                          </button>
                        </div>
                      );
                    })()}

                    <form onSubmit={handleAddSizeSubmit} className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Add New Size (mm)</label>
                          <input type="text" value={newSize.id} onChange={(e) => setNewSize((p) => ({ ...p, id: e.target.value }))} placeholder="e.g., 42" className={`${inputClass} text-xs py-2`} />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Nozzle Type / Channel</label>
                          <input type="text" value={newSize.channel} onChange={(e) => setNewSize((p) => ({ ...p, channel: e.target.value }))} placeholder="e.g., Double Channel Nozzle" className={`${inputClass} text-xs py-2`} />
                        </div>
                        <div className="flex items-end">
                          <button type="submit" className="btn-vibrant w-full py-2.5 px-4 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5">
                            <Plus className="w-4 h-4" />
                            <span>Add Spout Size</span>
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1]">Cap Options:</span>
                        {CAP_TYPE_OPTIONS.map((cap) => {
                          const active = newSize.caps.includes(cap);
                          return (
                            <button
                              key={cap}
                              type="button"
                              onClick={() => toggleCapOption(cap)}
                              className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                                active ? 'bg-[#1870B0] text-[#122347] border-[#1870B0]' : 'bg-white dark:bg-navy-850 text-[#475569] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-navy-700'
                              }`}
                            >
                              {cap}
                            </button>
                          );
                        })}
                      </div>
                    </form>
                  </div>

                  {/* Industries */}
                  <div className={`p-5 sm:p-6 rounded-2xl space-y-4 ${glassPanel}`}>
                    <div>
                      <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white">
                        Industries &amp; Liquids We Pack ({industryCategories.length})
                      </h2>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                        Manage product application types shown in <strong>Pouch Formats &amp; Industries</strong>.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {industryCategories.map((cat, idx) => (
                        <motion.div
                          key={`${cat.name}-${idx}`}
                          whileHover={{ y: -2 }}
                          className="p-3.5 rounded-xl bg-white/80 dark:bg-navy-850/80 border border-[#E2E8F0]/80 dark:border-[#1E3254] flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-[#122347] dark:text-white truncate">{cat.name}</div>
                            <div className="text-xs text-[#475569] dark:text-[#CBD5E1] truncate">{cat.desc}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              deleteIndustryCategory(idx);
                              notify(`Removed "${cat.name}"`);
                            }}
                            className="p-1.5 rounded-lg text-[#1870B0] hover:bg-[#F1F5F9] dark:hover:bg-[#1870B0]/15 shrink-0"
                            aria-label="Remove category"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </motion.div>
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
                      className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                    >
                      <div className="sm:col-span-4">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Type Name</label>
                        <input type="text" value={newIndustry.name} onChange={(e) => setNewIndustry((p) => ({ ...p, name: e.target.value }))} placeholder="e.g., Dairy & Ghee" className={`${inputClass} text-xs py-2`} />
                      </div>
                      <div className="sm:col-span-4">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Short Description</label>
                        <input type="text" value={newIndustry.desc} onChange={(e) => setNewIndustry((p) => ({ ...p, desc: e.target.value }))} placeholder="e.g., Milkshakes, lassi, desi ghee" className={`${inputClass} text-xs py-2`} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Icon</label>
                        <select value={newIndustry.icon} onChange={(e) => setNewIndustry((p) => ({ ...p, icon: e.target.value }))} className={`${inputClass} text-xs py-2`}>
                          {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <button type="submit" className="btn-primary w-full py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Gallery */}
                  <div className={`p-5 sm:p-6 rounded-2xl space-y-5 ${glassPanel}`}>
                    <div>
                      <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white">
                        Showroom Gallery Categories &amp; Samples ({galleryItems.length} photos)
                      </h2>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                        Add or remove filter tabs and sample photos shown in the <strong>Sample Showcase</strong>.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {galleryCategories.map((cat) => (
                        <span key={cat} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#1E3254]">
                          <span>{cat}</span>
                          {cat !== 'All' && (
                            <button type="button" onClick={() => { deleteGalleryCategory(cat); notify(`Removed category "${cat}"`); }} className="hover:text-[#1870B0]" aria-label={`Remove ${cat}`}>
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
                      <input type="text" value={newGalCat} onChange={(e) => setNewGalCat(e.target.value)} placeholder="New gallery tab (e.g., Dairy & Oils)" className={`${inputClass} flex-1 text-xs py-2`} />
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
                          desc: newGalItem.desc.trim() || 'Added via BSA Admin Studio'
                        });
                        setNewGalItem((p) => ({ ...p, title: '', placement: '', desc: '' }));
                        notify('New sample photo added to gallery');
                      }}
                      className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                    >
                      <div className="sm:col-span-3">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Sample Title</label>
                        <input type="text" value={newGalItem.title} onChange={(e) => setNewGalItem((p) => ({ ...p, title: e.target.value }))} placeholder="e.g., Custom Cold Brew Pouch" className={`${inputClass} text-xs py-2`} />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Category</label>
                        <select value={newGalItem.category} onChange={(e) => setNewGalItem((p) => ({ ...p, category: e.target.value }))} className={`${inputClass} text-xs py-2`}>
                          {nonAllCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Placement</label>
                        <input type="text" value={newGalItem.placement} onChange={(e) => setNewGalItem((p) => ({ ...p, placement: e.target.value }))} placeholder="Corner Spout" className={`${inputClass} text-xs py-2`} />
                      </div>
                      <div className="sm:col-span-3 flex gap-1.5 items-end">
                        <div className="flex-1 min-w-0">
                          <label className="text-[11px] font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Image</label>
                          <select
                            value={AVAILABLE_IMAGES.some((i) => i.src === newGalItem.src) ? newGalItem.src : ''}
                            onChange={(e) => e.target.value && setNewGalItem((p) => ({ ...p, src: e.target.value }))}
                            className={`${inputClass} text-xs py-2`}
                          >
                            <option value="">Custom upload</option>
                            {AVAILABLE_IMAGES.map((img) => <option key={img.src} value={img.src}>{img.label}</option>)}
                          </select>
                        </div>
                        <label className="px-2.5 py-2.5 rounded-xl bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] text-xs font-bold cursor-pointer inline-flex items-center shrink-0" title="Upload photo">
                          <Upload className="w-3.5 h-3.5" />
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setNewGalItem((p) => ({ ...p, src: url })))} />
                        </label>
                      </div>
                      <div className="sm:col-span-2">
                        <button type="submit" className="btn-vibrant w-full py-2.5 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1">
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Photo</span>
                        </button>
                      </div>
                    </form>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                      {galleryItems.map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ y: -3, scale: 1.02 }}
                          className="rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#1E3254] bg-white dark:bg-navy-850 flex flex-col justify-between group shadow-sm"
                        >
                          <div className="aspect-square relative overflow-hidden">
                            <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            <button
                              type="button"
                              onClick={() => {
                                deleteGalleryItem(item.id);
                                notify('Gallery photo removed');
                              }}
                              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-[#1870B0]/90 text-white hover:bg-[#125A8F] shadow"
                              aria-label="Delete photo"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          <div className="p-2">
                            <div className="text-[10px] font-bold text-[#1870B0] dark:text-[#38BDF8] truncate">{item.category}</div>
                            <div className="text-[11px] font-semibold text-[#122347] dark:text-white truncate">{item.title}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* === SECURITY & ADMIN AUTH TAB === */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <div className="p-4 rounded-2xl bg-[#EAF3FA] dark:bg-[#1870B0]/20 border border-[#E2E8F0] dark:border-[#E2E8F0]/35 flex items-start gap-3 text-xs text-[#475569] dark:text-[#CBD5E1] shadow-sm">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#475569] dark:text-[#CBD5E1]" />
                    <div>
                      <strong className="font-bold">Server-Side Firebase Auth Enabled:</strong> Protected by <strong>Firebase Authentication</strong> &amp; <strong>Cloud Firestore Security Rules</strong> on project <code>bsa-packaging-web</code>.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <form onSubmit={handlePasswordChange} className={`p-6 rounded-2xl space-y-4 ${glassPanel}`}>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1870B0] to-[#38BDF8] text-white flex items-center justify-center shadow">
                          <KeyRound className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white leading-tight">
                            Change Your Password
                          </h2>
                          <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                            Changes only <strong>{currentAdmin?.email}</strong>
                          </p>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Current Password</label>
                        <input type="password" required value={pwForm.current} onChange={(e) => setPwForm((p) => ({ ...p, current: e.target.value }))} className={`${inputClass} text-xs`} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">New Password (min 6 chars)</label>
                        <input type="password" required minLength={6} value={pwForm.next} onChange={(e) => setPwForm((p) => ({ ...p, next: e.target.value }))} className={`${inputClass} text-xs`} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Confirm New Password</label>
                        <input type="password" required minLength={6} value={pwForm.confirm} onChange={(e) => setPwForm((p) => ({ ...p, confirm: e.target.value }))} className={`${inputClass} text-xs`} />
                      </div>
                      {pwFeedback.text && (
                        <p className={`text-xs font-semibold ${pwFeedback.type === 'error' ? 'text-[#1870B0] dark:text-[#38BDF8]' : 'text-[#475569] dark:text-[#CBD5E1]'}`}>
                          {pwFeedback.text}
                        </p>
                      )}
                      <button type="submit" className="btn-primary w-full py-2.5 rounded-xl text-xs font-bold">
                        Update My Password
                      </button>
                    </form>

                    <form onSubmit={handleAddAdmin} className={`p-6 rounded-2xl space-y-4 ${glassPanel}`}>
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1870B0] to-[#38BDF8] text-white flex items-center justify-center shadow">
                          <UserPlus className="w-4 h-4" />
                        </div>
                        <div>
                          <h2 className="font-display text-lg font-extrabold text-[#122347] dark:text-white leading-tight">
                            Add Authorized Admin
                          </h2>
                          <p className="text-[11px] text-[#475569] dark:text-[#CBD5E1]">
                            Creates Firebase Auth login + Firestore access
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Full Name</label>
                          <input type="text" required value={newAdminForm.name} onChange={(e) => setNewAdminForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g., Sales Manager" className={`${inputClass} text-xs`} />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Role</label>
                          <select value={newAdminForm.role} onChange={(e) => setNewAdminForm((p) => ({ ...p, role: e.target.value }))} className={`${inputClass} text-xs`}>
                            <option value="Admin">Admin</option>
                            <option value="Manager">Manager</option>
                            <option value="Owner">Owner</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Email</label>
                        <input type="email" required value={newAdminForm.email} onChange={(e) => setNewAdminForm((p) => ({ ...p, email: e.target.value }))} placeholder="manager@bsapackaging.com" className={`${inputClass} text-xs`} />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Initial Password (min 6 chars)</label>
                        <input type="password" required minLength={6} value={newAdminForm.password} onChange={(e) => setNewAdminForm((p) => ({ ...p, password: e.target.value }))} className={`${inputClass} text-xs`} />
                      </div>
                      {adminFeedback.text && (
                        <p className={`text-xs font-semibold ${adminFeedback.type === 'error' ? 'text-[#1870B0] dark:text-[#38BDF8]' : adminFeedback.type === 'warning' ? 'text-[#1870B0] dark:text-[#38BDF8]' : 'text-[#475569] dark:text-[#CBD5E1]'}`}>
                          {adminFeedback.text}
                        </p>
                      )}
                      <button type="submit" className="btn-vibrant w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5">
                        <Plus className="w-4 h-4" />
                        <span>Create Admin Account</span>
                      </button>
                    </form>
                  </div>

                  <div className={`rounded-2xl overflow-hidden ${glassPanel}`}>
                    <div className="px-5 py-4 border-b border-[#E2E8F0] dark:border-[#1E3254]">
                      <h3 className="font-display text-base font-extrabold text-[#122347] dark:text-white">
                        Authorized Admin Accounts ({admins.length})
                      </h3>
                    </div>
                    <div className="divide-y divide-[#E2E8F0] dark:divide-navy-800">
                      {admins.map((a) => {
                        const isSelf = a.id === currentAdmin?.adminId;
                        return (
                          <div key={a.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm hover:bg-[#F1F5F9]/50 dark:hover:bg-[#EAF3FA] transition-colors">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1870B0] to-[#38BDF8] text-white font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                                {(a.name || a.email || 'A')[0].toUpperCase()}
                              </div>
                              <div>
                                <div className="font-bold text-[#122347] dark:text-white">
                                  {a.name}{' '}
                                  <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F9] text-[#1870B0] dark:bg-[#1870B0]/20 dark:text-[#CBD5E1]">
                                    {a.role}
                                  </span>
                                  {isSelf && (
                                    <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F1F5F9] text-[#475569] dark:bg-[#1870B0]/20 dark:text-[#CBD5E1]">
                                      You
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">{a.email}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={async () => {
                                  const res = await resetPasswordByEmail(a.email);
                                  if (!res.ok) notify(res.error);
                                  else notify(`Password reset email sent to ${a.email}`);
                                }}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#1870B0] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#1E3254] hover:bg-[#F1F5F9] dark:hover:bg-[#EAF3FA] transition-colors"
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
                                className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#1870B0] border border-[#1870B0] dark:border-[#1E3254] hover:bg-[#F1F5F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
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
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* === QUOTE DETAILS MODAL === */}
      <AnimatePresence>
        {selectedQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F1A2E]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedQuoteId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="w-full max-w-2xl max-h-[90vh] rounded-2xl bg-white dark:bg-navy-900 border border-[#E2E8F0] dark:border-[#1E3254] shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-gradient-to-r from-[#122347] via-[#1870B0] to-[#38BDF8] text-white flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-semibold">{selectedQuote.id} • {formatDate(selectedQuote.createdAt)}</div>
                  <h3 className="font-display text-lg font-extrabold">{selectedQuote.companyName}</h3>
                </div>
                <button type="button" onClick={() => setSelectedQuoteId(null)} className="p-2 rounded-lg hover:bg-white/15">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-navy-850"><div className="text-[#64748B] dark:text-[#94A3B8] mb-0.5">Contact Person</div><div className="font-bold text-[#122347] dark:text-white">{selectedQuote.fullName}</div></div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-navy-850"><div className="text-[#64748B] dark:text-[#94A3B8] mb-0.5">Phone / WhatsApp</div><div className="font-bold text-[#122347] dark:text-white">{selectedQuote.phone}</div></div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-navy-850"><div className="text-[#64748B] dark:text-[#94A3B8] mb-0.5">Email</div><div className="font-bold text-[#122347] dark:text-white break-all">{selectedQuote.email || 'Not provided'}</div></div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-navy-850"><div className="text-[#64748B] dark:text-[#94A3B8] mb-0.5">Location</div><div className="font-bold text-[#122347] dark:text-white">{selectedQuote.location}</div></div>
                </div>
                <div className="p-4 rounded-xl bg-[#F1F5F9] dark:bg-navy-850 border border-[#E2E8F0] dark:border-navy-700 text-xs space-y-1.5">
                  <div><strong>Service:</strong> {selectedQuote.serviceRequired}</div>
                  <div><strong>Spout Type:</strong> {selectedQuote.spoutPreference}</div>
                  <div><strong>Supply Format:</strong> {selectedQuote.supplyFormat}</div>
                  <div><strong>Monthly Volume:</strong> {selectedQuote.approximateQuantity}</div>
                  <div><strong>Physical Samples:</strong> {selectedQuote.requestSamples ? 'YES — Requested Sample Kit' : 'No'}</div>
                </div>
                {selectedQuote.customSpoutSpec && (
                  <div className="p-4 rounded-xl bg-[#F1F5F9] dark:bg-[#1870B0]/15 border border-[#1870B0] dark:border-[#1E3254] text-xs space-y-1">
                    <div className="font-bold text-[#1870B0] dark:text-[#38BDF8] mb-1">Customized Spout Configuration</div>
                    <div><strong>Size:</strong> {selectedQuote.customSpoutSpec.sizeLabel} ({selectedQuote.customSpoutSpec.channel})</div>
                    <div><strong>Cap Type:</strong> {selectedQuote.customSpoutSpec.capType} {selectedQuote.customSpoutSpec.unitOption ? `— ${selectedQuote.customSpoutSpec.unitOption}` : ''}</div>
                    <div><strong>Colors:</strong> Cap: {selectedQuote.customSpoutSpec.capColorName} • Nozzle: {selectedQuote.customSpoutSpec.nozzleColorName}</div>
                  </div>
                )}
                {selectedQuote.message && (
                  <div className="text-xs">
                    <div className="font-bold text-[#475569] dark:text-[#CBD5E1] mb-1">Buyer Message</div>
                    <div className="p-3 rounded-xl bg-[#F1F5F9] dark:bg-navy-850 border border-[#E2E8F0] dark:border-navy-700 whitespace-pre-wrap">{selectedQuote.message}</div>
                  </div>
                )}
                <div>
                  <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Status</label>
                  <select
                    value={selectedQuote.status}
                    onChange={(e) => {
                      updateQuoteStatus(selectedQuote.id, e.target.value);
                      notify(`Status updated to ${e.target.value}`);
                    }}
                    className={`${inputClass} text-xs font-bold py-2`}
                  >
                    {QUOTE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Internal Admin Notes</label>
                  <textarea
                    rows={3}
                    value={selectedQuote.adminNotes || ''}
                    onChange={(e) => updateQuoteNotes(selectedQuote.id, e.target.value)}
                    placeholder="Track follow-ups, pricing quoted, courier tracking..."
                    className={`${inputClass} text-xs`}
                  />
                </div>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={`https://wa.me/${formatWhatsAppNumber(selectedQuote.phone)}?text=${encodeURIComponent(`Hello ${selectedQuote.fullName}, regarding your quotation request (${selectedQuote.id}) for ${selectedQuote.serviceRequired} from BSA Packaging.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[150px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#122347] to-[#1870B0] text-white text-xs font-bold inline-flex items-center justify-center gap-2 shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Reply on WhatsApp</span>
                  </a>
                  <a href={`tel:${selectedQuote.phone}`} className="py-2.5 px-4 rounded-xl bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </a>
                  {selectedQuote.email && (
                    <a href={`mailto:${selectedQuote.email}?subject=Quotation ${selectedQuote.id} - BSA Packaging`} className="py-2.5 px-4 rounded-xl bg-[#F1F5F9] dark:bg-navy-850 text-[#475569] dark:text-[#CBD5E1] text-xs font-bold inline-flex items-center justify-center gap-1.5">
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
            className="fixed inset-0 z-50 bg-[#0F1A2E]/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setProductModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="w-full max-w-xl max-h-[92vh] rounded-2xl bg-white dark:bg-navy-900 border border-[#E2E8F0] dark:border-[#1E3254] shadow-2xl overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-gradient-to-r from-[#122347] via-[#1870B0] to-[#38BDF8] text-white flex items-center justify-between">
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
                    <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Product Name *</label>
                    <input type="text" required value={productForm.name} onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g., 28mm Heavy-Flow Spout" className={`${inputClass} py-2`} />
                  </div>
                  <div>
                    <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Subtitle Tag</label>
                    <input type="text" value={productForm.tag} onChange={(e) => setProductForm((p) => ({ ...p, tag: e.target.value }))} placeholder="e.g., Direct Supply" className={`${inputClass} py-2`} />
                  </div>
                  <div>
                    <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Highlight Pill</label>
                    <input type="text" value={productForm.highlight} onChange={(e) => setProductForm((p) => ({ ...p, highlight: e.target.value }))} placeholder="e.g., Wide-Bore Flow" className={`${inputClass} py-2`} />
                  </div>
                  <div>
                    <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Optional Badge</label>
                    <input type="text" value={productForm.featuredBadge} onChange={(e) => setProductForm((p) => ({ ...p, featuredBadge: e.target.value }))} placeholder="e.g., Best Seller" className={`${inputClass} py-2`} />
                  </div>
                </div>
                <div>
                  <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Product Image (Preset or Upload)</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      value={AVAILABLE_IMAGES.some((i) => i.src === productForm.image) ? productForm.image : ''}
                      onChange={(e) => { if (e.target.value) setProductForm((p) => ({ ...p, image: e.target.value })); }}
                      className={`${inputClass} flex-1 py-2`}
                    >
                      <option value="">Pick preset photo...</option>
                      {AVAILABLE_IMAGES.map((img) => <option key={img.src} value={img.src}>{img.label}</option>)}
                    </select>
                    <label className="px-3.5 py-2 rounded-xl bg-[#F1F5F9] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#CBD5E1] font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setProductForm((p) => ({ ...p, image: url })))} />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Description</label>
                  <textarea rows={2} value={productForm.description} onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))} placeholder="Concise B2B description..." className={inputClass} />
                </div>
                <div>
                  <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Specs (one per line, `Label: Value`)</label>
                  <textarea rows={3} value={productForm.specsText} onChange={(e) => setProductForm((p) => ({ ...p, specsText: e.target.value }))} className={inputClass} />
                </div>
                <div>
                  <label className="font-bold text-[#475569] dark:text-[#CBD5E1] block mb-1">Applications (comma separated)</label>
                  <input type="text" value={productForm.applicationsText} onChange={(e) => setProductForm((p) => ({ ...p, applicationsText: e.target.value }))} placeholder="Juices, Sauces, Handwash" className={`${inputClass} py-2`} />
                </div>
                <div className="pt-2 flex gap-2.5">
                  <button type="submit" className="btn-vibrant flex-1 py-3 rounded-xl text-sm font-bold">
                    {editingProductId ? 'Save Changes' : 'Add to Live Website'}
                  </button>
                  <button type="button" onClick={() => setProductModalOpen(false)} className="px-5 py-3 rounded-xl text-sm font-bold bg-[#F1F5F9] dark:bg-navy-850 text-[#475569] dark:text-[#CBD5E1]">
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
