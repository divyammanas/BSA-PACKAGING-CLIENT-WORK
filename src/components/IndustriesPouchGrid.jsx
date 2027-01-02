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
      className="relative py-16 md:py-24 section-midnight border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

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
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {industries.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
            {industries.subtitle}
          </p>
        </motion.div>

        {/* 1. Compatible Pouch Formats */}
        <div className="mb-14">
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7FAFF] mb-5 pb-3 border-b border-[rgba(93,180,218,0.18)]">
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
                className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/4] w-full bg-[#071426] overflow-hidden border-b border-[rgba(93,180,218,0.15)] flex items-center justify-center p-1.5">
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
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[rgba(0,200,245,0.1)] border border-[rgba(0,200,245,0.3)] text-[#58DDF5] mb-2">
                      {pouch.badge}
                    </span>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#F7FAFF]">
                      {pouch.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#A8B8CA] leading-relaxed">
                      {pouch.desc}
                    </p>
                  </div>
                </div>
                <div className="px-4 sm:px-5 py-3 border-t border-[rgba(93,180,218,0.15)] flex items-center gap-1.5 text-xs font-medium text-[#A8B8CA] bg-[#071426]/65">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00C8F5] shrink-0" />
                  <span>Thermal Weld Compatible</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 2. Supported Product Categories */}
        <div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#F7FAFF] mb-5 pb-3 border-b border-[rgba(93,180,218,0.18)]">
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
                  className="glass-card p-4 sm:p-5 rounded-2xl flex items-center gap-3.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.3)] text-[#00C8F5] flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,200,245,0.12)]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-[#F7FAFF]">
                      {cat.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#71869C]">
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
          className="mt-10 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#071426] via-[#091A2D] to-[#0D2035] border border-[rgba(0,200,245,0.35)] shadow-[0_0_36px_rgba(0,200,245,0.14)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="space-y-1.5">
            <span className="section-pill">
              Free Pilot Trial
            </span>
            <h4 className="font-display text-lg sm:text-xl font-extrabold text-[#F7FAFF]">
              Send 10–20 Empty Pouches for Free Sample Welding
            </h4>
          </div>
          <a
            href="#quote"
            className="btn-cyan shrink-0 px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2"
          >
            <span>Request Sample Weld</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
