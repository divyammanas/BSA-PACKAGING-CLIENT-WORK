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
  { id: 'jammu', name: 'Jammu / Srinagar', region: 'J&K', x: 158, y: 78, align: 'start', dx: 7 },
  { id: 'amritsar', name: 'Amritsar', region: 'Punjab', x: 138, y: 132, align: 'end', dx: -7 },
  { id: 'chandigarh', name: 'Chandigarh', region: 'Punjab / Haryana', x: 179, y: 160, align: 'end', dx: -7 },
  { id: 'dehradun', name: 'Dehradun', region: 'Uttarakhand', x: 222, y: 166, align: 'start', dx: 7 },
  { id: 'jodhpur', name: 'Jodhpur', region: 'Rajasthan', x: 86, y: 248, align: 'end', dx: -7 },
  { id: 'jaipur', name: 'Jaipur', region: 'Rajasthan', x: 144, y: 246, align: 'end', dx: -7 },
  { id: 'lucknow', name: 'Lucknow', region: 'Uttar Pradesh', x: 268, y: 232, align: 'start', dx: 7 },
  { id: 'kanpur', name: 'Kanpur', region: 'Uttar Pradesh', x: 252, y: 254, align: 'start', dx: 7 },
  { id: 'rajkot', name: 'Rajkot', region: 'Gujarat Hub', x: 42, y: 360, align: 'start', dx: 7, major: true },
  { id: 'ahmedabad', name: 'Ahmedabad & Sanand', region: 'Gujarat Hub', x: 78, y: 334, align: 'end', dx: -8, major: true },
  { id: 'vadodara', name: 'Vadodara', region: 'Gujarat Hub', x: 96, y: 358, align: 'start', dx: 7, major: true },
  { id: 'surat', name: 'Surat', region: 'Gujarat Hub', x: 94, y: 386, align: 'end', dx: -8, major: true },
  { id: 'indore', name: 'Indore', region: 'Madhya Pradesh', x: 160, y: 338, align: 'end', dx: -7 },
  { id: 'bhopal', name: 'Bhopal', region: 'Madhya Pradesh', x: 204, y: 318, align: 'start', dx: 7 },
  { id: 'raipur', name: 'Raipur', region: 'Chhattisgarh', x: 298, y: 380, align: 'start', dx: 7 },
  { id: 'nagpur', name: 'Nagpur', region: 'Maharashtra', x: 238, y: 396, align: 'start', dx: 7 },
  { id: 'mumbai', name: 'Mumbai', region: 'Maharashtra', x: 108, y: 444, align: 'end', dx: -8, major: true },
  { id: 'pune', name: 'Pune', region: 'Maharashtra', x: 132, y: 462, align: 'start', dx: 7 },
  { id: 'goa', name: 'Goa', region: 'West Coast', x: 122, y: 512, align: 'end', dx: -7 },
  { id: 'patna', name: 'Patna', region: 'Bihar', x: 368, y: 274, align: 'start', dx: 7 },
  { id: 'ranchi', name: 'Ranchi', region: 'Jharkhand', x: 358, y: 328, align: 'start', dx: 7 },
  { id: 'kolkata', name: 'Kolkata', region: 'West Bengal', x: 422, y: 344, align: 'start', dx: 8, major: true },
  { id: 'bhubaneswar', name: 'Bhubaneswar', region: 'Odisha', x: 366, y: 414, align: 'start', dx: 7 },
  { id: 'guwahati', name: 'Guwahati', region: 'Assam / North-East', x: 494, y: 272, align: 'start', dx: 7, major: true },
  { id: 'imphal', name: 'North-East States', region: 'Manipur / NE', x: 538, y: 302, align: 'end', dx: -6 },
  { id: 'hyderabad', name: 'Hyderabad', region: 'Telangana', x: 234, y: 468, align: 'start', dx: 8, major: true },
  { id: 'vizag', name: 'Visakhapatnam', region: 'Andhra Pradesh', x: 316, y: 472, align: 'start', dx: 7 },
  { id: 'bengaluru', name: 'Bengaluru', region: 'Karnataka', x: 192, y: 558, align: 'end', dx: -8, major: true },
  { id: 'chennai', name: 'Chennai', region: 'Tamil Nadu', x: 252, y: 558, align: 'start', dx: 8, major: true },
  { id: 'coimbatore', name: 'Coimbatore', region: 'Tamil Nadu', x: 184, y: 604, align: 'start', dx: 6 },
  { id: 'kochi', name: 'Kochi', region: 'Kerala', x: 162, y: 622, align: 'end', dx: -7, major: true }
];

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
    <div className="mb-10 rounded-2xl bg-gradient-to-br from-[#030B17] via-[#071426] to-[#091A2D] border border-[rgba(0,200,245,0.28)] overflow-hidden shadow-[0_0_40px_rgba(0,200,245,0.12)] relative">
      {/* Subtle Blueprint Dot Matrix */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#00C8F5 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />

      {/* Ambient Cyan Glows */}
      <div className="absolute -top-24 left-1/4 w-[480px] h-[240px] bg-[#00C8F5]/16 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[380px] h-[220px] bg-[#078DBB]/18 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 text-center pt-7 sm:pt-9 px-4">
        <span className="section-pill mb-3">
          All-India Delivery &amp; Job Work Network
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F7FAFF] tracking-tight">
          BSA Packaging <span className="text-cyan-gradient">All Over India</span>
        </h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[#A8B8CA] max-w-2xl mx-auto">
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
              <stop offset="0%" stopColor="#58DDF5" />
              <stop offset="50%" stopColor="#08D9FF" />
              <stop offset="100%" stopColor="#075B86" />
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
                      ? 'rgba(0, 200, 245, 0.25)'
                      : isHighlight
                      ? 'rgba(7, 141, 187, 0.26)'
                      : 'rgba(13, 32, 53, 0.85)'
                  }
                  stroke={isHQState ? 'rgba(8, 217, 255, 0.78)' : 'rgba(93, 180, 218, 0.28)'}
                  strokeWidth={isHQState ? '1.1' : '0.65'}
                  className="transition-colors duration-200 hover:fill-[#078DBB]/55"
                >
                  <title>{loc.name}</title>
                </path>
              );
            })}
          </g>

          {/* Animated Curved Supply Arcs */}
          <g>
            {ROUTES.map((route, idx) => {
              const pathD = makeCurve(HQ.x, HQ.y, route.x, route.y);
              const isSelected = activeHub?.id === route.id;
              return (
                <g key={route.id}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isSelected ? '#F7FAFF' : 'url(#bsaArcGrad)'}
                    strokeOpacity={isSelected ? 0.95 : route.major ? 0.45 : 0.24}
                    strokeWidth={isSelected ? 2.2 : route.major ? 1.3 : 0.9}
                  />
                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke={route.major ? '#08D9FF' : '#58DDF5'}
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
                    fill="#00C8F5"
                    fillOpacity={isSelected ? 0.42 : 0.2}
                  />
                  <circle
                    cx={route.x}
                    cy={route.y}
                    r={isSelected ? 4 : route.major ? 3.1 : 2.3}
                    fill={isSelected ? '#F7FAFF' : '#08D9FF'}
                    stroke="#030B17"
                    strokeWidth="1.2"
                  />
                  {(route.major || isSelected) && (
                    <text
                      x={route.x + route.dx}
                      y={route.y + 3}
                      textAnchor={route.align}
                      fontSize={isSelected ? '11' : '8.8'}
                      fontWeight={isSelected ? '700' : '600'}
                      fill={isSelected ? '#08D9FF' : '#F7FAFF'}
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        paintOrder: 'stroke',
                        stroke: '#030B17',
                        strokeWidth: 2.8,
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
              r="22"
              fill="#00C8F5"
              fillOpacity="0.32"
              animate={{ scale: [0.85, 1.6, 0.85], opacity: [0.72, 0.1, 0.72] }}
              transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
              style={{ transformOrigin: `${HQ.x}px ${HQ.y}px` }}
            />
            <circle cx={HQ.x} cy={HQ.y} r="6.8" fill="#08D9FF" stroke="#F7FAFF" strokeWidth="2.2" filter="url(#hubGlow)" />
            <text
              x={HQ.x + 11}
              y={HQ.y - 6}
              fontSize="10.4"
              fontWeight="800"
              fill="#F7FAFF"
              style={{
                fontFamily: 'Inter, sans-serif',
                paintOrder: 'stroke',
                stroke: '#030B17',
                strokeWidth: 3.2,
                strokeLinejoin: 'round'
              }}
            >
              Greater Noida (W) HQ
            </text>
          </g>
        </svg>

        {/* Bottom Status Bar */}
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-3 sm:px-4 pt-3 border-t border-[rgba(93,180,218,0.18)]">
          <div className="flex items-center gap-2 text-xs text-[#A8B8CA]">
            <MapPin className="w-4 h-4 text-[#00C8F5] shrink-0" />
            <span>
              {activeHub ? (
                <>
                  <strong className="text-[#08D9FF]">{activeHub.name}</strong> — {activeHub.region} • Pan-India Supply &amp; On-Site Job Work
                </>
              ) : (
                'Supplying 30+ Hubs • North, South, East, West, Central & North-East India from Greater Noida (West)'
              )}
            </span>
          </div>

          <div className="self-start sm:self-auto px-3 py-1 rounded-lg bg-[rgba(0,200,245,0.1)] border border-[rgba(0,200,245,0.3)] text-right shrink-0">
            <div className="text-[11px] font-bold tracking-wide text-[#F7FAFF]">BSA PACKAGING</div>
            <div className="text-[10px] text-[#58DDF5]">All-India Network</div>
          </div>
        </div>
      </div>
    </div>
  );
}
