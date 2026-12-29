import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function SpoutCatalog({ onSelectSpout }) {
  const [activeConfigTab, setActiveConfigTab] = useState('both');
  const catalog = siteData.spoutCatalog;
  const { spoutTypes, specialtyCaps } = useStore();

  const handleRequestSample = (spoutType) => {
    if (onSelectSpout) {
      onSelectSpout(spoutType);
    }
    const quoteEl = document.querySelector('#quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="spout-catalog"
      className="py-16 md:py-24 section-light-tinted border-b border-sky-200/80 dark:border-sky-500/20 transition-colors duration-200 overflow-hidden"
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
          <span className="section-pill-warm mb-3">
            {catalog.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F2758] dark:text-white tracking-tight">
            {catalog.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {catalog.subtitle}
          </p>
        </motion.div>

        {/* Part A: Spout Types */}
        <div className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#182850] dark:text-white">
              Spout Product Range
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Direct Supply &amp; Custom Colors (8.5mm – 28mm)
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {spoutTypes.length === 0 && (
              <div className="lg:col-span-2 p-8 rounded-2xl bg-white dark:bg-navy-900 border border-dashed border-sky-300 dark:border-navy-700 text-center text-sm text-slate-600 dark:text-slate-300">
                No spout products are currently listed. Add products anytime from the Admin Panel.
              </div>
            )}
            {spoutTypes.map((type, idx) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl bg-white dark:bg-navy-900 border overflow-hidden flex flex-col justify-between shadow-md shadow-sky-900/5 transition-all hover:shadow-xl ${
                  idx === 1
                    ? 'border-orange-300 dark:border-orange-500/40'
                    : 'border-sky-200 dark:border-sky-500/30'
                }`}
              >
                <div>
                  <div className={`h-1.5 w-full bg-gradient-to-r ${idx === 1 ? 'from-[#F97316] to-[#F59E0B]' : 'from-[#2563EB] to-[#06B6D4]'}`} />
                  <div className="relative aspect-[4/3] w-full bg-[#EDF4FA] dark:bg-navy-850 overflow-hidden border-b border-sky-100 dark:border-navy-700 flex items-center justify-center">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.35 }}
                      src={type.image}
                      alt={type.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                    <span className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-white text-[11px] font-bold shadow-md ${idx === 1 ? 'bg-gradient-to-r from-[#F97316] to-[#F59E0B]' : 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4]'}`}>
                      {type.highlight}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#1870B0] dark:text-sky-400">
                        {type.tag}
                      </span>
                      {type.featuredBadge && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#EBF4FA] dark:bg-slate-800 text-[#1870B0] dark:text-sky-300">
                          {type.featuredBadge}
                        </span>
                      )}
                    </div>

                    <h4 className="font-display text-xl font-bold text-[#182850] dark:text-white">
                      {type.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {type.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {type.specs.map((s, sIdx) => (
                        <div key={sIdx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">{s.label}</span>
                          <span className="text-[#182850] dark:text-slate-100 font-medium sm:text-right">{s.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
                      {type.applications.map((app, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded text-xs bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleRequestSample(
                        idx === 0
                          ? 'Standard Screw-Cap Spouts (Multiple mm sizes)'
                          : idx === 1
                          ? 'Flip-Top Spouts (Anti-Loss / Chaayos-Style)'
                          : type.name
                      )
                    }
                    className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                      idx % 2 === 1 ? 'btn-vibrant' : 'btn-primary'
                    }`}
                  >
                    <span>
                      Request {idx === 0 ? 'Screw-Cap' : idx === 1 ? 'Flip-Top' : 'Bulk'} Samples
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Specialty Hardware Strip */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {specialtyCaps.map((spec, idx) => (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -3 }}
                className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm"
              >
                <div className="w-full sm:w-32 aspect-[4/3] sm:aspect-square rounded-lg overflow-hidden bg-[#EDF4FA] dark:bg-slate-800 border border-[#D5E3F0] dark:border-slate-700 shrink-0 flex items-center justify-center">
                  <img
                    src={spec.image}
                    alt={spec.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-[#1870B0] dark:text-sky-400">
                    {spec.tag}
                  </span>
                  <h4 className="font-display text-base font-bold text-[#182850] dark:text-white mt-0.5">
                    {spec.name}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {spec.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Part B: Animated Assembled vs Unassembled Switcher */}
        <div className="pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#182850] dark:text-white">
                Assembled vs. Unassembled Supply
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                Pick the format that matches your filling machine.
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-stretch sm:self-start max-w-full overflow-x-auto">
              {[
                { key: 'both', label: 'Compare Both' },
                { key: 'assembled', label: 'Assembled' },
                { key: 'unassembled', label: 'Unassembled' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveConfigTab(tab.key)}
                  className={`shrink-0 px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    activeConfigTab === tab.key
                      ? 'bg-white dark:bg-slate-900 text-[#182850] dark:text-white shadow-sm font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#182850] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className={`grid grid-cols-1 ${activeConfigTab === 'both' ? 'md:grid-cols-2' : 'max-w-2xl'} gap-6 items-stretch`}
          >
            <AnimatePresence mode="popLayout">
              {catalog.configurations
                .filter((cfg) => activeConfigTab === 'both' || activeConfigTab === cfg.id)
                .map((cfg, idx) => (
                  <motion.div
                    key={cfg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-semibold text-[#1870B0] dark:text-sky-400">
                          {cfg.id === 'assembled' ? 'Option 01' : 'Option 02'}
                        </span>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded">
                          {cfg.badge}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-bold text-[#182850] dark:text-white">
                        {cfg.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {cfg.subtext}
                      </p>

                      <div className="my-4 aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#EDF4FA] dark:bg-slate-800 border border-[#D5E3F0] dark:border-slate-800 flex items-center justify-center">
                        <img
                          src={cfg.image}
                          alt={cfg.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
                          <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-0.5">
                            Best For
                          </span>
                          <p className="text-[#182850] dark:text-white font-semibold text-xs sm:text-sm">
                            {cfg.recommendedFor}
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {cfg.desc}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {cfg.advantages.map((adv, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                              <CheckCircle2 className="w-4 h-4 text-[#1870B0] dark:text-sky-400 shrink-0 mt-0.5" />
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() =>
                          handleRequestSample(
                            cfg.id === 'assembled'
                              ? 'Assembled Spouts (Cap Pre-Attached)'
                              : 'Unassembled Spouts (Loose Caps for Top Filling)'
                          )
                        }
                        className={`w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                          cfg.id === 'assembled' ? 'btn-primary' : 'btn-vibrant'
                        }`}
                      >
                        Select {cfg.name}
                      </button>
                    </div>
                  </motion.div>
                ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
