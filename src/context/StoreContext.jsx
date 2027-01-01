import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  writeBatch
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { siteData } from '../data/siteData';
import { useAuth } from './AuthContext';

const StoreContext = createContext();

// Helper: before writing/editing/deleting a single item in a Firestore collection
// that hasn't been seeded yet, seed all default items from siteData.js so unedited
// sibling items (like Flip-Top Spouts) never disappear when Firestore switches from empty -> non-empty!
async function ensureCollectionSeeded(collectionName, defaultItems, getId, orderFn) {
  if (!db) return;
  const snap = await getDocs(collection(db, collectionName));
  if (!snap.empty) return;
  const batch = writeBatch(db);
  defaultItems.forEach((item, idx) => {
    const id = getId(item, idx);
    batch.set(doc(db, collectionName, id), {
      ...item,
      order: orderFn ? orderFn(idx) : idx
    });
  });
  await batch.commit();
}

export function StoreProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [quotes, setQuotes] = useState([]);
  const [spoutTypes, setSpoutTypes] = useState(siteData.spoutCatalog.types);
  const [specialtyCaps, setSpecialtyCaps] = useState(siteData.spoutCatalog.specialtyCaps);
  const [industryCategories, setIndustryCategories] = useState(siteData.industries.categories);
  const [galleryCategories, setGalleryCategories] = useState(siteData.sampleGallery.categories);
  const [galleryItems, setGalleryItems] = useState(siteData.sampleGallery.items);
  const [spoutSizes, setSpoutSizes] = useState(siteData.spoutCustomizer.sizes);

  const [cloudStatus, setCloudStatus] = useState(isFirebaseConfigured ? 'connecting' : 'offline');
  const [cloudError, setCloudError] = useState('');

  // Public real-time listeners for catalog collections
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const handleErr = (label) => (err) => {
      console.warn(`Firestore ${label} listener error:`, err?.code || err?.message);
      setCloudStatus('error');
      setCloudError(err?.message || 'Could not reach Cloud Firestore.');
    };

    const unsubs = [
      onSnapshot(
        collection(db, 'spoutTypes'),
        (snap) => {
          setCloudStatus('connected');
          setCloudError('');
          if (!snap.empty) {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            setSpoutTypes(list);
          }
        },
        handleErr('spoutTypes')
      ),
      onSnapshot(
        collection(db, 'specialtyCaps'),
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            setSpecialtyCaps(list);
          }
        },
        handleErr('specialtyCaps')
      ),
      onSnapshot(
        collection(db, 'industryCategories'),
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs
              .map((d) => ({ _docId: d.id, ...d.data() }))
              .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            setIndustryCategories(list);
          }
        },
        handleErr('industryCategories')
      ),
      onSnapshot(
        collection(db, 'galleryItems'),
        (snap) => {
          if (!snap.empty) {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
            setGalleryItems(list);
          }
        },
        handleErr('galleryItems')
      ),
      onSnapshot(
        doc(db, 'settings', 'galleryCategories'),
        (snap) => {
          if (snap.exists() && Array.isArray(snap.data()?.items) && snap.data().items.length > 0) {
            setGalleryCategories(snap.data().items);
          }
        },
        handleErr('galleryCategories')
      ),
      onSnapshot(
        doc(db, 'settings', 'spoutSizes'),
        (snap) => {
          if (snap.exists() && Array.isArray(snap.data()?.items) && snap.data().items.length > 0) {
            setSpoutSizes(snap.data().items);
          }
        },
        handleErr('spoutSizes')
      )
    ];

    return () => unsubs.forEach((fn) => fn());
  }, []);

  // Admin-only real-time listener for customer quotations
  useEffect(() => {
    if (!isFirebaseConfigured || !db || !isAuthenticated) {
      setQuotes([]);
      return;
    }

    const q = query(collection(db, 'quotes'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setQuotes(list);
      },
      (err) => {
        console.warn('Firestore quotes listener error:', err?.code || err?.message);
        setCloudError(err?.message || 'Permission denied reading quotes.');
      }
    );

    return () => unsub();
  }, [isAuthenticated]);

  // === QUOTES CRUD ===
  const addQuote = useCallback(async (payload) => {
    const id = `QT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newQuote = {
      fullName: String(payload.fullName || '').trim(),
      companyName: String(payload.companyName || '').trim(),
      phone: String(payload.phone || '').trim(),
      email: String(payload.email || '').trim(),
      location: String(payload.location || '').trim(),
      serviceRequired: String(payload.serviceRequired || '').trim(),
      spoutPreference: String(payload.spoutPreference || '').trim(),
      supplyFormat: String(payload.supplyFormat || '').trim(),
      approximateQuantity: String(payload.approximateQuantity || '').trim(),
      requestSamples: Boolean(payload.requestSamples),
      message: String(payload.message || '').trim(),
      customSpoutSpec: payload.customSpoutSpec || null,
      status: 'New',
      isSample: false,
      createdAt: new Date().toISOString()
    };

    if (db) {
      try {
        await setDoc(doc(db, 'quotes', id), newQuote);
        return { id, ...newQuote };
      } catch (err) {
        console.error('Failed to save quote to Firestore:', err);
        setCloudError(err?.message || 'Failed to save quotation online.');
        return { id, ...newQuote, localFallback: true };
      }
    }
    return { id, ...newQuote };
  }, []);

  const updateQuoteStatus = useCallback(async (id, status) => {
    if (!db) return;
    await updateDoc(doc(db, 'quotes', id), { status });
  }, []);

  const updateQuoteNotes = useCallback(async (id, adminNotes) => {
    if (!db) return;
    setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, adminNotes } : q)));
    try {
      await updateDoc(doc(db, 'quotes', id), { adminNotes });
    } catch (err) {
      console.warn('Could not save admin notes:', err?.message);
    }
  }, []);

  const deleteQuote = useCallback(async (id) => {
    if (!db) return;
    await deleteDoc(doc(db, 'quotes', id));
  }, []);

  // === SPOUT PRODUCTS CRUD (auto-seeds siblings before single-item write!) ===
  const addSpoutType = useCallback(async (product) => {
    if (!db) return;
    await ensureCollectionSeeded('spoutTypes', siteData.spoutCatalog.types, (p) => p.id);
    const id = `spout-${Date.now()}`;
    await setDoc(doc(db, 'spoutTypes', id), {
      ...product,
      order: Math.min(9999, spoutTypes.length + 1),
      updatedAt: new Date().toISOString()
    });
  }, [spoutTypes.length]);

  const updateSpoutType = useCallback(async (id, updated) => {
    if (!db) return;
    // CRITICAL FIX: ensure default sibling spouts exist in Firestore before updating 1 spout
    await ensureCollectionSeeded('spoutTypes', siteData.spoutCatalog.types, (p) => p.id);
    await setDoc(
      doc(db, 'spoutTypes', id),
      { ...updated, updatedAt: new Date().toISOString() },
      { merge: true }
    );
  }, []);

  const deleteSpoutType = useCallback(async (id) => {
    if (!db) return;
    await ensureCollectionSeeded('spoutTypes', siteData.spoutCatalog.types, (p) => p.id);
    await deleteDoc(doc(db, 'spoutTypes', id));
  }, []);

  // === SPECIALTY CAPS CRUD ===
  const addSpecialtyCap = useCallback(async (cap) => {
    if (!db) return;
    await ensureCollectionSeeded('specialtyCaps', siteData.spoutCatalog.specialtyCaps, (c) => c.id);
    const id = `cap-${Date.now()}`;
    await setDoc(doc(db, 'specialtyCaps', id), {
      ...cap,
      order: Math.min(9999, specialtyCaps.length + 1),
      updatedAt: new Date().toISOString()
    });
  }, [specialtyCaps.length]);

  const deleteSpecialtyCap = useCallback(async (id) => {
    if (!db) return;
    await ensureCollectionSeeded('specialtyCaps', siteData.spoutCatalog.specialtyCaps, (c) => c.id);
    await deleteDoc(doc(db, 'specialtyCaps', id));
  }, []);

  // === INDUSTRY CATEGORIES CRUD ===
  const addIndustryCategory = useCallback(async (cat) => {
    if (!db) return;
    await ensureCollectionSeeded(
      'industryCategories',
      siteData.industries.categories,
      (_, idx) => `ind-default-${idx}`
    );
    const id = `ind-${Date.now()}`;
    await setDoc(doc(db, 'industryCategories', id), {
      ...cat,
      order: Math.min(9999, industryCategories.length + 1),
      updatedAt: new Date().toISOString()
    });
  }, [industryCategories.length]);

  const deleteIndustryCategory = useCallback(
    async (index) => {
      if (!db) return;
      await ensureCollectionSeeded(
        'industryCategories',
        siteData.industries.categories,
        (_, idx) => `ind-default-${idx}`
      );
      const target = industryCategories[index];
      const docId = target?._docId || `ind-default-${index}`;
      await deleteDoc(doc(db, 'industryCategories', docId));
    },
    [industryCategories]
  );

  // === GALLERY CATEGORIES CRUD ===
  const addGalleryCategory = useCallback(
    async (name) => {
      const clean = name.trim();
      if (!clean || !db) return;
      const next = galleryCategories.includes(clean)
        ? galleryCategories
        : [...galleryCategories, clean];
      await setDoc(doc(db, 'settings', 'galleryCategories'), { items: next });
    },
    [galleryCategories]
  );

  const deleteGalleryCategory = useCallback(
    async (name) => {
      if (name === 'All' || !db) return;
      const next = galleryCategories.filter((c) => c !== name);
      await setDoc(doc(db, 'settings', 'galleryCategories'), { items: next });
    },
    [galleryCategories]
  );

  // === GALLERY ITEMS CRUD ===
  const addGalleryItem = useCallback(async (item) => {
    if (!db) return;
    await ensureCollectionSeeded('galleryItems', siteData.sampleGallery.items, (g) => g.id);
    const id = `gal-${Date.now()}`;
    await setDoc(doc(db, 'galleryItems', id), {
      ...item,
      order: 0,
      updatedAt: new Date().toISOString()
    });
  }, []);

  const deleteGalleryItem = useCallback(async (id) => {
    if (!db) return;
    await ensureCollectionSeeded('galleryItems', siteData.sampleGallery.items, (g) => g.id);
    await deleteDoc(doc(db, 'galleryItems', id));
  }, []);

  // === SPOUT CUSTOMIZER SIZES CRUD ===
  const addSpoutSize = useCallback(
    async (sizeObj) => {
      if (!db) return;
      if (spoutSizes.some((s) => s.id === sizeObj.id)) return;
      const next = [...spoutSizes, sizeObj];
      await setDoc(doc(db, 'settings', 'spoutSizes'), { items: next });
    },
    [spoutSizes]
  );

  const updateSpoutSize = useCallback(
    async (id, updated) => {
      if (!db) return;
      const next = spoutSizes.map((s) => (s.id === id ? { ...s, ...updated, id } : s));
      await setDoc(doc(db, 'settings', 'spoutSizes'), { items: next });
    },
    [spoutSizes]
  );

  const deleteSpoutSize = useCallback(
    async (id) => {
      if (!db) return;
      const next = spoutSizes.filter((s) => s.id !== id);
      await setDoc(doc(db, 'settings', 'spoutSizes'), { items: next });
    },
    [spoutSizes]
  );

  // NON-DESTRUCTIVE: restores missing default docs (like Flip-Top Spouts!) WITHOUT overwriting edited photos/items!
  const restoreMissingDefaults = useCallback(async () => {
    if (!db) return;
    const batch = writeBatch(db);
    let restoredCount = 0;

    const addMissing = async (colName, items, getId) => {
      const snap = await getDocs(collection(db, colName));
      const existingIds = new Set(snap.docs.map((d) => d.id));
      items.forEach((item, idx) => {
        const id = getId(item, idx);
        if (!existingIds.has(id)) {
          batch.set(doc(db, colName, id), { ...item, order: idx });
          restoredCount++;
        }
      });
    };

    await addMissing('spoutTypes', siteData.spoutCatalog.types, (p) => p.id);
    await addMissing('specialtyCaps', siteData.spoutCatalog.specialtyCaps, (c) => c.id);
    await addMissing('industryCategories', siteData.industries.categories, (_, idx) => `ind-default-${idx}`);
    await addMissing('galleryItems', siteData.sampleGallery.items, (g) => g.id);

    const galCatSnap = await getDoc(doc(db, 'settings', 'galleryCategories'));
    if (!galCatSnap.exists()) {
      batch.set(doc(db, 'settings', 'galleryCategories'), { items: siteData.sampleGallery.categories });
      restoredCount++;
    }
    const sizesSnap = await getDoc(doc(db, 'settings', 'spoutSizes'));
    if (!sizesSnap.exists()) {
      batch.set(doc(db, 'settings', 'spoutSizes'), { items: siteData.spoutCustomizer.sizes });
      restoredCount++;
    }

    if (restoredCount > 0) {
      await batch.commit();
    }
    return restoredCount;
  }, []);

  // Full destructive reset to siteData.js defaults (preserves quotes)
  const resetCatalogToDefaults = useCallback(async () => {
    if (!db) return;
    const batch = writeBatch(db);

    siteData.spoutCatalog.types.forEach((p, idx) => {
      batch.set(doc(db, 'spoutTypes', p.id), { ...p, order: idx });
    });
    siteData.spoutCatalog.specialtyCaps.forEach((c, idx) => {
      batch.set(doc(db, 'specialtyCaps', c.id), { ...c, order: idx });
    });
    siteData.industries.categories.forEach((cat, idx) => {
      batch.set(doc(db, 'industryCategories', `ind-default-${idx}`), { ...cat, order: idx });
    });
    siteData.sampleGallery.items.forEach((item, idx) => {
      batch.set(doc(db, 'galleryItems', item.id), { ...item, order: idx });
    });
    batch.set(doc(db, 'settings', 'galleryCategories'), { items: siteData.sampleGallery.categories });
    batch.set(doc(db, 'settings', 'spoutSizes'), { items: siteData.spoutCustomizer.sizes });

    await batch.commit();
  }, []);

  return (
    <StoreContext.Provider
      value={{
        quotes,
        spoutTypes,
        specialtyCaps,
        industryCategories,
        galleryCategories,
        galleryItems,
        spoutSizes,
        cloudStatus,
        cloudError,
        addQuote,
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
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
