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
            {reach.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {reach.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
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
              className={`relative overflow-hidden p-5 sm:p-6 rounded-2xl border flex flex-col justify-between shadow-sm hover:shadow-md transition-all bg-[#F8FAFC] dark:bg-[#132038] ${
                idx === 0
                  ? 'border-[#1870B0]/50 dark:border-[#38BDF8]/50'
                  : 'border-[#E2E8F0] dark:border-[#1E3254]'
              }`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  idx === 0 ? 'bg-[#1870B0] dark:bg-[#38BDF8]' : 'bg-[#CBD5E1] dark:bg-[#1E3254]'
                }`}
              />
              <div>
                {idx === 0 && (
                  <div className="mb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#1870B0] text-white">
                      Central HQ
                    </span>
                  </div>
                )}

                <h3 className="font-display text-base sm:text-lg font-bold text-[#122347] dark:text-[#F8FAFC]">
                  {hub.region}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                  {hub.state}
                </p>

                <div className="my-3 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E3254]">
                  <span className="text-xs font-semibold text-[#1870B0] dark:text-[#38BDF8]">
                    {hub.role}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                  {hub.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx === 0 && (
                <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#1E3254] flex flex-wrap items-center gap-3">
                  <a
                    href="#facility-map"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1870B0] dark:text-[#38BDF8] hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>See on Map</span>
                  </a>
                  <span className="text-[#CBD5E1] dark:text-[#2E456B]">•</span>
                  <a
                    href={siteData.company.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:text-[#1870B0] dark:hover:text-[#38BDF8] hover:underline"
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
        <div className="mt-10 p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] dark:bg-[#059669]/15 border border-[#A7F3D0] dark:border-[#10B981]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#059669] dark:text-[#34D399]" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#122347] dark:text-[#F8FAFC]">
                GST Registered B2B Supplier
              </h4>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] mt-0.5">
                GSTIN: <span className="font-semibold text-[#122347] dark:text-white">{siteData.company.gstin}</span> • Tax invoices &amp; E-Way bills on all dispatches.
              </p>
            </div>
          </div>

          <a
            href="#quote"
            className="shrink-0 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white dark:bg-[#0F1A2E] hover:bg-[#EAF3FA] dark:hover:bg-[#1E3254] text-[#122347] dark:text-white border border-[#E2E8F0] dark:border-[#1E3254] transition-colors inline-flex items-center gap-1.5"
          >
            <span>Vendor Onboarding</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
