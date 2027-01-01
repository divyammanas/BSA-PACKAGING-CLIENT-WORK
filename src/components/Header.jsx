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
          ? 'bg-white/95 dark:bg-[#0A1120]/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#1E3254] shadow-sm py-2'
          : 'bg-white/90 dark:bg-[#0A1120]/90 backdrop-blur-sm border-b border-[#E2E8F0]/80 dark:border-[#1E3254]/80 py-2.5'
      }`}
    >
      {/* Crisp BSA Royal Blue Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#1870B0] dark:bg-[#38BDF8]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Official BSA Packaging Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center shrink-0 focus:outline-none focus:ring-2 focus:ring-[#1870B0] dark:focus:ring-[#38BDF8] rounded-lg"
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
                className="px-3.5 py-2 rounded-full text-sm font-semibold text-[#122347] dark:text-[#CBD5E1] hover:text-[#1870B0] dark:hover:text-[#38BDF8] hover:bg-[#EAF3FA] dark:hover:bg-[#132038] transition-colors"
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
              className="p-2.5 rounded-full border border-[#E2E8F0] dark:border-[#1E3254] bg-[#F1F5F9] hover:bg-[#EAF3FA] dark:bg-[#132038] dark:hover:bg-[#1E3254] text-[#122347] dark:text-[#38BDF8] transition-colors shadow-sm"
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
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-semibold text-white bg-[#059669] hover:bg-[#047857] shadow-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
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
              className="p-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E3254] bg-[#F1F5F9] dark:bg-[#132038] text-[#122347] dark:text-[#38BDF8]"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#122347] dark:text-[#F8FAFC] hover:bg-[#F1F5F9] dark:hover:bg-[#132038] focus:outline-none focus:ring-2 focus:ring-[#1870B0]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0F1A2E] border-b border-[#E2E8F0] dark:border-[#1E3254] px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col space-y-1">
            {siteData.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-[#122347] dark:text-[#F8FAFC] hover:bg-[#EAF3FA] dark:hover:bg-[#132038] hover:text-[#1870B0] dark:hover:text-[#38BDF8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#E2E8F0] dark:border-[#1E3254] flex flex-col gap-2.5">
            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-primary w-full text-center py-3 rounded-lg text-sm font-semibold"
            >
              Request Bulk Quote &amp; Samples
            </a>
            <a
              href={`tel:${siteData.company.contact.phoneRaw}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-[#122347] dark:text-[#F8FAFC] bg-[#F1F5F9] dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254]"
            >
              <Phone className="w-4 h-4 text-[#1870B0] dark:text-[#38BDF8]" />
              <span>{siteData.company.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
