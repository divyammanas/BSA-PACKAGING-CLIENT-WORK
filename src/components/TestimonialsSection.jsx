import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function TestimonialsSection() {
  const testimonials = siteData.testimonials;

  return (
    <section
      id="reviews"
      className="py-16 md:py-24 section-secondary border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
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
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F7FAFF] tracking-tight">
            {testimonials.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
            {testimonials.subtitle}
          </p>
        </motion.div>

        {/* Client Strip */}
        <div className="glass-card-static mb-10 p-5 rounded-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 items-center justify-items-center">
            {testimonials.clientLogos.map((client, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="w-full flex flex-col items-center justify-center p-3.5 rounded-xl bg-[#071426] border border-[rgba(93,180,218,0.15)]"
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
                  <div className="text-xs font-semibold text-[#F7FAFF]">{client.name}</div>
                  <div className="text-[11px] text-[#71869C]">{client.city}</div>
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
              className="glass-card p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.3)] text-[#58DDF5]">
                    {rev.serviceUsed}
                  </span>

                  <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#00C8F5] text-[#00C8F5]" />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#A8B8CA] leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[rgba(93,180,218,0.15)] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#F7FAFF]">
                    {rev.author}
                  </h4>
                  <p className="text-xs text-[#71869C]">
                    {rev.role}, <span className="font-medium text-[#A8B8CA]">{rev.company}</span>
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs text-[#71869C]">
                  <MapPin className="w-3.5 h-3.5 text-[#00C8F5]" />
                  <span>{rev.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-7 text-center text-xs text-[#71869C]">
          {testimonials.note}
        </div>

      </div>
    </section>
  );
}
