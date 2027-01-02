import React, { useState } from 'react';
import { MapPin, ExternalLink, Navigation, Clock } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FacilityMap() {
  const [mapMode, setMapMode] = useState('google-street'); // 'google-street' | 'osm' | 'satellite'
  const { address, contact } = siteData.company;
  const { lat, lng } = address.coordinates;

  const encodedAddress = encodeURIComponent(address.mapQuery || address.full);
  const googleStreetUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=m&z=18&ie=UTF8&iwloc=&output=embed`;
  const googleSatelliteUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=k&z=18&ie=UTF8&iwloc=&output=embed`;

  const deltaLng = 0.012;
  const deltaLat = 0.007;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - deltaLng}%2C${lat - deltaLat}%2C${lng + deltaLng}%2C${lat + deltaLat}&layer=mapnik&marker=${lat}%2C${lng}`;

  const activeIframeSrc =
    mapMode === 'osm'
      ? osmUrl
      : mapMode === 'satellite'
      ? googleSatelliteUrl
      : googleStreetUrl;

  return (
    <div
      id="facility-map"
      className="mt-10 rounded-2xl bg-[rgba(12,32,52,0.72)] backdrop-blur-xl border border-[rgba(0,200,245,0.28)] overflow-hidden shadow-[0_0_32px_rgba(0,200,245,0.1)]"
    >
      {/* Map Header Bar */}
      <div className="p-5 sm:p-6 bg-[#091A2D]/90 border-b border-[rgba(93,180,218,0.18)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[rgba(0,200,245,0.12)] border border-[rgba(0,200,245,0.35)] text-[#00C8F5] flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-[#F7FAFF]">
              Greater Noida (West) Manufacturing Hub — Interactive Street Map
            </h3>
            <p className="text-xs sm:text-sm text-[#A8B8CA] mt-0.5 leading-relaxed">
              {address.full}
            </p>
          </div>
        </div>

        {/* Map View Switcher + Direct Google Maps Directions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center p-1 rounded-full bg-[#030B17]/85 border border-[rgba(93,180,218,0.22)] max-w-full overflow-x-auto">
            {[
              { key: 'google-street', label: 'Street Map' },
              { key: 'osm', label: 'OpenStreetMap' },
              { key: 'satellite', label: 'Satellite' }
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setMapMode(tab.key)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  mapMode === tab.key
                    ? 'bg-gradient-to-r from-[#00C8F5] to-[#08D9FF] text-[#030B17] shadow-[0_0_16px_rgba(0,200,245,0.3)]'
                    : 'text-[#A8B8CA] hover:text-[#F7FAFF]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a
            href={address.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyan inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Get Directions</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Embedded Dark-Styled Interactive Street Map */}
      <div className="relative w-full h-[300px] sm:h-[420px] bg-[#030B17]">
        <iframe
          key={mapMode}
          title="BSA Packaging Manufacturing Hub Street Map - Greater Noida West"
          src={activeIframeSrc}
          className={`w-full h-full border-0 ${mapMode === 'satellite' ? '' : 'map-dark-filter'}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Map Footer Strip */}
      <div className="px-5 py-3.5 bg-[#091A2D]/95 border-t border-[rgba(93,180,218,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#A8B8CA]">
        <div>
          <span className="font-semibold text-[#F7FAFF]">Map Pin Landmark:</span>{' '}
          Gitanjali India Trevals / Golden Dream Vista • KHA-832, Khera Chauganpur, Greater Noida (West)
        </div>
        <div className="flex items-center gap-1.5 shrink-0 text-[#58DDF5]">
          <Clock className="w-3.5 h-3.5 text-[#00C8F5]" />
          <span>{contact.workingHours}</span>
        </div>
      </div>
    </div>
  );
}
