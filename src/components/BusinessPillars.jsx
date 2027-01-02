import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, MapPin, SlidersHorizontal } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function BusinessPillars({ onSelectService, onOpenCustomizer }) {
  const pillars = siteData.businessPillars.pillars;

  const handleInquire = (serviceName) => {
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const quoteEl = document.querySelector('#quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      className="relative py-16 md:py-24 section-midnight border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-24 left-0 w-[500px] h-[400px] rounded-full blur-[140px] opacity-25"
        style={{ background: 'rgba(7, 141, 187, 0.25)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="section-pill mb-3">
            {siteData.businessPillars.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {siteData.businessPillars.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
            {siteData.businessPillars.subtitle}
          </p>
        </motion.div>

        {/* 4 Futuristic Glass Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass-card relative flex flex-col justify-between rounded-2xl overflow-hidden"
            >
              {/* Top Electric Cyan Hairline Accent */}
              <div className="h-[2px] w-full bg-gradient-to-r from-[#00C8F5] via-[#08D9FF]/60 to-transparent" />

              <div>
                {/* Authentic Product Photo Container (Neutral dark frame, no tint on photo) */}
                <div className="relative aspect-[4/3] w-full bg-[#071426] overflow-hidden border-b border-[rgba(93,180,218,0.15)] flex items-center justify-center">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#030B17]/88 backdrop-blur-md border border-[rgba(93,180,218,0.28)] text-[11px] font-bold text-[#F7FAFF] shadow-md">
                    {pillar.tag}
                  </span>
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[rgba(0,200,245,0.18)] backdrop-blur-md border border-[rgba(0,200,245,0.45)] text-[#58DDF5] text-[11px] font-bold shadow-[0_0_16px_rgba(0,200,245,0.2)]">
                    {pillar.badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#F7FAFF]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-bold mt-0.5 text-[#00C8F5]">
                    {pillar.subtitle}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#A8B8CA] leading-relaxed">
                    {pillar.desc}
                  </p>

                  {/* Compact 4-Step Technical Grid */}
                  <div className="mt-5 pt-4 border-t border-[rgba(93,180,218,0.15)] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {pillar.workflow.map((w) => (
                      <div
                        key={w.step}
                        className="p-2.5 rounded-xl bg-[#071426]/80 border border-[rgba(93,180,218,0.14)]"
                      >
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="w-4 h-4 rounded-full bg-[rgba(0,200,245,0.18)] border border-[rgba(0,200,245,0.45)] text-[#08D9FF] text-[10px] font-bold flex items-center justify-center shrink-0">
                            {w.step}
                          </span>
                          <span className="text-xs font-bold text-[#F7FAFF] truncate">
                            {w.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#71869C] leading-snug pl-5">
                          {w.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Concise Highlights */}
                  <div className="mt-4 space-y-1.5">
                    {pillar.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#A8B8CA] font-medium">
                        <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#00C8F5]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-0 flex flex-col sm:flex-row gap-2.5">
                {idx === 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenCustomizer && onOpenCustomizer()}
                    className="btn-glass flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[#00C8F5]" />
                    <span>Customize Spout</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleInquire(
                      idx === 0
                        ? 'Direct Spout Supply (Bulk Trading)'
                        : idx === 1
                        ? 'In-House Spout Fixing (Greater Noida Unit)'
                        : idx === 2
                        ? 'Pan-India On-Site Factory Job Work'
                        : 'NRV Valves & Handles Supply / Fixing'
                    )
                  }
                  className={`${idx === 0 ? 'flex-1' : 'w-full'} btn-cyan inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm`}
                >
                  <span>{pillar.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Active Regions Glass Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-8 p-4 sm:p-5 rounded-2xl bg-[rgba(12,32,52,0.8)] backdrop-blur-xl border border-[rgba(0,200,245,0.3)] shadow-[0_0_28px_rgba(0,200,245,0.12)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm"
        >
          <div className="flex items-center gap-3 text-[#A8B8CA]">
            <span className="w-9 h-9 rounded-full bg-[rgba(0,200,245,0.14)] border border-[rgba(0,200,245,0.38)] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#00C8F5]" />
            </span>
            <span>
              <strong className="font-bold text-[#08D9FF]">Active Regions:</strong> Greater Noida (West) HQ • Delhi NCR • Gujarat • Pan-India
            </span>
          </div>
          <a
            href={`tel:${siteData.company.contact.phoneRaw}`}
            className="btn-cyan px-5 py-2.5 rounded-full text-xs shrink-0"
          >
            Call: {siteData.company.contact.phone}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
