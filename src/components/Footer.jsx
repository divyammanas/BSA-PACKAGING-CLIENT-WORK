import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck, ExternalLink, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { socialLinks, contact, address, gstin } = siteData.company;

  return (
    <footer className="relative bg-[#030B17] text-[#A8B8CA] border-t border-[rgba(0,200,245,0.22)] pt-14 pb-24 sm:pb-10 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00C8F5]/70 to-transparent" />
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[220px] rounded-full blur-[120px] opacity-40"
        style={{ background: 'rgba(7, 91, 134, 0.35)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top 4-Column Corporate Footer Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-[rgba(93,180,218,0.15)]">

          {/* Col 1: Brand Identity + Summary + Social Buttons */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="bg-[#F7FAFF] p-0.5 rounded-full border border-[rgba(0,200,245,0.45)] shadow-[0_0_24px_rgba(0,200,245,0.24)] overflow-hidden">
                <img
                  src="/assets/bsa-logo.png"
                  alt="BSA Packaging"
                  className="h-14 w-14 object-contain rounded-full"
                />
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-[#F7FAFF] leading-tight">
                  BSA <span className="text-[#00C8F5]">Packaging</span>
                </div>
                <div className="text-[11px] uppercase tracking-[0.12em] text-[#71869C]">
                  Precision Spout Systems
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#71869C] leading-relaxed max-w-xs">
              BSA Packaging delivers direct spout supply, precision pouch sealing, NRV valves &amp; handles, and Pan-India on-site contract job work.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'LinkedIn', href: socialLinks.linkedin, Icon: Linkedin },
                { label: 'Facebook', href: socialLinks.facebook, Icon: Facebook },
                { label: 'Instagram', href: socialLinks.instagram, Icon: Instagram },
                { label: 'YouTube', href: socialLinks.youtube, Icon: Youtube }
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href !== '#' ? '_blank' : undefined}
                  rel={href !== '#' ? 'noopener noreferrer' : undefined}
                  className="w-9 h-9 rounded-full bg-[rgba(12,32,52,0.72)] border border-[rgba(93,180,218,0.2)] hover:border-[rgba(0,200,245,0.6)] hover:bg-[rgba(0,200,245,0.16)] text-[#A8B8CA] hover:text-[#08D9FF] hover:shadow-[0_0_16px_rgba(0,200,245,0.28)] flex items-center justify-center transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#00C8F5] uppercase tracking-[0.14em] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A8B8CA]">
              <li>
                <a href="#" className="hover:text-[#08D9FF] transition-colors">
                  Home
                </a>
              </li>
              {siteData.navigation.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-[#08D9FF] transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products & Services */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#00C8F5] uppercase tracking-[0.14em] mb-4">
              Products &amp; Services
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A8B8CA]">
              <li>
                <a href="#services" className="hover:text-[#08D9FF] transition-colors">
                  Direct Spout Supply
                </a>
              </li>
              <li>
                <a href="#spout-catalog" className="hover:text-[#08D9FF] transition-colors">
                  Screw-Cap &amp; Flip-Top Spouts
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#08D9FF] transition-colors">
                  NRV Valves &amp; Handles
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#08D9FF] transition-colors">
                  In-House Spout Fixing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#08D9FF] transition-colors">
                  On-Site Job Work (Pan-India)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#00C8F5] uppercase tracking-[0.14em] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#A8B8CA]">
              <li>
                <a href="#quote" className="hover:text-[#08D9FF] transition-colors font-semibold text-[#F7FAFF]">
                  Request Bulk Quote
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#08D9FF] transition-colors">
                  Sample Showroom
                </a>
              </li>
              <li>
                <a href="#facility-map" className="hover:text-[#08D9FF] transition-colors">
                  Interactive Street Map
                </a>
              </li>
              <li>
                <a
                  href={address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#08D9FF] transition-colors inline-flex items-center gap-1"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="#admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#71869C] hover:text-[#08D9FF] transition-colors"
                >
                  <span>Admin Panel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(0,200,245,0.1)] border border-[rgba(0,200,245,0.3)] text-xs font-medium text-[#58DDF5]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00C8F5]" />
                  <span>GSTIN: {gstin}</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Info Strip */}
        <div className="py-8 border-b border-[rgba(93,180,218,0.15)] grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={`tel:${contact.phoneRaw}`}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.35)] text-[#00C8F5] flex items-center justify-center shrink-0 group-hover:bg-[#00C8F5] group-hover:text-[#030B17] group-hover:shadow-[0_0_20px_rgba(0,200,245,0.35)] transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#526A82]">Call / WhatsApp</div>
              <div className="text-sm font-semibold text-[#F7FAFF] group-hover:text-[#08D9FF] transition-colors">{contact.phone}</div>
            </div>
          </a>

          <a
            href={`mailto:${contact.salesEmail}`}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.35)] text-[#00C8F5] flex items-center justify-center shrink-0 group-hover:bg-[#00C8F5] group-hover:text-[#030B17] group-hover:shadow-[0_0_20px_rgba(0,200,245,0.35)] transition-all">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#526A82]">Email Inquiry</div>
              <div className="text-sm font-semibold text-[#F7FAFF] group-hover:text-[#08D9FF] transition-colors break-all">{contact.salesEmail}</div>
            </div>
          </a>

          <a
            href={address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.35)] text-[#00C8F5] flex items-center justify-center shrink-0 group-hover:bg-[#00C8F5] group-hover:text-[#030B17] group-hover:shadow-[0_0_20px_rgba(0,200,245,0.35)] transition-all">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#526A82]">Factory Address</div>
              <div className="text-xs sm:text-sm text-[#A8B8CA] leading-snug">{address.full}</div>
            </div>
          </a>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71869C]">
          <div>
            &copy; {new Date().getFullYear()} BSA Packaging — All rights reserved. Greater Noida (West), U.P.
          </div>

          <div className="flex items-center gap-4">
            <span>Delhi NCR • Gujarat • Pan-India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-[rgba(12,32,52,0.72)] hover:bg-[#00C8F5] text-[#58DDF5] hover:text-[#030B17] border border-[rgba(93,180,218,0.2)] hover:border-[#00C8F5] hover:shadow-[0_0_18px_rgba(0,200,245,0.35)] transition-all"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
