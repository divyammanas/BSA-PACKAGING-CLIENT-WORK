import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const item of siteData.navigation) {
        const el = document.querySelector(item.href);
        if (el && el.offsetTop <= scrollPos) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${siteData.company.contact.whatsappNumber}?text=${encodeURIComponent(siteData.company.contact.whatsappDefaultText)}`;

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveHref(href);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#030B17]/88 backdrop-blur-xl border-b border-[rgba(0,200,245,0.22)] shadow-[0_8px_32px_rgba(0,0,0,0.45)] py-2'
          : 'bg-[#030B17]/55 backdrop-blur-md border-b border-[rgba(93,180,218,0.12)] py-3'
      }`}
    >
      {/* Thin Electric Cyan Horizon Line */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00C8F5]/75 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">

          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveHref('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 focus:outline-none focus:ring-2 focus:ring-[#00C8F5] rounded-xl group"
            aria-label="BSA Packaging Home"
          >
            <div className="bg-[#F7FAFF] p-0.5 rounded-full border border-[rgba(0,200,245,0.45)] shadow-[0_0_22px_rgba(0,200,245,0.22)] group-hover:shadow-[0_0_30px_rgba(0,200,245,0.4)] transition-shadow overflow-hidden">
              <img
                src="/assets/bsa-logo.png"
                alt="BSA Packaging"
                className="h-11 w-11 sm:h-12 sm:w-12 object-contain rounded-full"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#F7FAFF]">
                BSA <span className="text-[#00C8F5]">Packaging</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#71869C]">
                Precision Spout Systems
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {siteData.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#08D9FF]'
                      : 'text-[#A8B8CA] hover:text-[#F7FAFF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00C8F5] to-[#58DDF5] transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 scale-x-100 shadow-[0_0_10px_rgba(0,200,245,0.7)]'
                        : 'opacity-0 scale-x-50'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with BSA Packaging on WhatsApp"
              className="btn-glass inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm text-[#F7FAFF]"
            >
              <MessageSquare className="w-4 h-4 text-[#00C8F5]" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-cyan inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-[rgba(12,32,52,0.78)] border border-[rgba(0,200,245,0.3)] text-[#00C8F5] shadow-[0_0_16px_rgba(0,200,245,0.16)]"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-[rgba(12,32,52,0.78)] border border-[rgba(93,180,218,0.25)] text-[#F7FAFF] hover:border-[rgba(0,200,245,0.5)] focus:outline-none focus:ring-2 focus:ring-[#00C8F5]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#00C8F5]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071426]/95 backdrop-blur-xl border-b border-[rgba(0,200,245,0.25)] px-4 pt-3 pb-6 shadow-2xl">
          <div className="flex flex-col space-y-1">
            {siteData.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3.5 py-2.5 rounded-xl text-base font-medium border transition-colors ${
                    isActive
                      ? 'bg-[rgba(0,200,245,0.12)] border-[rgba(0,200,245,0.35)] text-[#08D9FF]'
                      : 'border-transparent text-[#A8B8CA] hover:bg-[#0D2035] hover:text-[#F7FAFF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[rgba(93,180,218,0.15)] flex flex-col gap-2.5">
            <a
              href="#quote"
              onClick={(e) => handleNavClick(e, '#quote')}
              className="btn-cyan w-full text-center py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2"
            >
              <span>Request Bulk Quote &amp; Samples</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`tel:${siteData.company.contact.phoneRaw}`}
              className="btn-glass flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm"
            >
              <Phone className="w-4 h-4 text-[#00C8F5]" />
              <span>{siteData.company.contact.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
