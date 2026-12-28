import React, { useState } from 'react';
import { motion } from 'framer-motion';
import indiaMap from '@svg-maps/india';
import { MapPin } from 'lucide-react';

// Greater Noida (West) / Delhi NCR HQ exact coordinates on @svg-maps/india (0 0 612 696)
const HQ = {
  id: 'hq',
  name: 'Greater Noida (West) HQ',
  region: 'Central Sealing & Direct Supply Unit',
  x: 194,
  y: 212
};

// Comprehensive Pan-India supply & on-site job work destinations across every zone
const ROUTES = [
  // North & Hills
  { id: 'jammu', name: 'Jammu / Srinagar', region: 'J&K', x: 158, y: 78, align: 'start', dx: 7 },
  { id: 'amritsar', name: 'Amritsar', region: 'Punjab', x: 138, y: 132, align: 'end', dx: -7 },
  { id: 'chandigarh', name: 'Chandigarh', region: 'Punjab / Haryana', x: 179, y: 160, align: 'end', dx: -7 },
  { id: 'dehradun', name: 'Dehradun', region: 'Uttarakhand', x: 222, y: 166, align: 'start', dx: 7 },
  // Rajasthan & UP
  { id: 'jodhpur', name: 'Jodhpur', region: 'Rajasthan', x: 86, y: 248, align: 'end', dx: -7 },
  { id: 'jaipur', name: 'Jaipur', region: 'Rajasthan', x: 144, y: 246, align: 'end', dx: -7 },
  { id: 'lucknow', name: 'Lucknow', region: 'Uttar Pradesh', x: 268, y: 232, align: 'start', dx: 7 },
  { id: 'kanpur', name: 'Kanpur', region: 'Uttar Pradesh', x: 252, y: 254, align: 'start', dx: 7 },
  // Gujarat Hub (Priority Corridor)
  { id: 'rajkot', name: 'Rajkot', region: 'Gujarat Hub', x: 42, y: 360, align: 'start', dx: 7, major: true },
  { id: 'ahmedabad', name: 'Ahmedabad & Sanand', region: 'Gujarat Hub', x: 78, y: 334, align: 'end', dx: -8, major: true },
  { id: 'vadodara', name: 'Vadodara', region: 'Gujarat Hub', x: 96, y: 358, align: 'start', dx: 7, major: true },
  { id: 'surat', name: 'Surat', region: 'Gujarat Hub', x: 94, y: 386, align: 'end', dx: -8, major: true },
  // Central India
  { id: 'indore', name: 'Indore', region: 'Madhya Pradesh', x: 160, y: 338, align: 'end', dx: -7 },
  { id: 'bhopal', name: 'Bhopal', region: 'Madhya Pradesh', x: 204, y: 318, align: 'start', dx: 7 },
  { id: 'raipur', name: 'Raipur', region: 'Chhattisgarh', x: 298, y: 380, align: 'start', dx: 7 },
  { id: 'nagpur', name: 'Nagpur', region: 'Maharashtra', x: 238, y: 396, align: 'start', dx: 7 },
  // West Coast
  { id: 'mumbai', name: 'Mumbai', region: 'Maharashtra', x: 108, y: 444, align: 'end', dx: -8, major: true },
  { id: 'pune', name: 'Pune', region: 'Maharashtra', x: 132, y: 462, align: 'start', dx: 7 },
  { id: 'goa', name: 'Goa', region: 'West Coast', x: 122, y: 512, align: 'end', dx: -7 },
  // East & North-East
  { id: 'patna', name: 'Patna', region: 'Bihar', x: 368, y: 274, align: 'start', dx: 7 },
  { id: 'ranchi', name: 'Ranchi', region: 'Jharkhand', x: 358, y: 328, align: 'start', dx: 7 },
  { id: 'kolkata', name: 'Kolkata', region: 'West Bengal', x: 422, y: 344, align: 'start', dx: 8, major: true },
  { id: 'bhubaneswar', name: 'Bhubaneswar', region: 'Odisha', x: 366, y: 414, align: 'start', dx: 7 },
  { id: 'guwahati', name: 'Guwahati', region: 'Assam / North-East', x: 494, y: 272, align: 'start', dx: 7, major: true },
  { id: 'imphal', name: 'North-East States', region: 'Manipur / NE', x: 538, y: 302, align: 'end', dx: -6 },
  // South India
  { id: 'hyderabad', name: 'Hyderabad', region: 'Telangana', x: 234, y: 468, align: 'start', dx: 8, major: true },
  { id: 'vizag', name: 'Visakhapatnam', region: 'Andhra Pradesh', x: 316, y: 472, align: 'start', dx: 7 },
  { id: 'bengaluru', name: 'Bengaluru', region: 'Karnataka', x: 192, y: 558, align: 'end', dx: -8, major: true },
  { id: 'chennai', name: 'Chennai', region: 'Tamil Nadu', x: 252, y: 558, align: 'start', dx: 8, major: true },
  { id: 'coimbatore', name: 'Coimbatore', region: 'Tamil Nadu', x: 184, y: 604, align: 'start', dx: 6 },
  { id: 'kochi', name: 'Kochi', region: 'Kerala', x: 162, y: 622, align: 'end', dx: -7, major: true }
];

// Highlight priority operational states
const HIGHLIGHT_STATES = new Set(['dl', 'up', 'hr', 'gj', 'mh', 'ka', 'tn', 'tg', 'wb', 'pb', 'rj', 'mp', 'as', 'kl']);

function makeCurve(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const bow = Math.min(68, dist * 0.24);
  const side = x2 >= x1 ? 1 : -1;
  const cx = mx - (dy / dist) * bow * 0.45 * side;
  const cy = my - Math.abs(dx / dist) * bow * 0.55 - 8;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

export default function PanIndiaNetworkMap() {
  const [activeHub, setActiveHub] = useState(null);

  return (
    <div className="mb-10 rounded-2xl bg-gradient-to-br from-[#0F2B6B] via-[#123A82] to-[#0C4A6E] border border-sky-400/40 overflow-hidden shadow-2xl shadow-sky-900/20 relative">
      {/* Subtle Background Dot Matrix */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#7DD3FC 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      {/* Vibrant Ambient Glows */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[240px] bg-cyan-400/25 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[380px] h-[220px] bg-orange-400/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-7 sm:pt-9 px-4">
        <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-sky-300/30 text-xs uppercase tracking-[0.16em] text-amber-300 font-bold mb-2">
          All-India Delivery &amp; Job Work Network
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          BSA Packaging <span className="text-gradient-warm">All Over India</span>
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
          Supplying spouts, NRV valves, handles &amp; on-site job work across 30+ industrial hubs nationwide — tap or hover any pin.
        </p>
      </div>

      {/* Geographically Accurate India SVG Map */}
      <div className="relative z-10 max-w-5xl mx-auto px-2 sm:px-6 pb-7 pt-3">
        <svg
          viewBox={indiaMap.viewBox}
          className="w-full h-auto max-h-[580px] select-none"
          role="img"
          aria-label="Accurate map of India showing BSA Packaging delivery and on-site job work routes radiating from Greater Noida West HQ to all states"
        >
          <defs>
            <linearGradient id="bsaArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#5EEAD4" />
            </linearGradient>
            <filter id="hubGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* All 36 Official Indian States & UTs */}
          <g>
            {indiaMap.locations.map((loc) => {
              const isHQState = loc.id === 'dl' || loc.id === 'up';
              const isHighlight = HIGHLIGHT_STATES.has(loc.id);
              return (
                <path
                  key={loc.id}
                  d={loc.path}
                  fill={
                    isHQState
                      ? 'rgba(245, 158, 11, 0.28)'
                      : isHighlight
                      ? 'rgba(24, 112, 176, 0.42)'
                      : 'rgba(30, 58, 95, 0.62)'
                  }
                  stroke={isHQState ? 'rgba(251, 191, 36, 0.7)' : 'rgba(125, 211, 252, 0.45)'}
                  strokeWidth={isHQState ? '1.1' : '0.65'}
                  className="transition-colors duration-200 hover:fill-[#1870B0]/70"
                >
                  <title>{loc.name}</title>
                </path>
              );
            })}
          </g>

          {/* Animated Curved Supply Arcs Radiating Across India */}
          <g>
            {ROUTES.map((route, idx) => {
              const pathD = makeCurve(HQ.x, HQ.y, route.x, route.y);
              const isSelected = activeHub?.id === route.id;
              return (
                <g key={route.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSelected ? '#FDE68A' : 'url(#bsaArcGrad)'}
                    strokeOpacity={isSelected ? 0.95 : route.major ? 0.42 : 0.25}
                    strokeWidth={isSelected ? 2.2 : route.major ? 1.3 : 0.9}
                  />
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={route.major ? '#FEF08A' : '#7DD3FC'}
                    strokeWidth={isSelected ? 2.6 : route.major ? 1.9 : 1.3}
                    strokeLinecap="round"
                    filter="url(#hubGlow)"
                    initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0, 0.26, 0.26, 0],
                      pathOffset: [0, 0.14, 0.78, 1],
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                      duration: 2.5 + (idx % 5) * 0.4,
                      repeat: Infinity,
                      repeatDelay: 0.35 + (idx % 6) * 0.3,
                      delay: (idx * 0.14) % 2.4,
                      ease: 'easeInOut'
                    }}
                  />
                </g>
              );
            })}
          </g>

          {/* Destination City Pins */}
          <g>
            {ROUTES.map((route) => {
              const isSelected = activeHub?.id === route.id;
              return (
                <g
                  key={route.id}
                  onMouseEnter={() => setActiveHub(route)}
                  onMouseLeave={() => setActiveHub(null)}
                  onClick={() => setActiveHub(route)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={route.x}
                    cy={route.y}
                    r={isSelected ? 9 : route.major ? 6 : 4.2}
                    fill={isSelected ? '#F59E0B' : '#38BDF8'}
                    fillOpacity={isSelected ? 0.35 : 0.22}
                  />
                  <circle
                    cx={route.x}
                    cy={route.y}
                    r={isSelected ? 4 : route.major ? 3.1 : 2.3}
                    fill={isSelected ? '#FEF08A' : '#FFFFFF'}
                    stroke={isSelected ? '#F59E0B' : '#0284C7'}
                    strokeWidth="1.2"
                  />
                  {(route.major || isSelected) && (
                    <text
                      x={route.x + route.dx}
                      y={route.y + 3}
                      textAnchor={route.align}
                      fontSize={isSelected ? '11' : '8.8'}
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#FEF08A' : '#E2E8F0'}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        paintOrder: 'stroke',
                        stroke: '#0D213F',
                        strokeWidth: 2.5,
                        strokeLinejoin: 'round'
                      }}
                    >
                      {route.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Greater Noida (West) HQ Glowing Beacon */}
          <g
            onMouseEnter={() => setActiveHub(HQ)}
            onMouseLeave={() => setActiveHub(null)}
            className="cursor-pointer"
          >
            <motion.circle
              cx={HQ.x}
              cy={HQ.y}
              r="20"
              fill="#F59E0B"
              fillOpacity="0.28"
              animate={{ scale: [0.85, 1.55, 0.85], opacity: [0.7, 0.12, 0.7] }}
              transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
              style={{ transformOrigin: `${HQ.x}px ${HQ.y}px` }}
            />
            <circle cx={HQ.x} cy={HQ.y} r="6.5" fill="#F97316" stroke="#FEF3C7" strokeWidth="2.2" filter="url(#hubGlow)" />
            <text
              x={HQ.x + 10}
              y={HQ.y - 6}
              fontSize="10.2"
              fontWeight="800"
              fill="#FEF08A"
              style={{
                fontFamily: 'Inter, sans-serif',
                paintOrder: 'stroke',
                stroke: '#0D213F',
                strokeWidth: 3,
                strokeLinejoin: 'round'
              }}
            >
              Greater Noida (W) HQ
            </text>
          </g>
        </svg>

        {/* Bottom Status Bar */}
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-3 sm:px-4 pt-3 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-200">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {activeHub ? (
                <>
                  <strong className="text-amber-300">{activeHub.name}</strong> — {activeHub.region} • Pan-India Supply &amp; On-Site Job Work
                </>
              ) : (
                'Supplying 30+ Hubs • North, South, East, West, Central & North-East India from Greater Noida (West)'
              )}
            </span>
          </div>

          <div className="self-start sm:self-auto px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-right shrink-0">
            <div className="text-[11px] font-bold tracking-wide text-sky-300">BSA PACKAGING</div>
            <div className="text-[10px] text-slate-300">All-India Network</div>
          </div>
        </div>
      </div>
    </div>
  );
}
