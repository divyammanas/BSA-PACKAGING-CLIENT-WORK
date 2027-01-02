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
      className="relative py-16 md:py-24 section-secondary border-b border-[rgba(93,180,218,0.15)] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-20 right-0 w-[460px] h-[360px] rounded-full blur-[130px] opacity-35"
        style={{ background: 'rgba(0, 200, 245, 0.14)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Factory Video + Metrics (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="rounded-2xl overflow-hidden bg-[#030B17] border border-[rgba(0,200,245,0.28)] shadow-[0_0_32px_rgba(0,200,245,0.12)]">
              <div className="relative min-h-[250px] sm:min-h-0 sm:aspect-video w-full bg-[#030B17] flex items-center justify-center">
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
                  <div className="relative w-full h-full min-h-[250px] bg-[#071426] p-4 sm:p-6 flex flex-col items-center justify-center text-center">
                    <img
                      src="/assets/products/showroom-display.jpg"
                      alt="BSA Packaging Greater Noida Facility & Showroom"
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                    />
                    <div className="relative z-10 max-w-md p-6 rounded-2xl bg-[#030B17]/88 border border-[rgba(0,200,245,0.35)] backdrop-blur-md shadow-[0_0_30px_rgba(0,200,245,0.16)]">
                      <h3 className="font-display text-lg font-bold text-[#F7FAFF]">
                        Greater Noida (West) Sealing Unit
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#A8B8CA]">
                        {siteData.factoryShowcase.video.caption}
                      </p>
                      <a
                        href="#quote"
                        className="btn-cyan mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs"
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
                    className="absolute inset-0 z-10 flex items-center justify-center bg-[#030B17]/40 hover:bg-[#030B17]/25 transition-colors cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00C8F5] to-[#078DBB] text-[#030B17] flex items-center justify-center shadow-[0_0_35px_rgba(0,200,245,0.55)]"
                    >
                      <Play className="w-7 h-7 fill-[#030B17] ml-0.5" />
                    </motion.div>
                  </button>
                )}
              </div>

              <div className="px-4 py-2.5 bg-[#071426] border-t border-[rgba(93,180,218,0.18)] flex items-center justify-between text-xs text-[#A8B8CA]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 rounded-lg hover:bg-[#0D2035] text-[#00C8F5]"
                    aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1.5 rounded-lg hover:bg-[#0D2035] text-[#A8B8CA] hover:text-[#08D9FF]"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="hidden sm:inline text-[#71869C]">
                    Greater Noida (West) • Automated Sealing Lines
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  className="p-1.5 rounded-lg hover:bg-[#0D2035] text-[#A8B8CA] hover:text-[#08D9FF]"
                  aria-label="Fullscreen Video"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 4-Metric Glass Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {siteData.factoryShowcase.metrics.map((m, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3 }}
                  className="glass-card relative overflow-hidden p-4 rounded-2xl"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00C8F5] to-[#075B86]" />
                  <div className="font-display text-lg sm:text-xl font-extrabold text-[#08D9FF]">
                    {m.value}
                  </div>
                  <div className="text-xs font-bold text-[#F7FAFF] mt-1">
                    {m.label}
                  </div>
                  <div className="text-[11px] text-[#71869C] mt-0.5 leading-snug">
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
            <div className="glass-card-static p-6 sm:p-7 rounded-2xl">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="section-pill">
                  {siteData.factoryShowcase.badge}
                </span>
                <button
                  type="button"
                  onClick={() => setIsAutoPlayingDiagram((v) => !v)}
                  className="text-[11px] font-semibold text-[#71869C] hover:text-[#08D9FF] transition-colors"
                >
                  {isAutoPlayingDiagram ? 'Auto-Playing' : 'Paused (Click to Play)'}
                </button>
              </div>
              <h3 className="font-display text-xl font-extrabold text-[#F7FAFF]">
                {siteData.factoryShowcase.title}
              </h3>

              {/* Animated Technical Cross-Section Diagram */}
              <div className="mt-4 p-4 rounded-xl bg-[#030B17] border border-[rgba(0,200,245,0.28)] relative overflow-hidden">
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(0,200,245,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,245,0.22) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}
                />
                <div className="h-36 flex flex-col items-center justify-center relative z-10">
                  <motion.div
                    animate={{
                      y: activeStep === 0 ? 18 : activeStep === 1 ? 18 : 0,
                      backgroundColor:
                        activeStep === 0 ? '#00C8F5' : activeStep === 1 ? '#58DDF5' : '#078DBB'
                    }}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                    className={`w-40 h-5 rounded-t-md flex items-center justify-center text-[10px] font-bold tracking-wider shadow-[0_0_20px_rgba(0,200,245,0.45)] z-10 ${
                      activeStep === 2 ? 'text-[#F7FAFF]' : 'text-[#030B17]'
                    }`}
                  >
                    {activeStep === 0 ? '185°C HOT JAW' : activeStep === 1 ? '18°C COLD JAW' : 'PRESS OPEN'}
                  </motion.div>

                  <div className="relative flex flex-col items-center my-2">
                    <div className="w-6 h-5 bg-[#A8B8CA] rounded-t-sm border border-[#71869C]" />
                    <div className="w-24 h-3.5 bg-[#F7FAFF]/90 rounded-sm relative flex items-center justify-center">
                      <AnimatePresence>
                        {activeStep === 0 && (
                          <motion.div
                            initial={{ opacity: 0, scaleX: 0.7 }}
                            animate={{ opacity: [0.45, 0.95, 0.45], scaleX: 1.08 }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="absolute inset-0 bg-[#00C8F5] rounded-sm blur-[3px]"
                          />
                        )}
                        {activeStep === 1 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0.4, 0.9, 0.4] }}
                            exit={{ opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 0.9 }}
                            className="absolute inset-0 bg-[#58DDF5] rounded-sm blur-[3px]"
                          />
                        )}
                        {activeStep === 2 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute -right-8 -top-2 w-6 h-6 rounded-full bg-[#00C8F5] text-[#030B17] flex items-center justify-center shadow-[0_0_16px_rgba(0,200,245,0.7)]"
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="w-44 h-2 bg-[#075B86] rounded-full mt-0.5 border border-[rgba(0,200,245,0.3)]" />
                  </div>

                  <div className="w-48 h-3 bg-[#0D2035] border border-[rgba(93,180,218,0.28)] rounded-b-md" />
                </div>

                <div className="relative z-10 mt-2 text-center text-xs font-semibold text-[#F7FAFF]">
                  {activeStep === 0 && 'Step 1: High-Temp Hot Press melts boat ribs into film'}
                  {activeStep === 1 && 'Step 2: Instant Cold Lock sets & seals the joint'}
                  {activeStep === 2 && 'Result: 100% Leak-Proof Structural Weld'}
                </div>
              </div>

              {/* Interactive Step Cards with Connecting Line */}
              <div className="relative mt-4 space-y-2.5">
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
                          ? 'bg-[rgba(0,200,245,0.12)] border-[rgba(0,200,245,0.5)] shadow-[0_0_22px_rgba(0,200,245,0.18)]'
                          : 'bg-[rgba(7,20,38,0.72)] border-[rgba(93,180,218,0.15)] hover:border-[rgba(0,200,245,0.35)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-all ${
                              isActive
                                ? 'bg-gradient-to-br from-[#00C8F5] to-[#08D9FF] text-[#030B17] shadow-[0_0_12px_rgba(0,200,245,0.5)]'
                                : 'bg-[#0D2035] border border-[rgba(0,200,245,0.3)] text-[#58DDF5]'
                            }`}
                          >
                            {s.step}
                          </span>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-[#F7FAFF]">
                              {s.title}
                            </h4>
                            <span className="text-[11px] font-semibold text-[#00C8F5]">
                              {s.time}
                            </span>
                          </div>
                        </div>
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#08D9FF]' : 'text-[#526A82]'}`} />
                      </div>
                      <p className="mt-1.5 text-xs text-[#A8B8CA] pl-8">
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
