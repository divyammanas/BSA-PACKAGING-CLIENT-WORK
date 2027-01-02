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
            {reach.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {reach.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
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
              className={`glass-card relative overflow-hidden p-5 sm:p-6 rounded-2xl flex flex-col justify-between ${
                idx === 0 ? '!border-[rgba(0,200,245,0.45)] shadow-[0_0_28px_rgba(0,200,245,0.14)]' : ''
              }`}
            >
              <div
                className={`absolute top-0 left-0 right-0 h-[2px] ${
                  idx === 0
                    ? 'bg-gradient-to-r from-[#00C8F5] to-[#58DDF5]'
                    : 'bg-gradient-to-r from-[#075B86] to-transparent'
                }`}
              />
              <div>
                {idx === 0 && (
                  <div className="mb-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-[#00C8F5] to-[#08D9FF] text-[#030B17] shadow-[0_0_16px_rgba(0,200,245,0.3)]">
                      Central HQ
                    </span>
                  </div>
                )}

                <h3 className="font-display text-base sm:text-lg font-bold text-[#F7FAFF]">
                  {hub.region}
                </h3>
                <p className="text-xs text-[#71869C] mt-0.5">
                  {hub.state}
                </p>

                <div className="my-3 pb-2.5 border-b border-[rgba(93,180,218,0.15)]">
                  <span className="text-xs font-semibold text-[#00C8F5]">
                    {hub.role}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-[#A8B8CA]">
                  {hub.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00C8F5] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {idx === 0 && (
                <div className="mt-4 pt-3 border-t border-[rgba(93,180,218,0.15)] flex flex-wrap items-center gap-3">
                  <a
                    href="#facility-map"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#08D9FF] hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>See on Map</span>
                  </a>
                  <span className="text-[#526A82]">•</span>
                  <a
                    href={siteData.company.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A8B8CA] hover:text-[#08D9FF] hover:underline"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Interactive Dark Street Map */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
        >
          <FacilityMap />
        </motion.div>

        {/* GST Compliance Bar */}
        <div className="mt-10 glass-card-static p-5 sm:p-6 rounded-2xl border-[rgba(0,200,245,0.28)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.35)] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,200,245,0.16)]">
              <ShieldCheck className="w-5 h-5 text-[#00C8F5]" />
            </div>
            <div>
              <h4 className="font-display text-base font-bold text-[#F7FAFF]">
                GST Registered B2B Supplier
              </h4>
              <p className="text-xs sm:text-sm text-[#A8B8CA] mt-0.5">
                GSTIN: <span className="font-semibold text-[#58DDF5]">{siteData.company.gstin}</span> • Tax invoices &amp; E-Way bills on all dispatches.
              </p>
            </div>
          </div>

          <a
            href="#quote"
            className="btn-glass shrink-0 px-5 py-2.5 rounded-full text-xs inline-flex items-center gap-1.5"
          >
            <span>Vendor Onboarding</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#00C8F5]" />
          </a>
        </div>

      </div>
    </section>
  );
}
