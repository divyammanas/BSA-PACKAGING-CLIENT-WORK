import React from 'react';
import { motion } from 'framer-motion';
import {
  CupSoda, Utensils, Flame, Sparkles, Droplets, Shirt, Smile,
  ShieldAlert, Sprout, CheckCircle2, PackageCheck, ArrowRight
} from 'lucide-react';
import { siteData } from '../data/siteData';
import { useStore } from '../context/StoreContext';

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
  const { industryCategories } = useStore();

  return (
    <section
      id="industries"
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
            {industries.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {industries.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {industries.subtitle}
          </p>
        </motion.div>

        {/* 1. Compatible Pouch Formats */}
        <div className="mb-14">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#122347] dark:text-[#F8FAFC] mb-5 pb-3 border-b border-[#E2E8F0] dark:border-[#1E3254]">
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
                className="rounded-2xl bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all"
              >
                <div>
                  <div className="aspect-[4/4] w-full bg-white dark:bg-[#0F1A2E] overflow-hidden border-b border-[#E2E8F0] dark:border-[#1E3254] flex items-center justify-center p-1.5">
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
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#EAF3FA] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#38BDF8] mb-2">
                      {pouch.badge}
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#122347] dark:text-[#F8FAFC]">
                      {pouch.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                      {pouch.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3 border-t border-[#E2E8F0] dark:border-[#1E3254] flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] bg-white dark:bg-[#0F1A2E]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0" />
                  <span>Thermal Weld Compatible</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Supported Product Categories */}
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#122347] dark:text-[#F8FAFC] mb-5 pb-3 border-b border-[#E2E8F0] dark:border-[#1E3254]">
            Industries &amp; Liquids We Pack
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industryCategories.map((cat, idx) => {
              const IconComponent = iconMap[cat.icon] || PackageCheck;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] shadow-sm hover:shadow-md flex items-center gap-3.5 hover:border-[#1870B0]/40 dark:hover:border-[#38BDF8]/40 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EAF3FA] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#38BDF8] flex items-center justify-center shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#122347] dark:text-[#F8FAFC]">
                      {cat.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#475569] dark:text-[#CBD5E1]">
                      {cat.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Pilot Trial Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#122347] dark:bg-[#0F1A2E] text-white border border-[#1E3254] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl"
        >
          <div className="space-y-1">
            <span className="inline-block px-3 py-0.5 rounded-full bg-[#38BDF8]/20 text-[#7DD3FC] text-xs font-bold uppercase tracking-wider">
              Free Pilot Trial
            </span>
            <h4 className="font-display text-lg sm:text-xl font-extrabold text-white">
              Send 10–20 Empty Pouches for Free Sample Welding
            </h4>
          </div>
          <a
            href="#quote"
            className="btn-primary shrink-0 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <span>Request Sample Weld</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
