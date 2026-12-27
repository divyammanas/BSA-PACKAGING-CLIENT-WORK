import React from 'react';
import { motion } from 'framer-motion';
import {
  CupSoda, Utensils, Flame, Sparkles, Droplets, Shirt, Smile,
  ShieldAlert, Sprout, CheckCircle2, PackageCheck, ArrowRight
} from 'lucide-react';
import { siteData } from '../data/siteData';

const iconMap = {
  CupSoda,
  Utensils,
  Flame,
  Sparkles,
  Droplets,
  Shirt,
  Smile,
  ShieldAlert,
  Sprout
};

export default function IndustriesPouchGrid() {
  const industries = siteData.industries;

  return (
    <section
      id="industries"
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
            {industries.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#182850] dark:text-white tracking-tight">
            {industries.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {industries.subtitle}
          </p>
        </motion.div>

        {/* 1. Compatible Pouch Formats */}
        <div className="mb-14">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#182850] dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
            Compatible Flexible Pouch Formats
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.pouchFormats.map((pouch, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-xl bg-slate-50/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="aspect-[4/4] w-full bg-[#EDF4FA] dark:bg-slate-800/80 overflow-hidden border-b border-[#D5E3F0] dark:border-slate-800 flex items-center justify-center p-1.5">
                    <motion.img
                      whileHover={{ scale: 1.04 }}
                      transition={{ duration: 0.35 }}
                      src={pouch.image}
                      alt={pouch.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-contain object-center"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-[#EBF4FA] dark:bg-slate-800 text-[#1870B0] dark:text-sky-400 mb-2">
                      {pouch.badge}
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#182850] dark:text-white">
                      {pouch.name}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {pouch.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-900">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Thermal Weld Compatible</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Supported Product Categories */}
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#182850] dark:text-white mb-5 pb-3 border-b border-slate-200 dark:border-slate-800">
            Industries &amp; Liquids We Pack
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.categories.map((cat, idx) => {
              const IconComponent = iconMap[cat.icon] || PackageCheck;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3.5 hover:border-[#1870B0]/50 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EBF4FA] dark:bg-slate-800 text-[#1870B0] dark:text-sky-400 flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#182850] dark:text-white">
                      {cat.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {cat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Concise Pilot Trial Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 p-6 sm:p-7 rounded-xl bg-[#182850] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-sky-300 block">
              Free Pilot Trial
            </span>
            <h4 className="font-display text-lg font-bold text-white">
              Send 10–20 Empty Pouches for Free Sample Welding
            </h4>
          </div>
          <a
            href="#quote"
            className="btn-primary shrink-0 px-5 py-3 rounded-lg font-semibold text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <span>Request Sample Weld</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
