import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

// Swiss Precision Industrial Backdrop:
// Clean white/midnight-slate architectural dot grid with a whisper-light BSA blue cursor spotlight.
export default function InteractiveBackground() {
  const { isDark } = useTheme();

  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);
  const smoothX = useSpring(cursorX, { stiffness: 135, damping: 28, mass: 0.45 });
  const smoothY = useSpring(cursorY, { stiffness: 135, damping: 28, mass: 0.45 });

  const spotlightBg = useMotionTemplate`radial-gradient(500px circle at ${smoothX}px ${smoothY}px, ${
    isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(24, 112, 176, 0.06)'
  }, transparent 70%)`;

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
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: isDark ? '#0A1120' : '#FFFFFF' }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(148, 163, 184, 0.14) 1px, transparent 1px)'
            : 'radial-gradient(rgba(18, 35, 71, 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
      />
      <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />
    </div>
  );
}
