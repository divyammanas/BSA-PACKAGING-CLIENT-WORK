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
      className="relative py-16 md:py-24 section-secondary border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-16 right-1/4 w-[480px] h-[300px] rounded-full blur-[140px] opacity-25"
        style={{ background: 'rgba(0, 200, 245, 0.14)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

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
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {gallery.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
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
                  ? 'bg-gradient-to-r from-[#00C8F5] to-[#08D9FF] text-[#030B17] border-[#00C8F5] shadow-[0_0_20px_rgba(0,200,245,0.3)]'
                  : 'bg-[rgba(12,32,52,0.65)] text-[#A8B8CA] border-[rgba(93,180,218,0.2)] hover:border-[rgba(0,200,245,0.45)] hover:text-[#F7FAFF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Animated Filterable Dark Photo Grid */}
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
                className="glass-card group text-left rounded-2xl overflow-hidden flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#00C8F5]"
              >
                <div>
                  <div className="relative aspect-[4/4] w-full bg-[#071426] overflow-hidden border-b border-[rgba(93,180,218,0.15)] flex items-center justify-center p-1.5">
                    <img
                      src={item.src}
                      alt={`${item.title} — ${item.placement}`}
                      loading="lazy"
                      className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#030B17]/88 backdrop-blur-md border border-[rgba(0,200,245,0.35)] text-[11px] font-semibold text-[#58DDF5] shadow-md">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-[#030B17]/88 border border-[rgba(0,200,245,0.35)] flex items-center justify-center text-[#00C8F5] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity shadow-md">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="text-[11px] font-semibold text-[#00C8F5] mb-1">
                      {item.placement}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#F7FAFF] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#A8B8CA] leading-relaxed">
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
            className="btn-cyan inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm"
          >
            <span>Request Sample Kit</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {/* Modern Dark Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#030B17]/90 backdrop-blur-md flex items-center justify-center p-4"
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
              className="relative w-full max-w-4xl rounded-2xl bg-[#071426] border border-[rgba(0,200,245,0.35)] overflow-hidden shadow-[0_0_50px_rgba(0,200,245,0.18)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#091A2D] border-b border-[rgba(93,180,218,0.18)]">
                <div>
                  <span className="text-[11px] text-[#00C8F5] font-semibold block">
                    {selectedItem.category} • {selectedItem.placement}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#F7FAFF]">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  className="p-2 rounded-lg text-[#A8B8CA] hover:text-[#08D9FF] hover:bg-[#0D2035] transition-colors"
                  aria-label="Close image preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative bg-[#030B17] flex items-center justify-center max-h-[70vh]">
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#071426]/90 text-[#F7FAFF] hover:text-[#08D9FF] border border-[rgba(0,200,245,0.4)] shadow-lg"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex((prev) => (prev + 1) % filteredItems.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#071426]/90 text-[#F7FAFF] hover:text-[#08D9FF] border border-[rgba(0,200,245,0.4)] shadow-lg"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#091A2D] border-t border-[rgba(93,180,218,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A8B8CA]">
                <span>{selectedItem.desc}</span>
                <span className="text-[#58DDF5] font-semibold shrink-0">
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
