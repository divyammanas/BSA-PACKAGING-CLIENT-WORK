import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, Flame, Snowflake, ShieldCheck, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FactoryVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [activeStep, setActiveStep] = useState(0); // 0: Hot Press (0.8s), 1: Cold Lock, 2: Leak-Proof Finish
  const [isAutoPlayingDiagram, setIsAutoPlayingDiagram] = useState(true);
  const videoRef = useRef(null);

  // Continuously loop visual 2-step weld diagram so visitors grasp it effortlessly
  useEffect(() => {
    if (!isAutoPlayingDiagram) return;
    const durations = [2000, 2000, 2400];
    const timer = setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, durations[activeStep]);
    return () => clearTimeout(timer);
  }, [activeStep, isAutoPlayingDiagram]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setVideoError(true));
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <section
      id="factory-tour"
      className="py-16 md:py-24 bg-[#F8FAFC]/75 dark:bg-[#11192E]/75 border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Concise Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <span className="text-xs uppercase tracking-wider font-semibold text-[#1870B0] dark:text-sky-400 block mb-2">
            {siteData.factoryShowcase.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#182850] dark:text-white tracking-tight">
            {siteData.factoryShowcase.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {siteData.factoryShowcase.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Video + Macro Weld Proof (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm">
              <div className="relative aspect-video w-full bg-slate-900 flex items-center justify-center">
                {!videoError ? (
                  <video
                    ref={videoRef}
                    src={siteData.factoryShowcase.video.videoUrl}
                    poster={siteData.factoryShowcase.video.posterUrl}
                    playsInline
                    muted={isMuted}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onError={() => setVideoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="relative w-full h-full bg-[#182850] p-6 flex flex-col items-center justify-center text-center">
                    <img
                      src="/assets/products/showroom-display.jpg"
                      alt="BSA Packaging Greater Noida Facility & Showroom"
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                    />
                    <div className="relative z-10 max-w-md p-5 rounded-lg bg-[#0F172A]/90 border border-slate-700">
                      <h3 className="font-display text-lg font-bold text-white">
                        Greater Noida (West) Sealing Unit
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                        {siteData.factoryShowcase.video.caption}
                      </p>
                      <a
                        href="#quote"
                        className="btn-primary mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
                      >
                        <span>Request Sample Weld</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                )}

                {!isPlaying && !videoError && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play Factory Tour Video"
                    className="absolute inset-0 z-10 flex items-center justify-center bg-slate-950/35 hover:bg-slate-950/25 transition-colors cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 rounded-full bg-white text-[#182850] flex items-center justify-center shadow-lg"
                    >
                      <Play className="w-7 h-7 fill-[#182850] ml-0.5" />
                    </motion.div>
                  </button>
                )}
              </div>

              <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 rounded hover:bg-slate-800 text-white"
                    aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="hidden sm:inline text-slate-400">
                    Greater Noida (West) • Automated Sealing Lines
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white"
                  aria-label="Fullscreen Video"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 2-Photo Visual Weld Proof */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteData.factoryShowcase.weldProof.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden flex items-center gap-3.5 p-3 shadow-sm"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-display text-xs sm:text-sm font-bold text-[#182850] dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {siteData.factoryShowcase.metrics.map((m, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -2 }}
                  className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#1870B0] dark:text-sky-400">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold text-[#182850] dark:text-white mt-1">
                    {m.label}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {m.desc}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Live Animated 2-Step Sealing Visualizer (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="p-6 sm:p-7 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1870B0] dark:text-sky-400">
                  Visual Process
                </span>
                <button
                  type="button"
                  onClick={() => setIsAutoPlayingDiagram((v) => !v)}
                  className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-[#1870B0] dark:hover:text-sky-400"
                >
                  {isAutoPlayingDiagram ? 'Auto-Playing' : 'Paused (Click to Play)'}
                </button>
              </div>
              <h3 className="font-display text-xl font-bold text-[#182850] dark:text-white">
                2-Step Hot &amp; Cold Press
              </h3>

              {/* Animated Visual Cross-Section Diagram */}
              <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 relative overflow-hidden">
                <div className="h-36 flex flex-col items-center justify-center relative">

                  {/* Top Press Jaw (Animates Down during Step 0 & Step 1) */}
                  <motion.div
                    animate={{
                      y: activeStep === 0 ? 18 : activeStep === 1 ? 18 : 0,
                      backgroundColor:
                        activeStep === 0 ? '#D97706' : activeStep === 1 ? '#0284C7' : '#334155'
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    className="w-36 h-4 rounded-t-md flex items-center justify-center text-[10px] font-semibold text-white shadow-sm z-10"
                  >
                    {activeStep === 0 ? '185°C HOT JAW' : activeStep === 1 ? '18°C COLD JAW' : 'PRESS OPEN'}
                  </motion.div>

                  {/* Spout + Weld Boat + Pouch Film Layer */}
                  <div className="relative flex flex-col items-center my-2">
                    {/* Spout Neck */}
                    <div className="w-6 h-5 bg-[#1870B0] rounded-t-sm border border-[#182850]/30" />
                    {/* Boat Base */}
                    <div className="w-24 h-3.5 bg-[#182850] dark:bg-sky-600 rounded-sm relative flex items-center justify-center">
                      {/* Thermal / Cold Glow Pulse at Seam */}
                      <AnimatePresence>
                        {activeStep === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scaleX: 0.7 }}
                            animate={{ opacity: [0.4, 0.9, 0.4], scaleX: 1.05 }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="absolute inset-0 bg-amber-400/70 rounded-sm blur-[2px]"
                          />
                        )}
                        {activeStep === 1 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0.4, 0.85, 0.4] }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.9 }}
                            className="absolute inset-0 bg-sky-400/70 rounded-sm blur-[2px]"
                          />
                        )}
                        {activeStep === 2 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute -right-7 -top-2 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {/* Pouch Laminate Film */}
                    <div className="w-40 h-2 bg-slate-300 dark:bg-slate-600 rounded-full mt-0.5" />
                  </div>

                  {/* Bottom Anvil Support */}
                  <div className="w-44 h-3 bg-slate-700 dark:bg-slate-600 rounded-b-md" />
                </div>

                {/* Live Stage Label */}
                <div className="mt-2 text-center text-xs font-semibold text-[#182850] dark:text-white">
                  {activeStep === 0 && 'Step 1: High-Temp Hot Press melts boat ribs into film'}
                  {activeStep === 1 && 'Step 2: Instant Cold Lock sets & seals the joint'}
                  {activeStep === 2 && 'Result: 100% Leak-Proof Structural Weld'}
                </div>
              </div>

              {/* Interactive Step Cards */}
              <div className="mt-4 space-y-2.5">
                {siteData.factoryShowcase.sealingSteps.map((s, idx) => {
                  const isActive = activeStep === idx;
                  const Icon = idx === 0 ? Flame : idx === 1 ? Snowflake : ShieldCheck;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => {
                        setIsAutoPlayingDiagram(false);
                        setActiveStep(idx);
                      }}
                      className={`w-full text-left p-3.5 rounded-lg border transition-all ${
                        isActive
                          ? 'bg-[#EBF4FA]/70 dark:bg-slate-800 border-[#1870B0]/50 dark:border-sky-500/50 shadow-sm'
                          : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded text-xs font-bold flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'bg-[#1870B0] text-white'
                                : 'bg-[#182850] text-white'
                            }`}
                          >
                            {s.step}
                          </span>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#182850] dark:text-white">
                              {s.title}
                            </h4>
                            <span className="text-[11px] text-[#1870B0] dark:text-sky-400 font-medium">
                              {s.time}
                            </span>
                          </div>
                        </div>
                        <Icon className="w-4 h-4 text-[#1870B0] dark:text-sky-400 shrink-0" />
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 pl-8">
                        {s.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
