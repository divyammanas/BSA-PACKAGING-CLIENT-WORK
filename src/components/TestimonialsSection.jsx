import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function TestimonialsSection() {
  const testimonials = siteData.testimonials;

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 section-light-primary border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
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
          <span className="section-pill mb-3">
            {testimonials.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {testimonials.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {testimonials.subtitle}
          </p>
        </motion.div>

        {/* Client Strip */}
        <div className="mb-10 p-5 rounded-2xl bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 items-center justify-items-center">
            {testimonials.clientLogos.map((client, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="w-full flex flex-col items-center justify-center p-3.5 rounded-xl bg-white dark:bg-[#0F1A2E] border border-[#E2E8F0] dark:border-[#1E3254]"
              >
                <img
                  src={`/assets/clients/client-${idx + 1}.svg`}
                  alt={`${client.name} Logo`}
                  className="h-7 max-w-[130px] object-contain opacity-85"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="text-center mt-2">
                  <div className="text-xs font-semibold text-[#122347] dark:text-white">{client.name}</div>
                  <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{client.city}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.reviews.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="p-6 rounded-2xl bg-[#F8FAFC] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EAF3FA] dark:bg-[#1870B0]/20 text-[#1870B0] dark:text-[#38BDF8]">
                    {rev.serviceUsed}
                  </span>

                  <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#122347] dark:text-white">
                    {rev.author}
                  </h4>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {rev.role}, <span className="font-medium text-[#475569] dark:text-[#CBD5E1]">{rev.company}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <MapPin className="w-3.5 h-3.5 text-[#1870B0] dark:text-[#38BDF8]" />
                  <span>{rev.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-7 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
          {testimonials.note}
        </div>

      </div>
    </section>
  );
}
