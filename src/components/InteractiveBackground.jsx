import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

// Futuristic Industrial Engineering Backdrop:
// Deep midnight navy base (#030B17) with technical cyan matrix dots,
// atmospheric lighting, and a subtle cursor-reactive electric cyan spotlight.
export default function InteractiveBackground() {
  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 28, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 28, mass: 0.5 });

  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(0, 200, 245, 0.11), transparent 68%)`;

  useEffect(() => {
    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [cursorX, cursorY]);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #030B17 0%, #071426 52%, #030B17 100%)'
      }}
      aria-hidden="true"
    >
      {/* Subtle Blueprint Dot Grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: 'radial-gradient(rgba(93, 180, 218, 0.18) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* Ambient Atmospheric Cyan Glows */}
      <div
        className="aurora-blob-a absolute -top-40 left-1/4 w-[620px] h-[420px] rounded-full blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(0, 200, 245, 0.12) 0%, rgba(7, 91, 134, 0.08) 55%, transparent 75%)'
        }}
      />
      <div
        className="aurora-blob-b absolute top-1/2 -right-32 w-[540px] h-[540px] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(7, 141, 187, 0.11) 0%, rgba(7, 91, 134, 0.05) 60%, transparent 78%)'
        }}
      />

      {/* Interactive Cursor Electric Cyan Spotlight */}
      <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />
    </div>
  );
}
