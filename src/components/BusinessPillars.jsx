import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, MapPin, SlidersHorizontal } from 'lucide-react';
import { siteData } from '../data/siteData';

const CARD_THEMES = [
  {
    border: 'border-sky-300/80 dark:border-sky-500/40',
    topBar: 'from-[#2563EB] via-[#0284C7] to-[#06B6D4]',
    badgeBg: 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]',
    stepBg: 'bg-gradient-to-br from-[#2563EB] to-[#06B6D4]',
    subtitleColor: 'text-[#0284C7] dark:text-sky-400',
    checkColor: 'text-[#0284C7] dark:text-sky-400',
    cardBg: 'bg-gradient-to-b from-sky-50/70 via-white to-white dark:from-navy-900 dark:to-navy-900'
  },
  {
    border: 'border-teal-300/70 dark:border-teal-500/35',
    topBar: 'from-[#0D9488] via-[#14B8A6] to-[#10B981]',
    badgeBg: 'bg-gradient-to-r from-[#0D9488] to-[#10B981]',
    stepBg: 'bg-gradient-to-br from-[#0D9488] to-[#10B981]',
    subtitleColor: 'text-[#0D9488] dark:text-teal-400',
    checkColor: 'text-[#0D9488] dark:text-teal-400',
    cardBg: 'bg-gradient-to-b from-teal-50/60 via-white to-white dark:from-navy-900 dark:to-navy-900'
  },
  {
    border: 'border-orange-300/80 dark:border-orange-500/35',
    topBar: 'from-[#F97316] via-[#FB923C] to-[#F59E0B]',
    badgeBg: 'bg-gradient-to-r from-[#F97316] to-[#F59E0B]',
    stepBg: 'bg-gradient-to-br from-[#F97316] to-[#F59E0B]',
    subtitleColor: 'text-[#EA580C] dark:text-orange-400',
    checkColor: 'text-[#EA580C] dark:text-orange-400',
    cardBg: 'bg-gradient-to-b from-orange-50/65 via-white to-white dark:from-navy-900 dark:to-navy-900'
  },
  {
    border: 'border-indigo-300/80 dark:border-indigo-500/35',
    topBar: 'from-[#4F46E5] via-[#6366F1] to-[#0EA5E9]',
    badgeBg: 'bg-gradient-to-r from-[#4F46E5] to-[#0EA5E9]',
    stepBg: 'bg-gradient-to-br from-[#4F46E5] to-[#0EA5E9]',
    subtitleColor: 'text-[#4F46E5] dark:text-indigo-400',
    checkColor: 'text-[#4F46E5] dark:text-indigo-400',
    cardBg: 'bg-gradient-to-b from-indigo-50/65 via-white to-white dark:from-navy-900 dark:to-navy-900'
  }
];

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
      className="py-16 md:py-24 section-light-primary border-b border-sky-200/80 dark:border-sky-500/20 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Vibrant Header */}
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
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F2758] dark:text-white tracking-tight">
            {siteData.businessPillars.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {siteData.businessPillars.subtitle}
          </p>
        </motion.div>

        {/* 4 Color-Coded Vibrant Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {pillars.map((pillar, idx) => {
            const theme = CARD_THEMES[idx % CARD_THEMES.length];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className={`relative flex flex-col justify-between rounded-2xl border overflow-hidden shadow-md shadow-sky-900/5 hover:shadow-xl transition-all ${theme.cardBg} ${theme.border}`}
              >
                {/* Colorful Top Bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.topBar}`} />

                <div>
                  {/* Visual Photo Banner */}
                  <div className="relative aspect-[4/3] w-full bg-[#EDF4FA] dark:bg-navy-850 overflow-hidden border-b border-sky-100 dark:border-navy-700 flex items-center justify-center">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-contain object-center"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-navy-950/90 border border-slate-200 dark:border-white/15 text-[11px] font-bold text-[#0F2758] dark:text-white shadow-sm">
                      {pillar.tag}
                    </span>
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-white text-[11px] font-bold shadow-md ${theme.badgeBg}`}>
                      {pillar.badge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#0F2758] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className={`text-xs font-bold mt-0.5 ${theme.subtitleColor}`}>
                      {pillar.subtitle}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.desc}
                    </p>

                    {/* Compact 4-Step Visual Grid */}
                    <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-navy-700 grid grid-cols-2 gap-2.5">
                      {pillar.workflow.map((w) => (
                        <div
                          key={w.step}
                          className="p-2.5 rounded-xl bg-white dark:bg-navy-850/80 border border-slate-200/80 dark:border-navy-700 shadow-sm"
                        >
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className={`w-4 h-4 rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0 ${theme.stepBg}`}>
                              {w.step}
                            </span>
                            <span className="text-xs font-bold text-[#0F2758] dark:text-white truncate">
                              {w.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug pl-5">
                            {w.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Concise Highlights */}
                    <div className="mt-4 space-y-1.5">
                      {pillar.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-200 font-medium">
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${theme.checkColor}`} />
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
                      className="btn-vibrant flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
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
                    className={`${idx === 0 ? 'flex-1' : 'w-full'} inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all text-white shadow-md ${
                      idx === 0
                        ? 'btn-primary'
                        : `bg-gradient-to-r ${theme.topBar} hover:brightness-105`
                    }`}
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Vibrant Dispatch Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#0F2758] via-[#1D4ED8] to-[#0284C7] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-amber-300" />
            </span>
            <span>
              <strong className="font-bold text-amber-300">Active Regions:</strong> Greater Noida (West) HQ • Delhi NCR • Gujarat • Pan-India
            </span>
          </div>
          <a
            href={`tel:${siteData.company.contact.phoneRaw}`}
            className="btn-vibrant px-4 py-2 rounded-full font-bold text-xs shrink-0"
          >
            Call: {siteData.company.contact.phone}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
