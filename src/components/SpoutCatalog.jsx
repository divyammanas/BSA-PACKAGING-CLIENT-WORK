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

  // Promote Anti-Choke / Easy-Grip Flower Cap right beside the big Screw-Cap card
  const flowerCapItem = specialtyCaps.find(
    (c) => c.id === 'anti-choke' || c.name?.toLowerCase().includes('flower')
  );
  const remainingSpecialty = specialtyCaps.filter((c) => c !== flowerCapItem);

  const primaryCards = [
    ...spoutTypes,
    ...(flowerCapItem &&
    !spoutTypes.some((p) => p.id === 'anti-choke' || p.name?.toLowerCase().includes('flower'))
      ? [
          {
            id: flowerCapItem.id,
            name: flowerCapItem.name,
            tag: flowerCapItem.tag || 'Child-Safe & Easy Twist',
            image: flowerCapItem.image,
            imageAlt: flowerCapItem.imageAlt,
            highlight: 'Child-Safe Flower Cap',
            featuredBadge: 'Easy Wet-Hand Twist',
            description: flowerCapItem.desc,
            specs: [
              { label: 'Cap Design', value: 'Wide Winged Anti-Choke Flower' },
              { label: 'Nozzle Compatibility', value: '8.5 mm Double Channel Nozzle' },
              { label: 'Colors', value: 'Std White, Blue, Green, Red, Black, Yellow, Orange' },
              { label: 'Supply', value: 'Assembled / Unassembled' }
            ],
            applications: ['Kids Yogurt', 'Purees', 'Juices', 'Sauces', 'Handwash']
          }
        ]
      : [])
  ];

  // Keep layout perfectly balanced with 2 cards side by side (or 3 columns when 3+ cards exist)
  const gridColsClass =
    primaryCards.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'md:grid-cols-2';

  return (
    <section
      id="spout-catalog"
      className="py-16 md:py-24 section-light-tinted border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="section-pill mb-3">
            {catalog.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {catalog.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {catalog.subtitle}
          </p>
        </motion.div>

        {/* Part A: Spout Product Range (Screw-Cap + Flower Cap Side by Side) */}
        <div className="mb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 pb-3 border-b border-[#CBD5E1] dark:border-[#1E3254]">
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#122347] dark:text-[#F8FAFC]">
              Spout Product Range
            </h3>
            <span className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              Direct Supply &amp; Custom Colors (5.5 mm – 38 mm)
            </span>
          </div>

          <div className={`grid grid-cols-1 ${gridColsClass} gap-8 items-stretch`}>
            {primaryCards.length === 0 && (
              <div className="md:col-span-2 p-8 rounded-2xl bg-white dark:bg-[#132038] border border-dashed border-[#CBD5E1] dark:border-[#1E3254] text-center text-sm text-[#475569] dark:text-[#CBD5E1]">
                No spout products are currently listed. Add products anytime from the Admin Panel.
              </div>
            )}
            {primaryCards.map((type, idx) => (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] overflow-hidden flex flex-col justify-between shadow-sm transition-all hover:shadow-lg"
              >
                <div>
                  <div className={`h-1.5 w-full ${idx % 2 === 1 ? 'bg-[#1870B0] dark:bg-[#38BDF8]' : 'bg-[#122347] dark:bg-[#1870B0]'}`} />
                  <div className="relative aspect-[4/3] w-full bg-[#F8FAFC] dark:bg-[#0F1A2E] overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.35 }}
                      src={type.image}
                      alt={type.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                    <span
                      className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-md ${
                        idx % 2 === 1
                          ? 'bg-[#1870B0] text-white'
                          : 'bg-[#122347] text-white'
                      }`}
                    >
                      {type.highlight}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[#1870B0] dark:text-[#38BDF8]">
                        {type.tag}
                      </span>
                      {type.featuredBadge && (
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#EAF3FA] dark:bg-[#1870B0]/20 text-[#122347] dark:text-[#7DD3FC]">
                          {type.featuredBadge}
                        </span>
                      )}
                    </div>

                    <h4 className="font-display text-xl font-bold text-[#122347] dark:text-[#F8FAFC]">
                      {type.name}
                    </h4>
                    <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {type.description}
                    </p>

                    {type.specs && type.specs.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#1E3254] divide-y divide-[#E2E8F0] dark:divide-[#1E3254] text-xs">
                        {type.specs.map((s, sIdx) => (
                          <div key={sIdx} className="py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span className="text-[#64748B] dark:text-[#94A3B8] font-semibold">{s.label}</span>
                            <span className="text-[#122347] dark:text-[#F8FAFC] font-medium sm:text-right">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {type.applications && type.applications.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#1E3254] flex flex-wrap gap-1.5">
                        {type.applications.map((app, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F1F5F9] dark:bg-[#0F1A2E] text-[#122347] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#1E3254]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => handleRequestSample(type.name)}
                    className="btn-primary w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <span>
                      Request{' '}
                      {type.id === 'screw-cap'
                        ? 'Screw-Cap'
                        : type.id === 'flip-top'
                        ? 'Flip-Top'
                        : type.id === 'anti-choke'
                        ? 'Flower-Cap'
                        : 'Bulk'}{' '}
                      Samples
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Remaining Specialty Hardware Strip (centered cleanly when 1 item) */}
          {remainingSpecialty.length > 0 && (
            <div
              className={`mt-6 grid grid-cols-1 ${
                remainingSpecialty.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl mx-auto'
              } gap-6 items-stretch`}
            >
              {remainingSpecialty.map((spec, idx) => (
                <motion.div
                  key={spec.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                  className="h-full p-5 rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] flex flex-col sm:flex-row items-center gap-5 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="w-full sm:w-32 sm:h-32 aspect-square rounded-xl overflow-hidden bg-[#F8FAFC] dark:bg-[#0F1A2E] border border-[#E2E8F0] dark:border-[#1E3254] shrink-0 flex items-center justify-center">
                    <img
                      src={spec.image}
                      alt={spec.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <span className="text-[11px] font-bold text-[#1870B0] dark:text-[#38BDF8]">
                      {spec.tag}
                    </span>
                    <h4 className="font-display text-base font-bold text-[#122347] dark:text-[#F8FAFC] mt-0.5">
                      {spec.name}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {spec.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Part B: Animated Assembled vs Unassembled Switcher */}
        <div className="pt-10 border-t border-[#CBD5E1] dark:border-[#1E3254]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#122347] dark:text-[#F8FAFC]">
                Assembled vs. Unassembled Supply
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] mt-1">
                Pick the format that matches your filling machine.
              </p>
            </div>

            <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] shadow-sm self-stretch sm:self-start max-w-full overflow-x-auto">
              {[
                { key: 'both', label: 'Compare Both' },
                { key: 'assembled', label: 'Assembled' },
                { key: 'unassembled', label: 'Unassembled' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveConfigTab(tab.key)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    activeConfigTab === tab.key
                      ? 'bg-[#1870B0] text-white shadow-sm'
                      : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#122347] dark:hover:text-white'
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
                .map((cfg) => (
                  <motion.div
                    key={cfg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="text-xs font-bold text-[#1870B0] dark:text-[#38BDF8]">
                          {cfg.id === 'assembled' ? 'Option 01' : 'Option 02'}
                        </span>
                        <span className="text-xs font-bold text-[#122347] dark:text-[#7DD3FC] bg-[#EAF3FA] dark:bg-[#1870B0]/20 px-2.5 py-0.5 rounded-full">
                          {cfg.badge}
                        </span>
                      </div>

                      <h4 className="font-display text-xl font-bold text-[#122347] dark:text-[#F8FAFC]">
                        {cfg.name}
                      </h4>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                        {cfg.subtext}
                      </p>

                      <div className="my-4 aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F8FAFC] dark:bg-[#0F1A2E] border border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center">
                        <img
                          src={cfg.image}
                          alt={cfg.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="space-y-3 text-sm">
                        <div className="p-3 rounded-xl bg-[#EAF3FA] dark:bg-[#0F1A2E] border border-[#1870B0]/20 dark:border-[#1E3254]">
                          <span className="text-[11px] uppercase tracking-wider text-[#1870B0] dark:text-[#38BDF8] font-bold block mb-0.5">
                            Best For
                          </span>
                          <p className="text-[#122347] dark:text-[#F8FAFC] font-semibold text-xs sm:text-sm">
                            {cfg.recommendedFor}
                          </p>
                        </div>

                        <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1]">
                          {cfg.desc}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {cfg.advantages.map((adv, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-[#122347] dark:text-[#CBD5E1]">
                              <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                              <span>{adv}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254]">
                      <button
                        type="button"
                        onClick={() =>
                          handleRequestSample(
                            cfg.id === 'assembled'
                              ? 'Assembled Spouts (Cap Pre-Attached)'
                              : 'Unassembled Spouts (Loose Caps for Top Filling)'
                          )
                        }
                        className="btn-vibrant w-full py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all"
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
