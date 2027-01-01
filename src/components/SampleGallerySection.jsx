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

  useEffect(() => {
    if (!galleryCategories.includes(activeCategory)) {
      setActiveCategory('All');
      setSelectedIndex(null);
    }
  }, [galleryCategories, activeCategory]);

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
      className="py-16 md:py-24 section-light-tinted border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-10"
        >
          <span className="section-pill mb-3">
            {gallery.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {gallery.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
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
                  ? 'bg-[#1870B0] text-white border-[#1870B0] shadow-sm'
                  : 'bg-white dark:bg-[#132038] text-[#122347] dark:text-[#CBD5E1] border-[#E2E8F0] dark:border-[#1E3254] hover:border-[#1870B0] dark:hover:border-[#38BDF8]'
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
                className="group text-left rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] overflow-hidden shadow-sm hover:shadow-md hover:border-[#1870B0]/50 dark:hover:border-[#38BDF8]/50 transition-all flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#1870B0]"
              >
                <div>
                  <div className="relative aspect-[4/4] w-full bg-[#F8FAFC] dark:bg-[#0F1A2E] overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center p-1.5">
                    <img
                      src={item.src}
                      alt={`${item.title} — ${item.placement}`}
                      loading="lazy"
                      className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#0F1A2E]/95 border border-[#E2E8F0] dark:border-[#1E3254] text-[11px] font-semibold text-[#122347] dark:text-[#F8FAFC] shadow-sm">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-white/95 dark:bg-[#0F1A2E]/90 border border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center text-[#122347] dark:text-[#38BDF8] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-sm">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] font-semibold text-[#1870B0] dark:text-[#38BDF8] mb-1">
                      {item.placement}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#122347] dark:text-[#F8FAFC] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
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
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold"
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
            className="fixed inset-0 z-50 bg-[#0A1120]/85 backdrop-blur-sm flex items-center justify-center p-4"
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
              className="relative w-full max-w-4xl rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0] dark:border-[#1E3254]">
                <div>
                  <span className="text-[11px] text-[#1870B0] dark:text-[#38BDF8] font-semibold block">
                    {selectedItem.category} • {selectedItem.placement}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#122347] dark:text-[#F8FAFC]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="p-2 rounded-lg text-[#475569] hover:text-[#122347] dark:text-[#CBD5E1] dark:hover:text-white hover:bg-[#F1F5F9] dark:hover:bg-[#1E3254]"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#F1F5F9] dark:bg-[#0A1120] flex items-center justify-center max-h-[70vh]">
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 dark:bg-[#132038]/95 text-[#122347] dark:text-white border border-[#E2E8F0] dark:border-[#1E3254] shadow"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((prev) => (prev + 1) % filteredItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/95 dark:bg-[#132038]/95 text-[#122347] dark:text-white border border-[#E2E8F0] dark:border-[#1E3254] shadow"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 border-t border-[#E2E8F0] dark:border-[#1E3254] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                <span>{selectedItem.desc}</span>
                <span className="text-[#64748B] dark:text-[#94A3B8] font-semibold shrink-0">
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
