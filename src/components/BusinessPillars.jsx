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
      className="py-16 md:py-24 bg-white/75 dark:bg-[#0F172A]/75 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Concise Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="text-xs uppercase tracking-wider font-semibold text-[#1870B0] dark:text-sky-400 block mb-2">
            {siteData.businessPillars.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#182850] dark:text-white tracking-tight">
            {siteData.businessPillars.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {siteData.businessPillars.subtitle}
          </p>
        </motion.div>

        {/* 4 Visual Core Service Cards (Balanced 2x2 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className={`flex flex-col justify-between rounded-xl border overflow-hidden shadow-sm transition-shadow hover:shadow-md ${
                idx === 0
                  ? 'bg-[#EBF4FA]/40 dark:bg-slate-900 border-[#1870B0]/40 dark:border-sky-500/40'
                  : 'bg-slate-50/70 dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                {/* Visual Photo Banner (Zero Cropping, Perfectly Centered) */}
                <div className="relative aspect-[4/3] w-full bg-[#EDF4FA] dark:bg-slate-800/80 overflow-hidden border-b border-[#D5E3F0] dark:border-slate-800 flex items-center justify-center">
                  <img
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-contain object-center"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-[#182850] dark:text-white">
                    {pillar.tag}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#1870B0] text-white text-[11px] font-medium">
                    {pillar.badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#182850] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#1870B0] dark:text-sky-400 font-medium mt-0.5">
                    {pillar.subtitle}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>

                  {/* Compact 4-Step Visual Grid */}
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2.5">
                    {pillar.workflow.map((w) => (
                      <div
                        key={w.step}
                        className="p-2.5 rounded-lg bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80"
                      >
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="w-4 h-4 rounded-full bg-[#1870B0] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                            {w.step}
                          </span>
                          <span className="text-xs font-semibold text-[#182850] dark:text-white truncate">
                            {w.title}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug pl-5">
                          {w.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Concise Highlights */}
                  <div className="mt-4 space-y-1.5">
                    {pillar.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="w-3.5 h-3.5 text-[#1870B0] dark:text-sky-400 shrink-0 mt-0.5" />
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
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm bg-[#EAF3FA] hover:bg-[#D8E9F6] dark:bg-slate-800 dark:hover:bg-slate-700 text-[#182850] dark:text-sky-300 border border-[#1870B0]/35 dark:border-sky-500/40 transition-colors"
                  >
                    <SlidersHorizontal className="w-4 h-4 text-[#1870B0] dark:text-sky-400" />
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
                  className={`${idx === 0 ? 'flex-1' : 'w-full'} inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-xs sm:text-sm transition-colors ${
                    idx === 0
                      ? 'btn-primary'
                      : 'bg-[#182850] hover:bg-[#101C3A] dark:bg-slate-800 dark:hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>{pillar.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dispatch Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-8 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
        >
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#1870B0] dark:text-sky-400 shrink-0" />
            <span>
              <strong className="text-[#182850] dark:text-white font-semibold">Regions:</strong> Greater Noida (West) HQ • Delhi NCR • Gujarat • Pan-India
            </span>
          </div>
          <a
            href={`tel:${siteData.company.contact.phoneRaw}`}
            className="font-semibold text-[#1870B0] dark:text-sky-400 hover:underline shrink-0"
          >
            Call: {siteData.company.contact.phone}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
