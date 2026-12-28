import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, MessageSquare, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { siteData } from '../data/siteData';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
  })
};

const METRIC_ACCENTS = [
  {
    bar: 'from-[#2563EB] to-[#06B6D4]',
    label: 'text-[#0284C7] dark:text-sky-400',
    badge: 'bg-sky-50 dark:bg-sky-500/10'
  },
  {
    bar: 'from-[#F97316] to-[#F59E0B]',
    label: 'text-[#EA580C] dark:text-orange-400',
    badge: 'bg-orange-50 dark:bg-orange-500/10'
  },
  {
    bar: 'from-[#10B981] to-[#14B8A6]',
    label: 'text-[#059669] dark:text-emerald-400',
    badge: 'bg-emerald-50 dark:bg-emerald-500/10'
  },
  {
    bar: 'from-[#6366F1] to-[#0EA5E9]',
    label: 'text-[#4F46E5] dark:text-indigo-400',
    badge: 'bg-indigo-50 dark:bg-indigo-500/10'
  }
];

export default function Hero() {
  const whatsappUrl = `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(siteData.company.contact.whatsappDefaultText)}`;

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Highlight last phrase in vibrant gradient for visual punch
  const titleWords = siteData.hero.title.split(' ');
  const splitIdx = Math.max(2, titleWords.length - 3);
  const titleStart = titleWords.slice(0, splitIdx).join(' ');
  const titleHighlight = titleWords.slice(splitIdx).join(' ');

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 md:pb-24 section-light-primary border-b border-sky-200/80 dark:border-sky-500/20 transition-colors duration-200 overflow-hidden">
      {/* Vibrant Soft Radial Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-sky-400/25 dark:bg-sky-500/20 blur-[100px]" />
      <div className="pointer-events-none absolute top-16 -right-24 w-[380px] h-[380px] rounded-full bg-orange-400/20 dark:bg-orange-500/15 blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Executive 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-5"
            >
              <span className="section-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#0284C7] dark:text-sky-300" />
                {siteData.hero.preBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-200 dark:border-emerald-500/30 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>GST Registered</span>
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight text-[#0F2758] dark:text-white leading-[1.13]"
            >
              {titleStart}{' '}
              <span className="text-gradient-vibrant">{titleHighlight}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {siteData.hero.subtitle}
            </motion.p>

            {/* Vibrant Primary Actions */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#quote')}
                className="btn-vibrant w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold"
              >
                <span>{siteData.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#gallery')}
                className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold"
              >
                <span>{siteData.hero.ctaSecondary}</span>
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-md shadow-emerald-500/25 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{siteData.hero.ctaWhatsApp}</span>
              </motion.a>
            </motion.div>

            {/* Quick Visual Tags */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] dark:text-sky-400 shrink-0" />
                <span>Direct Spout Supply</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#F97316] dark:text-orange-400 shrink-0" />
                <span>Hot + Cold Seal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                <span>Pan-India Sample Kits</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Vibrant Framed Showroom Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="p-[2px] rounded-2xl bg-gradient-to-br from-[#2563EB] via-[#06B6D4] to-[#F97316] shadow-xl shadow-sky-900/15">
              <div className="rounded-[14px] overflow-hidden bg-white dark:bg-navy-900 group">
                <div className="aspect-[4/3] w-full overflow-hidden bg-sky-50 dark:bg-navy-850 relative">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                    src={siteData.hero.showcaseImage.src}
                    alt={siteData.hero.showcaseImage.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Floating Vibrant Pills */}
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45, duration: 0.4 }}
                    className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#0F2758] to-[#0284C7] text-white text-xs font-bold shadow-lg border border-white/20"
                  >
                    50+ Sealed Client Formats
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="absolute top-3 right-3 px-3 py-1 rounded-full bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-white text-[11px] font-bold shadow-md"
                  >
                    30 Lakhs+ / Month
                  </motion.div>
                </div>
                <div className="px-4 py-3.5 bg-white dark:bg-navy-900 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug font-medium">
                    {siteData.hero.showcaseImage.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo('#factory-tour')}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-100 hover:bg-sky-200 dark:bg-sky-500/20 dark:hover:bg-sky-500/30 text-xs font-bold text-[#0284C7] dark:text-sky-300 transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Process</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Vibrant 4-Column Specification Cards */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {siteData.hero.trustStrip.map((item, idx) => {
            const accent = METRIC_ACCENTS[idx % METRIC_ACCENTS.length];
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className={`relative rounded-2xl overflow-hidden ${accent.badge} bg-white/90 dark:bg-navy-900/90 border border-white/80 dark:border-white/10 shadow-md shadow-sky-900/5 p-5 sm:p-6 transition-all`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accent.bar}`} />
                <div className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${accent.label}`}>
                  {item.highlight}
                </div>
                <div className="font-display text-xl font-extrabold text-[#0F2758] dark:text-white">
                  {item.label}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {item.subtext}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
