import React from 'react';
import { motion } from 'framer-motion';
import { siteData } from '../data/siteData';

export default function LeadershipSection() {
  const { leadership } = siteData;

  return (
    <section
      id="leadership"
      className="bg-gradient-to-b from-[#0E2152] to-[#0A1638] text-white pt-16 pb-14 border-t border-sky-400/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Vibrant Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight uppercase">
            <span className="text-white">Meet Our </span>
            <span className="text-gradient-warm">Leadership</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F97316] mx-auto mt-3 rounded-full" />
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
              className="flex flex-col sm:flex-row items-center sm:items-center gap-6 text-center sm:text-left"
            >
              {/* Rounded Square Portrait Frame */}
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-2xl overflow-hidden bg-white border-2 border-[#1870B0]/60 shadow-lg shrink-0">
                <img
                  src={member.photo}
                  alt={`${member.name} — ${member.role}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Bio Details */}
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  {member.role}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed max-w-xs mx-auto sm:mx-0">
                  {member.bio}
                </p>
                <div className="w-8 h-0.5 bg-white/25 mx-auto sm:mx-0 pt-1 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
