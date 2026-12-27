import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function InteractiveBackground() {
  const { isDark } = useTheme();
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });

  // Smooth spring-tracked cursor coordinates for the spotlight aura
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const smoothX = useSpring(cursorX, { stiffness: 110, damping: 24, mass: 0.5 });
  const smoothY = useSpring(cursorY, { stiffness: 110, damping: 24, mass: 0.5 });

  // Secondary counter-drift coordinates for layered ambient depth
  const orbX = useMotionValue(300);
  const orbY = useMotionValue(300);
  const smoothOrbX = useSpring(orbX, { stiffness: 40, damping: 22 });
  const smoothOrbY = useSpring(orbY, { stiffness: 40, damping: 22 });

  // Light-shade sky/cerulean spotlight & coastal-teal counter-aura
  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, ${
    isDark ? 'rgba(56, 189, 248, 0.16)' : 'rgba(14, 165, 233, 0.18)'
  }, transparent 74%)`;

  const secondaryBg = useMotionTemplate`radial-gradient(680px circle at ${smoothOrbX}px ${smoothOrbY}px, ${
    isDark ? 'rgba(20, 184, 166, 0.12)' : 'rgba(13, 148, 136, 0.11)'
  }, transparent 74%)`;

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

    // Pearl Ice-Blue light-theme dot palette matching logo + coastal teal accents
    const lightPalette = [
      'rgba(24, 112, 176, 0.72)', // Royal Blue (#1870B0)
      'rgba(2, 132, 199, 0.70)',  // Sky Cerulean (#0284C7)
      'rgba(13, 148, 136, 0.65)', // Coastal Teal (#0D9488)
      'rgba(24, 40, 80, 0.58)',   // Deep Navy (#182850)
      'rgba(79, 110, 168, 0.62)'  // Soft Periwinkle (#4F6EA8)
    ];

    const darkPalette = [
      'rgba(255, 255, 255, 0.88)',
      'rgba(186, 230, 253, 0.82)',
      'rgba(153, 246, 228, 0.78)',
      'rgba(226, 232, 240, 0.80)'
    ];

    const count = Math.min(60, Math.max(28, Math.floor((width * height) / 24000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2.2 + 1.8,
      colorIdx: idx
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const { x: mx, y: my, active } = mouseRef.current;

      const palette = isDark ? darkPalette : lightPalette;
      const lineBase = isDark ? [186, 230, 253] : [2, 132, 199];
      const cursorLineBase = isDark ? [153, 246, 228] : [13, 148, 136];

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
          const radius = 175;
          if (dist < radius && dist > 1) {
            const force = (radius - dist) / radius;
            n.x += (dx / dist) * force * 2.0;
            n.y += (dy / dist) * force * 2.0;
          }
        }

        // Draw dot with soft translucent halo for light-shade depth
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 1.8, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.09)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = palette[n.colorIdx % palette.length];
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 138) {
            const alpha = (1 - dist / 138) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Connect directly to cursor when nearby
        if (active) {
          const cDist = Math.hypot(n.x - mx, n.y - my);
          if (cDist < 195) {
            const alpha = (1 - cDist / 195) * (isDark ? 0.42 : 0.30);
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(${cursorLineBase[0]}, ${cursorLineBase[1]}, ${cursorLineBase[2]}, ${alpha})`;
            ctx.lineWidth = 1.2;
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
      {/* Subtle Light-Shade Ambient Base Wash */}
      {!isDark && (
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(242, 247, 252, 0.96) 0%, rgba(232, 243, 251, 0.92) 50%, rgba(236, 249, 248, 0.95) 100%)'
          }}
        />
      )}
      <motion.div className="absolute inset-0" style={{ background: spotlightBg }} />
      <motion.div className="absolute inset-0" style={{ background: secondaryBg }} />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
