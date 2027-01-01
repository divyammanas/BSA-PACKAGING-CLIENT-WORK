import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquare, ArrowRight } from 'lucide-react';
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
      className="py-16 md:py-24 section-light-tinted border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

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
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#122347] dark:text-[#F8FAFC] tracking-tight">
            {faq.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]">
            {faq.subtitle}
          </p>
        </motion.div>

        <div className="space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-colors overflow-hidden bg-white dark:bg-[#132038] ${
                  isOpen
                    ? 'border-[#1870B0]/50 dark:border-[#38BDF8]/50 shadow-sm'
                    : 'border-[#E2E8F0] dark:border-[#1E3254] hover:border-[#CBD5E1] dark:hover:border-[#2E456B]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(idx)}
                  className="w-full py-4 px-5 sm:px-6 flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-[#1870B0]/30"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-sm sm:text-base font-semibold text-[#122347] dark:text-[#F8FAFC] leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 text-[#1870B0] dark:text-[#38BDF8]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed border-t border-[#E2E8F0] dark:border-[#1E3254]">
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-5 rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <MessageSquare className="w-5 h-5 text-[#059669] dark:text-[#34D399] shrink-0 hidden sm:block" />
            <p className="text-xs sm:text-sm font-medium text-[#122347] dark:text-[#F8FAFC]">
              Need custom spout dimensions or film testing?
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-5 py-2.5 rounded-full text-xs font-bold bg-[#059669] hover:bg-[#047857] text-white shadow-sm transition-all inline-flex items-center gap-1.5"
          >
            <span>Ask on WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
