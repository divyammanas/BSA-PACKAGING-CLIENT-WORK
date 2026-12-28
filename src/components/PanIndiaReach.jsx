import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ShieldCheck, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { siteData } from '../data/siteData';
import FacilityMap from './FacilityMap';
import PanIndiaNetworkMap from './PanIndiaNetworkMap';

export default function PanIndiaReach() {
  const reach = siteData.reachAndTrust;

  return (
    <section
      id="reach"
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
            {reach.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0F2758] dark:text-white tracking-tight">
            {reach.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {reach.subtitle}
          </p>
        </motion.div>

        {/* Animated Pan-India Network Arc Map */}
        <PanIndiaNetworkMap />

        {/* 4 Regional Hubs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reach.hubs.map((hub, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className={`relative overflow-hidden p-5 sm:p-6 rounded-2xl border flex flex-col justify-between shadow-sm hover:shadow-md transition-all ${
                idx === 0
                  ? 'bg-gradient-to-b from-sky-50 via-white to-white dark:from-navy-900 dark:to-navy-900 border-sky-300 dark:border-sky-500/40'
                  : 'bg-white dark:bg-navy-900 border-sky-100 dark:border-navy-700'
              }`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                  idx === 0
                    ? 'from-[#2563EB] to-[#06B6D4]'
                    : idx === 1
                    ? 'from-[#0D9488] to-[#10B981]'
                    : idx === 2
                    ? 'from-[#F97316] to-[#F59E0B]'
                    : 'from-[#6366F1] to-[#0EA5E9]'
                }`}
              />
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#1870B0] dark:text-sky-400">
                    HUB 0{idx + 1}
                  </span>
                  {idx === 0 && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#182850] text-white">
                      Central HQ
                    </span>
                  )}
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold text-[#182850] dark:text-white">
                  {hub.region}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {hub.state}
                </p>

                <div className="my-3 pb-2.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-semibold text-[#1870B0] dark:text-sky-400">
                    {hub.role}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  {hub.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1870B0] dark:text-sky-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx === 0 && (
                <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
                  <a
                    href="#facility-map"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1870B0] dark:text-sky-400 hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>See on Map</span>
                  </a>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <a
                    href={siteData.company.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#1870B0] dark:hover:text-sky-400 hover:underline"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive Street Map */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <FacilityMap />
        </motion.div>

        {/* GST Compliance Bar */}
        <div className="mt-10 p-5 sm:p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#182850] dark:text-white">
                GST Registered B2B Supplier
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                GSTIN: <span className="font-semibold text-[#182850] dark:text-white">{siteData.company.gstin}</span> • Tax invoices &amp; E-Way bills on all dispatches.
              </p>
            </div>
          </div>

          <a
            href="#quote"
            className="shrink-0 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[#182850] dark:text-white border border-slate-300 dark:border-slate-700 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Vendor Onboarding</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
