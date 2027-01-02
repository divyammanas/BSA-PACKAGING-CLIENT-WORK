import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/siteData';

export default function LeadershipSection() {
  const { leadership } = siteData;

  return (
    <section
      id="leadership"
      className="relative section-secondary text-[#F7FAFF] pt-16 pb-16 border-t border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[200px] rounded-full blur-[120px] opacity-35"
        style={{ background: 'rgba(0, 200, 245, 0.2)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">
            <span className="text-[#F7FAFF]">Meet Our </span>
            <span className="text-cyan-gradient">Leadership</span>
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-[#00C8F5] to-[#58DDF5] mx-auto mt-3 rounded-full shadow-[0_0_12px_rgba(0,200,245,0.6)]" />
        </motion.div>

        {/* 2 Director Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {leadership.members.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="glass-card p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left"
            >
              {/* Rounded Square Portrait Frame */}
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden bg-[#0D2035] border border-[rgba(0,200,245,0.4)] shadow-[0_0_24px_rgba(0,200,245,0.16)] shrink-0">
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bio Details */}
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F7FAFF]">
                  {member.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#00C8F5]">
                  {member.role}
                </p>
                <p className="text-sm text-[#A8B8CA] leading-relaxed max-w-xs mx-auto sm:mx-0">
                  {member.bio}
                </p>
                <div className="w-10 h-[2px] bg-[#078DBB] mx-auto sm:mx-0 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
