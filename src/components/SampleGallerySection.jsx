import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function SampleGallerySection() {
  const gallery = siteData.sampleGallery;
  const { galleryCategories, galleryItems } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  // Reset active tab if admin deletes that category live
  useEffect(() => {
    if (!galleryCategories.includes(activeCategory)) {
      setActiveCategory('All');
      setSelectedIndex(null);
    }
  }, [galleryCategories, activeCategory]);

  // Close or clamp lightbox if admin deletes an item while viewing
  useEffect(() => {
    if (selectedIndex !== null && selectedIndex >= filteredItems.length) {
      setSelectedIndex(filteredItems.length > 0 ? filteredItems.length - 1 : null);
    }
  }, [filteredItems.length, selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 section-light-tinted border-b border-sky-200/80 dark:border-sky-500/20 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Vibrant Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-10"
        >
          <span className="section-pill-warm mb-3">
            {gallery.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F2758] dark:text-white tracking-tight">
            {gallery.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {gallery.subtitle}
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 mb-8 pb-2 overflow-x-auto max-w-full">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white border-transparent shadow-md shadow-sky-500/30'
                  : 'bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200 border-sky-200 dark:border-navy-700 hover:border-sky-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Filterable Photo Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                layout
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedIndex(idx)}
                className="group text-left rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:border-[#1870B0]/50 dark:hover:border-slate-700 transition-colors flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#1870B0]"
              >
                <div>
                  <div className="relative aspect-[4/4] w-full bg-[#EDF4FA] dark:bg-slate-800/80 overflow-hidden border-b border-[#D5E3F0] dark:border-slate-800 flex items-center justify-center p-1.5">
                    <img
                      src={item.src}
                      alt={`${item.title} — ${item.placement}`}
                      loading="lazy"
                      className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-medium text-[#182850] dark:text-slate-200">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] font-medium text-[#1870B0] dark:text-sky-400 mb-1">
                      {item.placement}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#182850] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-10 text-center">
          <a
            href="#quote"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold"
          >
            <span>Request Sample Kit</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22 }}
              className="relative w-full max-w-4xl rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[11px] text-[#1870B0] dark:text-sky-400 font-semibold block">
                    {selectedItem.category} • {selectedItem.placement}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#182850] dark:text-white">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-slate-100 dark:bg-slate-950 flex items-center justify-center max-h-[70vh]">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.title}
                  className="max-h-[70vh] w-auto object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-[#182850] dark:text-white border border-slate-200 dark:border-slate-700 shadow"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((prev) => (prev + 1) % filteredItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-[#182850] dark:text-white border border-slate-200 dark:border-slate-700 shadow"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span>{selectedItem.desc}</span>
                <span className="text-slate-500 shrink-0">
                  {selectedIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
