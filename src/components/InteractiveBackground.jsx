import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function InteractiveBackground() {
  const { isDark } = useTheme();
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  // Smooth spring-tracked cursor coordinates for the spotlight gradient
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Secondary counter-drift coordinates
  const orbX = useMotionValue(300);
  const orbY = useMotionValue(300);
  const smoothOrbX = useSpring(orbX, { stiffness: 45, damping: 20 });
  const smoothOrbY = useSpring(orbY, { stiffness: 45, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, ${
    isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(24, 112, 176, 0.16)'
  }, transparent 75%)`;

  const secondaryBg = useMotionTemplate`radial-gradient(640px circle at ${smoothOrbX}px ${smoothOrbY}px, ${
    isDark ? 'rgba(24, 112, 176, 0.14)' : 'rgba(24, 40, 80, 0.08)'
  }, transparent 75%)`;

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

  // Interactive cursor-reactive particle network canvas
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

    const lightPalette = [
      'rgba(24, 112, 176, 0.72)', // Brand Corporate Blue (#1870B0)
      'rgba(24, 40, 80, 0.66)',   // Brand Deep Navy (#182850)
      'rgba(2, 132, 199, 0.68)',  // Sky Blue (#0284C7)
      'rgba(5, 150, 105, 0.62)',  // Emerald Accent (#059669)
      'rgba(71, 85, 105, 0.56)'   // Neutral Slate (#475569)
    ];

    const darkPalette = [
      'rgba(255, 255, 255, 0.90)',
      'rgba(255, 255, 255, 0.85)',
      'rgba(186, 230, 253, 0.82)',
      'rgba(226, 232, 240, 0.82)'
    ];

    const count = Math.min(55, Math.max(26, Math.floor((width * height) / 26000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 2.1 + 1.7,
      colorIdx: idx
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: mx, y: my, active } = mouseRef.current;

      const palette = isDark ? darkPalette : lightPalette;
      const lineBase = isDark ? [255, 255, 255] : [24, 112, 176];
      const cursorLineBase = isDark ? [255, 255, 255] : [24, 40, 80];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Gentle drift
        n.x += n.vx;
        n.y += n.vy;

        // Bounce at viewport edges
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Cursor repulsion / swirl interaction
        if (active) {
          const dx = n.x - mx;
          const dy = n.y - my;
          const dist = Math.hypot(dx, dy);
          const radius = 170;
          if (dist < radius && dist > 1) {
            const force = (radius - dist) / radius;
            n.x += (dx / dist) * force * 2.2;
            n.y += (dy / dist) * force * 2.2;
          }
        }

        // Draw themed high-contrast node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 0.5, 0, Math.PI * 2);
        ctx.fillStyle = palette[n.colorIdx % palette.length];
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect nodes directly to cursor when nearby
        if (active) {
          const cDist = Math.hypot(n.x - mx, n.y - my);
          if (cDist < 190) {
            const alpha = (1 - cDist / 190) * (isDark ? 0.42 : 0.28);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${cursorLineBase[0]}, ${cursorLineBase[1]}, ${cursorLineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1.1;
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
      {/* Cursor-reactive primary spotlight */}
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />
      {/* Counter-moving ambient gradient aura */}
      <motion.div
        className="absolute inset-0 transition-opacity duration-300"
        style={{ background: secondaryBg }}
      />
      {/* Interactive particle mesh canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
