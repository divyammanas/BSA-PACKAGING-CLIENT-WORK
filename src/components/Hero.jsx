import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, MessageSquare, CheckCircle2, ShieldCheck, Cpu, Layers, Gauge, Globe2 } from 'lucide-react';
import { siteData } from '../data/siteData';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }
  })
};

const METRIC_ICONS = [ShieldCheck, Gauge, Layers, Globe2];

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
    <section className="relative pt-32 sm:pt-40 pb-16 md:pb-24 border-b border-[rgba(93,180,218,0.15)] overflow-hidden bg-[#030B17]">
      {/* Full-Width Atmospheric Industrial Manufacturing Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/assets/products/showroom-display.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-20 scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(110deg, rgba(3, 11, 23, 0.97) 0%, rgba(3, 11, 23, 0.91) 48%, rgba(7, 20, 38, 0.84) 100%)'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 72% 35%, rgba(0, 200, 245, 0.18) 0%, rgba(7, 91, 134, 0.08) 50%, transparent 80%)'
          }}
        />
        <div
          className="absolute -bottom-32 left-1/4 w-[680px] h-[300px] rounded-full blur-[120px] cyan-pulse-slow"
          style={{ background: 'rgba(0, 200, 245, 0.14)' }}
        />

        {/* Subtle Technical Circuit-Line Engineering Graphics */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.14]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1440 800"
        >
          <defs>
            <linearGradient id="heroCircuitLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C8F5" stopOpacity="0" />
              <stop offset="50%" stopColor="#08D9FF" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#075B86" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 180 H320 L370 230 H620" fill="none" stroke="url(#heroCircuitLine)" strokeWidth="1" />
          <path d="M1440 140 H1120 L1060 200 H820" fill="none" stroke="url(#heroCircuitLine)" strokeWidth="1" />
          <path d="M0 640 H260 L320 580 H560" fill="none" stroke="url(#heroCircuitLine)" strokeWidth="1" />
          <path d="M1440 620 H1140 L1090 570 H880" fill="none" stroke="url(#heroCircuitLine)" strokeWidth="1" />
          <circle cx="370" cy="230" r="3.5" fill="#00C8F5" />
          <circle cx="620" cy="230" r="2.5" fill="#58DDF5" />
          <circle cx="1060" cy="200" r="3.5" fill="#00C8F5" />
          <circle cx="820" cy="200" r="2.5" fill="#58DDF5" />
          <circle cx="320" cy="580" r="3.5" fill="#00C8F5" />
          <circle cx="1090" cy="570" r="3.5" fill="#00C8F5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Cinematic 2-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6"
            >
              <span className="section-pill">
                <Cpu className="w-3.5 h-3.5 text-[#00C8F5]" />
                {siteData.hero.preBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(7,91,134,0.3)] text-[#58DDF5] text-xs font-semibold border border-[rgba(0,200,245,0.3)]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00C8F5]" />
                <span>GST Registered</span>
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#F7FAFF] leading-[1.1]"
            >
              {titleStart}{' '}
              <span className="text-cyan-gradient">{titleHighlight}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mt-5 text-base sm:text-lg text-[#A8B8CA] max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              {siteData.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary Glass CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#quote')}
                className="btn-cyan w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm"
              >
                <span>{siteData.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollTo('#gallery')}
                className="btn-glass w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm"
              >
                <span>{siteData.hero.ctaSecondary}</span>
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm border-[rgba(0,200,245,0.35)]"
              >
                <MessageSquare className="w-4 h-4 text-[#00C8F5]" />
                <span>{siteData.hero.ctaWhatsApp}</span>
              </motion.a>
            </motion.div>

            {/* Quick Capabilities Strip */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-[#A8B8CA]"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00C8F5] shrink-0" />
                <span>Direct Spout Supply</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#00C8F5] shrink-0" />
                <span>Hot + Cold Seal</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#58DDF5] shrink-0" />
                <span>Pan-India Sample Kits</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Illuminated Glass Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-[#00C8F5]/55 via-[rgba(93,180,218,0.2)] to-[#075B86]/45 shadow-[0_0_40px_rgba(0,200,245,0.2)]">
              <div className="rounded-[15px] overflow-hidden bg-[#071426] group">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#091A2D] relative">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                    src={siteData.hero.showcaseImage.src}
                    alt={siteData.hero.showcaseImage.alt}
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle edge vignette only — keeps product colors completely authentic */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#030B17]/80 to-transparent" />

                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45, duration: 0.4 }}
                    className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#030B17]/85 backdrop-blur-md text-[#F7FAFF] text-[11px] sm:text-xs font-semibold border border-[rgba(0,200,245,0.35)] shadow-lg"
                  >
                    50+ Sealed Client Formats
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.4 }}
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2.5 sm:px-3 py-1 rounded-full bg-gradient-to-r from-[#00C8F5] to-[#08D9FF] text-[#030B17] text-[10px] sm:text-[11px] font-bold shadow-[0_0_20px_rgba(0,200,245,0.4)]"
                  >
                    30 Lakhs+ / Month
                  </motion.div>
                </div>

                <div className="px-4 py-3.5 bg-[#091A2D]/95 flex items-center justify-between gap-3 border-t border-[rgba(93,180,218,0.15)]">
                  <p className="text-xs text-[#A8B8CA] leading-snug font-medium">
                    {siteData.hero.showcaseImage.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo('#factory-tour')}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[rgba(0,200,245,0.12)] hover:bg-[#00C8F5] border border-[rgba(0,200,245,0.35)] text-xs font-bold text-[#58DDF5] hover:text-[#030B17] transition-all"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Process</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Dark Translucent Glassmorphism Statistics Cards */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {siteData.hero.trustStrip.map((item, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="glass-card relative rounded-2xl overflow-hidden p-5 sm:p-6"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C8F5]/80 via-[#08D9FF]/50 to-transparent" />
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#58DDF5]">
                    {item.highlight}
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-[rgba(0,200,245,0.1)] border border-[rgba(0,200,245,0.28)] flex items-center justify-center text-[#00C8F5] shadow-[0_0_16px_rgba(0,200,245,0.15)]">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div className="font-display text-xl sm:text-2xl font-extrabold text-[#F7FAFF] tracking-tight">
                  {item.label}
                </div>
                <div className="text-xs text-[#71869C] mt-1">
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
