import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, MapPin, SlidersHorizontal } from 'lucide-react';
import { siteData } from '../data/siteData';

const CARD_THEMES = [
  {
    topBar: 'bg-[#1870B0] dark:bg-[#38BDF8]',
    badgeBg: 'bg-[#1870B0] text-white',
    stepBg: 'bg-[#1870B0] text-white',
    subtitleColor: 'text-[#1870B0] dark:text-[#38BDF8]',
    checkColor: 'text-[#059669] dark:text-[#34D399]',
    btnClass: 'btn-primary'
  },
  {
    topBar: 'bg-[#122347] dark:bg-[#1870B0]',
    badgeBg: 'bg-[#122347] text-white',
    stepBg: 'bg-[#122347] dark:bg-[#1870B0] text-white',
    subtitleColor: 'text-[#122347] dark:text-[#7DD3FC]',
    checkColor: 'text-[#059669] dark:text-[#34D399]',
    btnClass: 'btn-vibrant'
  },
  {
    topBar: 'bg-[#1870B0] dark:bg-[#38BDF8]',
    badgeBg: 'bg-[#1870B0] text-white',
    stepBg: 'bg-[#1870B0] text-white',
    subtitleColor: 'text-[#1870B0] dark:text-[#38BDF8]',
    checkColor: 'text-[#059669] dark:text-[#34D399]',
    btnClass: 'btn-primary'
  },
  {
    topBar: 'bg-[#059669] dark:bg-[#10B981]',
    badgeBg: 'bg-[#059669] text-white',
    stepBg: 'bg-[#059669] text-white',
    subtitleColor: 'text-[#059669] dark:text-[#34D399]',
    checkColor: 'text-[#059669] dark:text-[#34D399]',
    btnClass: 'btn-vibrant'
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
      className="py-16 md:py-24 section-light-primary border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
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
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {siteData.businessPillars.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {siteData.businessPillars.subtitle}
          </p>
        </motion.div>

        {/* 4 Service Cards */}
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
                className="relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] dark:border-[#1E3254] bg-[#F8FAFC] dark:bg-[#132038] overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                {/* Top Accent Bar */}
                <div className={`h-1.5 w-full ${theme.topBar}`} />

                <div>
                  {/* Visual Photo Banner */}
                  <div className="relative aspect-[4/3] w-full bg-white dark:bg-[#0F1A2E] overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-contain object-center"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#0F1A2E]/90 border border-[#E2E8F0] dark:border-[#1E3254] text-[11px] font-bold text-[#122347] dark:text-[#F8FAFC] shadow-sm">
                      {pillar.tag}
                    </span>
                    <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-bold shadow-md ${theme.badgeBg}`}>
                      {pillar.badge}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#122347] dark:text-[#F8FAFC]">
                      {pillar.title}
                    </h3>
                    <p className={`text-xs font-bold mt-0.5 ${theme.subtitleColor}`}>
                      {pillar.subtitle}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {pillar.desc}
                    </p>

                    {/* Compact 4-Step Visual Grid */}
                    <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] grid grid-cols-2 gap-2.5">
                      {pillar.workflow.map((w) => (
                        <div
                          key={w.step}
                          className="p-2.5 rounded-xl bg-white dark:bg-[#0F1A2E] border border-[#E2E8F0] dark:border-[#1E3254]"
                        >
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${theme.stepBg}`}>
                              {w.step}
                            </span>
                            <span className="text-xs font-bold text-[#122347] dark:text-[#F8FAFC] truncate">
                              {w.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] leading-snug pl-5">
                            {w.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Concise Highlights */}
                    <div className="mt-4 space-y-1.5">
                      {pillar.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#475569] dark:text-[#CBD5E1] font-medium">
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
                    className={`${idx === 0 ? 'flex-1' : 'w-full'} inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all ${theme.btnClass}`}
                  >
                    <span>{pillar.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Regions Dispatch Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#122347] dark:bg-[#0F1A2E] text-white border border-[#1E3254] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#1870B0]/30 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#38BDF8]" />
            </span>
            <span>
              <strong className="font-bold text-[#38BDF8]">Active Regions:</strong> Greater Noida (West) HQ • Delhi NCR • Gujarat • Pan-India
            </span>
          </div>
          <a
            href={`tel:${siteData.company.contact.phoneRaw}`}
            className="btn-primary px-4 py-2 rounded-full font-bold text-xs shrink-0"
          >
            Call: {siteData.company.contact.phone}
          </a>
        </motion.div>

      </div>
    </section>
  );
}
