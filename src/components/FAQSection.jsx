import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageSquare, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const faq = siteData.faq;

  const toggleAccordion = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  const whatsappUrl = `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent('Hello BSA Packaging team, I have a question regarding direct spout supply, spout fixing, NRV valves & handles, or job work services.')}`;

  return (
    <section
      id="faq"
      className="relative py-16 md:py-24 section-elevated border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="section-pill mb-3">
            {faq.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#F7FAFF] tracking-tight">
            {faq.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A8B8CA]">
            {faq.subtitle}
          </p>
        </motion.div>

        <div className="space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border backdrop-blur-xl transition-all overflow-hidden ${
                  isOpen
                    ? 'bg-[rgba(12,32,52,0.88)] border-[rgba(0,200,245,0.45)] shadow-[0_0_24px_rgba(0,200,245,0.14)]'
                    : 'bg-[rgba(12,32,52,0.58)] border-[rgba(93,180,218,0.15)] hover:border-[rgba(0,200,245,0.3)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-4 px-5 sm:px-6 flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-[#00C8F5]/40"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#F7FAFF] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      isOpen
                        ? 'bg-[rgba(0,200,245,0.18)] border-[rgba(0,200,245,0.5)] text-[#08D9FF]'
                        : 'bg-[#071426] border-[rgba(93,180,218,0.25)] text-[#00C8F5]'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-3 text-xs sm:text-sm text-[#A8B8CA] leading-relaxed border-t border-[rgba(93,180,218,0.15)]">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 glass-card-static p-5 rounded-2xl border-[rgba(0,200,245,0.28)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <MessageSquare className="w-5 h-5 text-[#00C8F5] shrink-0 hidden sm:block" />
            <p className="text-xs sm:text-sm font-medium text-[#F7FAFF]">
              Need custom spout dimensions or film testing?
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyan shrink-0 px-5 py-2.5 rounded-full text-xs inline-flex items-center gap-1.5"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
