import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function InteractiveBackground() {
  const { isDark } = useTheme();
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  // Smooth spring-tracked cursor coordinates for the vibrant spotlight aura
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothX = useSpring(cursorX, { stiffness: 105, damping: 24, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 105, damping: 24, mass: 0.5 });

  // Secondary warm sunset-amber counter-drift aura
  const orbX = useMotionValue(300);
  const orbY = useMotionValue(300);
  const smoothOrbX = useSpring(orbX, { stiffness: 38, damping: 22 });
  const smoothOrbY = useSpring(orbY, { stiffness: 38, damping: 22 });

  // Vivid cursor-following cobalt-cyan glow
  const spotlightBg = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, ${
    isDark ? 'rgba(56, 189, 248, 0.30)' : 'rgba(14, 165, 233, 0.32)'
  }, transparent 70%)`;

  // Warm sunset orange/amber counter-drift glow
  const secondaryBg = useMotionTemplate`radial-gradient(720px circle at ${smoothOrbX}px ${smoothOrbY}px, ${
    isDark ? 'rgba(249, 115, 22, 0.22)' : 'rgba(251, 146, 60, 0.28)'
  }, transparent 70%)`;

  useEffect(() => {
    const handleMouseMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      orbX.set(window.innerWidth - e.clientX * 0.65);
      orbY.set(window.innerHeight - e.clientY * 0.65);
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY, orbX, orbY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Vibrant multi-color constellation dots clearly visible across light & dark aurora backdrops
    const lightPalette = [
      'rgba(37, 99, 235, 0.85)',   // Electric Cobalt
      'rgba(6, 182, 212, 0.88)',   // Vivid Cyan
      'rgba(249, 115, 22, 0.85)',  // Sunset Orange
      'rgba(16, 185, 129, 0.82)',  // Emerald
      'rgba(245, 158, 11, 0.85)',  // Bright Amber
      'rgba(99, 102, 241, 0.80)'   // Royal Indigo
    ];

    const darkPalette = [
      'rgba(255, 255, 255, 0.92)',
      'rgba(56, 189, 248, 0.90)',
      'rgba(251, 146, 60, 0.88)',
      'rgba(45, 212, 191, 0.88)',
      'rgba(251, 191, 36, 0.86)',
      'rgba(165, 180, 252, 0.86)'
    ];

    const count = Math.min(70, Math.max(32, Math.floor((width * height) / 20000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: Math.random() * 2.8 + 2.2,
      colorIdx: idx
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: mx, y: my, active } = mouseRef.current;

      const palette = isDark ? darkPalette : lightPalette;
      const lineBase = isDark ? [56, 189, 248] : [37, 99, 235];
      const cursorLineBase = isDark ? [251, 146, 60] : [249, 115, 22];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (active) {
          const dx = n.x - mx;
          const dy = n.y - my;
          const dist = Math.hypot(dx, dy);
          const radius = 190;
          if (dist < radius && dist > 1) {
            const force = (radius - dist) / radius;
            n.x += (dx / dist) * force * 2.3;
            n.y += (dy / dist) * force * 2.3;
          }
        }

        // Translucent vibrant halo
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 3, 0, Math.PI * 2);
        ctx.fillStyle = palette[n.colorIdx % palette.length].replace(/0\.\d+\)/, '0.18)');
        ctx.fill();

        // Crisp core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = palette[n.colorIdx % palette.length];
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (isDark ? 0.28 : 0.20);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Connect directly to cursor with vibrant orange spark lines
        if (active) {
          const cDist = Math.hypot(n.x - mx, n.y - my);
          if (cDist < 210) {
            const alpha = (1 - cDist / 210) * (isDark ? 0.55 : 0.40);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${cursorLineBase[0]}, ${cursorLineBase[1]}, ${cursorLineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1.4;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDark]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Bold Full-Viewport Colorful Gradient Base */}
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #07122E 0%, #0E265D 36%, #0B3A5E 68%, #161F4C 100%)'
            : 'linear-gradient(135deg, #DBEAFE 0%, #E0F2FE 28%, #ECFEFF 52%, #FEF3C7 78%, #D1FAE5 100%)'
        }}
      />

      {/* Animated Floating Aurora Orbs (Visible through frosted sections!) */}
      <div
        className="aurora-blob-a absolute -top-32 -left-24 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full blur-[95px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(37, 99, 235, 0.45) 0%, rgba(6, 182, 212, 0.25) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(56, 189, 248, 0.55) 0%, rgba(96, 165, 250, 0.30) 55%, transparent 75%)'
        }}
      />
      <div
        className="aurora-blob-b absolute top-1/4 -right-28 w-[480px] h-[480px] sm:w-[640px] sm:h-[640px] rounded-full blur-[100px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(249, 115, 22, 0.34) 0%, rgba(245, 158, 11, 0.20) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(251, 146, 60, 0.46) 0%, rgba(253, 224, 71, 0.28) 55%, transparent 75%)'
        }}
      />
      <div
        className="aurora-blob-c absolute -bottom-32 left-1/4 w-[500px] h-[500px] sm:w-[660px] sm:h-[660px] rounded-full blur-[105px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(20, 184, 166, 0.36) 0%, rgba(99, 102, 241, 0.24) 55%, transparent 75%)'
            : 'radial-gradient(circle, rgba(52, 211, 153, 0.42) 0%, rgba(129, 140, 248, 0.28) 55%, transparent 75%)'
        }}
      />

      {/* Subtle Precision Dot-Grid Architectural Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(125, 211, 252, 0.14) 1px, transparent 1px)'
            : 'radial-gradient(rgba(37, 99, 235, 0.13) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      />

      {/* Cursor-Reactive Dual Glows */}
      <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />
      <motion.div className="absolute inset-0" style={{ background: secondaryBg }} />

      {/* Interactive Multi-Color Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
