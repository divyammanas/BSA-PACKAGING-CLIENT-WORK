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
  { bar: 'bg-[#1870B0] dark:bg-[#38BDF8]', label: 'text-[#1870B0] dark:text-[#38BDF8]' },
  { bar: 'bg-[#122347] dark:bg-[#1870B0]', label: 'text-[#122347] dark:text-[#7DD3FC]' },
  { bar: 'bg-[#1870B0] dark:bg-[#38BDF8]', label: 'text-[#1870B0] dark:text-[#38BDF8]' },
  { bar: 'bg-[#059669] dark:bg-[#10B981]', label: 'text-[#059669] dark:text-[#34D399]' }
];

export default function Hero() {
  const whatsappUrl = `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(siteData.company.contact.whatsappDefaultText)}`;

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const titleWords = siteData.hero.title.split(' ');
  const splitIdx = Math.max(2, titleWords.length - 3);
  const titleStart = titleWords.slice(0, splitIdx).join(' ');
  const titleHighlight = titleWords.slice(splitIdx).join(' ');

  return (
    <section className="relative pt-32 sm:pt-40 pb-16 md:pb-24 section-light-primary border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden">
      {/* Subtle Architectural Blue Wash */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-[#1870B0]/[0.07] dark:bg-[#38BDF8]/[0.08] blur-[110px]" />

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
                <Sparkles className="w-3.5 h-3.5 text-[#1870B0] dark:text-[#38BDF8]" />
                {siteData.hero.preBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] dark:bg-[#059669]/15 text-[#047857] dark:text-[#34D399] text-xs font-bold border border-[#A7F3D0] dark:border-[#10B981]/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>GST Registered</span>
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight text-[#122347] dark:text-[#F8FAFC] leading-[1.13]"
            >
              {titleStart}{' '}
              <span className="text-[#1870B0] dark:text-[#38BDF8]">{titleHighlight}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-4 text-base sm:text-lg text-[#475569] dark:text-[#CBD5E1] max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {siteData.hero.subtitle}
            </motion.p>

            {/* Primary Actions */}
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
                className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold"
              >
                <span>{siteData.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#gallery')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold bg-[#F1F5F9] hover:bg-[#EAF3FA] dark:bg-[#132038] dark:hover:bg-[#1E3254] text-[#122347] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-[#1E3254] transition-colors"
              >
                <span>{siteData.hero.ctaSecondary}</span>
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-bold text-white bg-[#059669] hover:bg-[#047857] shadow-sm transition-all"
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
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#475569] dark:text-[#CBD5E1]"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1870B0] dark:text-[#38BDF8] shrink-0" />
                <span>Direct Spout Supply</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1870B0] dark:text-[#38BDF8] shrink-0" />
                <span>Hot + Cold Seal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0" />
                <span>Pan-India Sample Kits</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Framed Showroom Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="p-px rounded-2xl bg-[#E2E8F0] dark:bg-[#1E3254] shadow-xl shadow-[#122347]/10 dark:shadow-black/30">
              <div className="rounded-[15px] overflow-hidden bg-white dark:bg-[#132038] group">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F5F9] dark:bg-[#0F1A2E] relative">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                    src={siteData.hero.showcaseImage.src}
                    alt={siteData.hero.showcaseImage.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Crisp Pills */}
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45, duration: 0.4 }}
                    className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-[#122347]/90 backdrop-blur-md text-white text-xs font-bold shadow-lg border border-white/15"
                  >
                    50+ Sealed Client Formats
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1870B0] text-white text-[11px] font-bold shadow-md"
                  >
                    30 Lakhs+ / Month
                  </motion.div>
                </div>
                <div className="px-4 py-3.5 bg-white dark:bg-[#132038] flex items-center justify-between gap-3 border-t border-[#E2E8F0] dark:border-[#1E3254]">
                  <p className="text-xs text-[#475569] dark:text-[#CBD5E1] leading-snug font-medium">
                    {siteData.hero.showcaseImage.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo('#factory-tour')}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EAF3FA] hover:bg-[#1870B0] dark:bg-[#1870B0]/20 dark:hover:bg-[#1870B0] text-xs font-bold text-[#1870B0] hover:text-white dark:text-[#38BDF8] dark:hover:text-white transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Process</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* 4-Column Specification Cards */}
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
                className="relative rounded-2xl overflow-hidden bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] shadow-sm hover:shadow-md p-5 sm:p-6 transition-all"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 ${accent.bar}`} />
                <div className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${accent.label}`}>
                  {item.highlight}
                </div>
                <div className="font-display text-xl font-extrabold text-[#122347] dark:text-[#F8FAFC]">
                  {item.label}
                </div>
                <div className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1">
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
