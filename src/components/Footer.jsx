import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck, ExternalLink, Linkedin, Facebook, Instagram, Youtube } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { socialLinks, contact, address, gstin } = siteData.company;

  return (
    <footer className="relative bg-gradient-to-b from-[#0A1638] to-[#060E24] text-slate-200 border-t border-sky-400/20 pt-14 pb-10">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#F97316]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top 4-Column Corporate Footer Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-white/10">

          {/* Col 1: Bigger Official Logo + Summary + Social Buttons */}
          <div className="space-y-4">
            <div className="inline-block bg-white px-4 py-2.5 rounded-xl shadow-sm">
              <img
                src="/assets/bsa-logo.png"
                alt="BSA Packaging"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs">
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
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] hover:from-[#F97316] hover:to-[#F59E0B] text-white flex items-center justify-center shadow-md transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#38BDF8] uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              {siteData.navigation.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products & Services */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#38BDF8] uppercase tracking-wider mb-4">
              Products &amp; Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Direct Spout Supply
                </a>
              </li>
              <li>
                <a href="#spout-catalog" className="hover:text-white transition-colors">
                  Screw-Cap &amp; Flip-Top Spouts
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  NRV Valves &amp; Handles
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  In-House Spout Fixing
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  On-Site Job Work (Pan-India)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div>
            <h4 className="font-display text-xs font-bold text-[#38BDF8] uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#quote" className="hover:text-white transition-colors font-medium text-white">
                  Request Bulk Quote
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Sample Showroom
                </a>
              </li>
              <li>
                <a href="#facility-map" className="hover:text-white transition-colors">
                  Interactive Street Map
                </a>
              </li>
              <li>
                <a
                  href={address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="#admin"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-amber-300 transition-colors"
                >
                  <span>Admin Panel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 border border-white/15 text-xs text-slate-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>GSTIN: {gstin}</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Info Strip with Circular Icon Badges (Matching Reference) */}
        <div className="py-8 border-b border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Phone */}
          <a
            href={`tel:${contact.phoneRaw}`}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white flex items-center justify-center shrink-0 group-hover:from-[#F97316] group-hover:to-[#F59E0B] shadow-md transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Call / WhatsApp</div>
              <div className="text-sm font-semibold text-white">{contact.phone}</div>
            </div>
          </a>

          {/* Email */}
          <a
            href={`mailto:${contact.salesEmail}`}
            className="flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#10B981] text-white flex items-center justify-center shrink-0 group-hover:from-[#F97316] group-hover:to-[#F59E0B] shadow-md transition-all">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Email Inquiry</div>
              <div className="text-sm font-semibold text-white break-all">{contact.salesEmail}</div>
            </div>
          </a>

          {/* Address */}
          <a
            href={address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 group"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F97316] to-[#F59E0B] text-white flex items-center justify-center shrink-0 group-hover:from-[#2563EB] group-hover:to-[#06B6D4] shadow-md transition-all">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400">Factory Address</div>
              <div className="text-xs sm:text-sm text-slate-200 leading-snug">{address.full}</div>
            </div>
          </a>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} BSA Packaging — All rights reserved. Greater Noida (West), U.P.
          </div>

          <div className="flex items-center gap-4">
            <span>Delhi NCR • Gujarat • Pan-India</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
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
