import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, Flame, Snowflake, ShieldCheck, ArrowRight } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function FactoryVideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlayingDiagram, setIsAutoPlayingDiagram] = useState(true);
  const videoRef = useRef(null);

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
      className="py-12 md:py-20 section-light-tinted border-b border-[#E2E8F0] dark:border-[#1E3254] transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Factory Video + Metrics (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="rounded-2xl overflow-hidden bg-[#0F1A2E] border border-[#E2E8F0] dark:border-[#1E3254] shadow-md">
              <div className="relative aspect-video w-full bg-[#0A1120] flex items-center justify-center">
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
                  <div className="relative w-full h-full bg-[#0F1A2E] p-6 flex flex-col items-center justify-center text-center">
                    <img
                      src="/assets/products/showroom-display.jpg"
                      alt="BSA Packaging Greater Noida Facility & Showroom"
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                    />
                    <div className="relative z-10 max-w-md p-5 rounded-xl bg-[#0A1120]/90 border border-[#1E3254] backdrop-blur-sm">
                      <h3 className="font-display text-lg font-bold text-white">
                        Greater Noida (West) Sealing Unit
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#CBD5E1]">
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
                    className="absolute inset-0 z-10 flex items-center justify-center bg-[#0A1120]/35 hover:bg-[#0A1120]/25 transition-colors cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 rounded-full bg-white text-[#122347] flex items-center justify-center shadow-lg"
                    >
                      <Play className="w-7 h-7 fill-[#1870B0] text-[#1870B0] ml-0.5" />
                    </motion.div>
                  </button>
                )}
              </div>

              <div className="px-4 py-2.5 bg-[#0F1A2E] border-t border-[#1E3254] flex items-center justify-between text-xs text-[#CBD5E1]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 rounded hover:bg-[#1E3254] text-white"
                    aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1.5 rounded hover:bg-[#1E3254] text-[#CBD5E1] hover:text-white"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="hidden sm:inline text-[#CBD5E1]">
                    Greater Noida (West) • Automated Sealing Lines
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="p-1.5 rounded hover:bg-[#1E3254] text-[#CBD5E1] hover:text-white"
                  aria-label="Fullscreen Video"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {siteData.factoryShowcase.metrics.map((m, idx) => {
                const metricColors = [
                  { bar: 'bg-[#1870B0] dark:bg-[#38BDF8]', text: 'text-[#1870B0] dark:text-[#38BDF8]' },
                  { bar: 'bg-[#122347] dark:bg-[#1870B0]', text: 'text-[#122347] dark:text-[#7DD3FC]' },
                  { bar: 'bg-[#059669] dark:bg-[#10B981]', text: 'text-[#059669] dark:text-[#34D399]' },
                  { bar: 'bg-[#1870B0] dark:bg-[#38BDF8]', text: 'text-[#1870B0] dark:text-[#38BDF8]' }
                ];
                const mc = metricColors[idx % metricColors.length];
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    className="relative overflow-hidden p-4 rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] shadow-sm"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 ${mc.bar}`} />
                    <div className={`font-display text-lg sm:text-xl font-extrabold ${mc.text}`}>
                      {m.value}
                    </div>
                    <div className="text-xs font-bold text-[#122347] dark:text-[#F8FAFC] mt-1">
                      {m.label}
                    </div>
                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5 leading-snug">
                      {m.desc}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Live Animated 2-Step Sealing & Job Work Visualizer (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#132038] border border-[#E2E8F0] dark:border-[#1E3254] shadow-md">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="section-pill">
                  {siteData.factoryShowcase.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setIsAutoPlayingDiagram((v) => !v)}
                  className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#1870B0] dark:hover:text-[#38BDF8]"
                >
                  {isAutoPlayingDiagram ? 'Auto-Playing' : 'Paused (Click to Play)'}
                </button>
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#122347] dark:text-[#F8FAFC]">
                {siteData.factoryShowcase.title}
              </h3>

              {/* Animated Visual Cross-Section Diagram */}
              <div className="mt-4 p-4 rounded-xl bg-[#0F1A2E] border border-[#1E3254] relative overflow-hidden">
                <div className="h-36 flex flex-col items-center justify-center relative">
                  <motion.div
                    animate={{
                      y: activeStep === 0 ? 18 : activeStep === 1 ? 18 : 0,
                      backgroundColor:
                        activeStep === 0 ? '#1870B0' : activeStep === 1 ? '#38BDF8' : '#059669'
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    className={`w-36 h-4 rounded-t-md flex items-center justify-center text-[10px] font-bold shadow-sm z-10 ${
                      activeStep === 1 ? 'text-[#0A1120]' : 'text-white'
                    }`}
                  >
                    {activeStep === 0 ? '185°C HOT JAW' : activeStep === 1 ? '18°C COLD JAW' : 'PRESS OPEN'}
                  </motion.div>

                  <div className="relative flex flex-col items-center my-2">
                    <div className="w-6 h-5 bg-[#CBD5E1] rounded-t-sm border border-[#94A3B8]" />
                    <div className="w-24 h-3.5 bg-[#E2E8F0] rounded-sm relative flex items-center justify-center">
                      <AnimatePresence>
                        {activeStep === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scaleX: 0.7 }}
                            animate={{ opacity: [0.4, 0.9, 0.4], scaleX: 1.05 }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="absolute inset-0 bg-[#38BDF8]/80 rounded-sm blur-[2px]"
                          />
                        )}
                        {activeStep === 1 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0.4, 0.85, 0.4] }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.9 }}
                            className="absolute inset-0 bg-[#7DD3FC]/80 rounded-sm blur-[2px]"
                          />
                        )}
                        {activeStep === 2 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute -right-7 -top-2 w-5 h-5 rounded-full bg-[#059669] text-white flex items-center justify-center shadow"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="w-40 h-2 bg-[#475569] rounded-full mt-0.5" />
                  </div>

                  <div className="w-44 h-3 bg-[#1E3254] rounded-b-md" />
                </div>

                <div className="mt-2 text-center text-xs font-semibold text-[#F8FAFC]">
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
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        isActive
                          ? idx === 2
                            ? 'bg-[#ECFDF5] dark:bg-[#059669]/15 border-[#10B981]/60 shadow-sm'
                            : 'bg-[#EAF3FA] dark:bg-[#1870B0]/15 border-[#1870B0]/60 dark:border-[#38BDF8]/50 shadow-sm'
                          : 'bg-[#F8FAFC] dark:bg-[#0F1A2E] border-[#E2E8F0] dark:border-[#1E3254] hover:border-[#1870B0]/40 dark:hover:border-[#38BDF8]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              idx === 0
                                ? 'bg-[#1870B0] text-white'
                                : idx === 1
                                ? 'bg-[#122347] text-white dark:bg-[#38BDF8] dark:text-[#0A1120]'
                                : 'bg-[#059669] text-white'
                            }`}
                          >
                            {s.step}
                          </span>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#122347] dark:text-[#F8FAFC]">
                              {s.title}
                            </h4>
                            <span
                              className={`text-[11px] font-semibold ${
                                idx === 2
                                  ? 'text-[#059669] dark:text-[#34D399]'
                                  : 'text-[#1870B0] dark:text-[#38BDF8]'
                              }`}
                            >
                              {s.time}
                            </span>
                          </div>
                        </div>
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            idx === 2
                              ? 'text-[#059669] dark:text-[#34D399]'
                              : 'text-[#1870B0] dark:text-[#38BDF8]'
                          }`}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-[#475569] dark:text-[#CBD5E1] pl-8">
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
