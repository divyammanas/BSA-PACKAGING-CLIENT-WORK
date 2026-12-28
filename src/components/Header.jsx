import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, ArrowRight, Sun, Moon } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(siteData.company.contact.whatsappDefaultText)}`;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/85 dark:bg-[#07122E]/90 backdrop-blur-xl border-b border-sky-300/60 dark:border-sky-500/25 shadow-md shadow-sky-900/10 py-2'
          : 'bg-white/70 dark:bg-[#07122E]/75 backdrop-blur-lg border-b border-sky-200/60 dark:border-sky-500/15 py-2.5'
      }`}
    >
      {/* Vibrant Top Brand Accent Strip */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563EB] via-[#06B6D4] via-60% to-[#F97316]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Official BSA Packaging Logo (Enlarged) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center shrink-0 focus:outline-none focus:ring-2 focus:ring-[#1870B0] rounded-lg"
            aria-label="BSA Packaging Home"
          >
            <div className="dark:bg-white dark:px-3 dark:py-1.5 dark:rounded-lg transition-colors">
              <img
                src="/assets/bsa-logo.png"
                alt="BSA Packaging"
                className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {siteData.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3.5 py-2 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-[#0284C7] dark:hover:text-sky-300 hover:bg-sky-100/75 dark:hover:bg-sky-500/15 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-sky-200 dark:border-sky-500/30 bg-sky-50 hover:bg-sky-100 dark:bg-navy-900 dark:hover:bg-navy-800 text-[#0284C7] dark:text-amber-300 transition-colors shadow-sm"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with BSA Packaging on WhatsApp"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-sm shadow-emerald-500/30 transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-vibrant inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1870B0]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-[#09132B]/95 backdrop-blur-lg border-b border-sky-200 dark:border-sky-500/20 px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col space-y-1">
            {siteData.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2.5">
            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-primary w-full text-center py-3 rounded-lg text-sm font-semibold"
            >
              Request Bulk Quote &amp; Samples
            </a>
            <a
              href={`tel:${siteData.company.contact.phoneRaw}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            >
              <Phone className="w-4 h-4 text-[#1870B0] dark:text-sky-400" />
              <span>{siteData.company.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
