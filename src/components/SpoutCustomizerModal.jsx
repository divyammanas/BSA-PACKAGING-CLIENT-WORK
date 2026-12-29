import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check, SlidersHorizontal } from 'lucide-react';
import { siteData } from '../data/siteData';
import { useStore } from '../context/StoreContext';

export default function SpoutCustomizerModal({ isOpen, onClose, onApply, initialSpec }) {
  const cfg = siteData.spoutCustomizer;
  const { spoutSizes } = useStore();
  const sizesList = spoutSizes.length > 0 ? spoutSizes : cfg.sizes;
  const defaultSize = sizesList[1] || sizesList[0];

  const [selectedSizeId, setSelectedSizeId] = useState(defaultSize.id);
  const [selectedCap, setSelectedCap] = useState(defaultSize.caps[0]);
  const [selectedUnit, setSelectedUnit] = useState(cfg.unitOptions[0]);
  const [supplyFormat, setSupplyFormat] = useState('assembled');
  const [capColorId, setCapColorId] = useState('white');
  const [nozzleColorId, setNozzleColorId] = useState('white');

  const activeSize = sizesList.find((s) => s.id === selectedSizeId) || defaultSize;
  const showUnitOption = activeSize.supportsWholeUnit && selectedCap === 'Flip Cap';

  // Restore previous customization when reopening or when admin edits sizes/caps
  useEffect(() => {
    if (isOpen && initialSpec) {
      const targetSize = sizesList.find((s) => s.id === initialSpec.sizeId) || defaultSize;
      setSelectedSizeId(targetSize.id);
      setSelectedCap(targetSize.caps.includes(initialSpec.capType) ? initialSpec.capType : targetSize.caps[0]);
      setSelectedUnit(initialSpec.unitOption || cfg.unitOptions[0]);
      setSupplyFormat(initialSpec.supplyFormatId || 'assembled');
      setCapColorId(initialSpec.capColorId || 'white');
      setNozzleColorId(initialSpec.nozzleColorId || 'white');
    }
  }, [isOpen, initialSpec, sizesList, defaultSize, cfg.unitOptions]);

  // Guard against admin deleting currently selected size or cap live
  useEffect(() => {
    if (!sizesList.some((s) => s.id === selectedSizeId)) {
      setSelectedSizeId(defaultSize.id);
      setSelectedCap(defaultSize.caps[0]);
    } else if (!activeSize.caps.includes(selectedCap)) {
      setSelectedCap(activeSize.caps[0] || 'Normal Cap');
    }
  }, [sizesList, selectedSizeId, activeSize, selectedCap, defaultSize]);

  // Ensure selected cap is valid for newly chosen size
  const handleSelectSize = (sizeObj) => {
    setSelectedSizeId(sizeObj.id);
    if (!sizeObj.caps.includes(selectedCap)) {
      setSelectedCap(sizeObj.caps[0]);
    }
  };

  // Close on ESC
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const capColor = cfg.colors.find((c) => c.id === capColorId) || cfg.colors[0];
  const nozzleColor = cfg.colors.find((c) => c.id === nozzleColorId) || cfg.colors[0];

  // Dynamic visual preview photo matched to selection
  const getPreviewImage = () => {
    if (selectedCap === 'Flip Cap') return '/assets/products/cap-fliptop-studio-centered.jpg';
    if (selectedCap === 'Flower Cap') return '/assets/products/cap-antichoke-centered.jpg';
    if (supplyFormat === 'unassembled' || capColorId === 'red' || nozzleColorId === 'red') {
      return '/assets/products/cap-red-boat-centered.jpg';
    }
    return '/assets/products/cap-screw-centered.jpg';
  };

  const handleLoadIntoQuote = () => {
    const spec = {
      sizeId: activeSize.id,
      sizeLabel: activeSize.label,
      channel: activeSize.channel,
      capType: selectedCap,
      unitOption: showUnitOption ? selectedUnit : null,
      supplyFormatId: supplyFormat,
      supplyFormatLabel: supplyFormat === 'assembled' ? 'Assembled' : 'Unassembled',
      capColorId: capColor.id,
      capColorName: capColor.name,
      capColorHex: capColor.hex,
      nozzleColorId: nozzleColor.id,
      nozzleColorName: nozzleColor.name,
      nozzleColorHex: nozzleColor.hex,
      previewImage: getPreviewImage()
    };

    if (onApply) {
      onApply(spec);
    }
    onClose();

    setTimeout(() => {
      const quoteEl = document.querySelector('#quote');
      if (quoteEl) {
        quoteEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Spout Customizer"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-white dark:bg-slate-900 border border-[#D5E3F0] dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative px-5 sm:px-6 py-4 bg-gradient-to-r from-[#0F2758] via-[#2563EB] to-[#06B6D4] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/20 text-white flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-tight">
                    {cfg.title}
                  </h2>
                  <p className="text-xs text-sky-100 mt-0.5">
                    {cfg.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/15 transition-colors"
                aria-label="Close customizer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Left 7 Cols: Controls */}
              <div className="lg:col-span-7 space-y-5">

                {/* Step 1: Neck Size */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#182850] dark:text-white">
                      1. Select Spout Size (mm)
                    </span>
                    <span className="text-[11px] font-medium text-[#1870B0] dark:text-sky-400">
                      {activeSize.channel}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {sizesList.map((size) => {
                      const active = size.id === selectedSizeId;
                      return (
                        <button
                          key={size.id}
                          type="button"
                          onClick={() => handleSelectSize(size)}
                          className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-all ${
                            active
                              ? 'bg-[#1870B0] text-white border-[#1870B0] shadow-sm'
                              : 'bg-[#F2F7FC] dark:bg-slate-800 text-[#182850] dark:text-slate-200 border-[#D5E3F0] dark:border-slate-700 hover:border-[#1870B0]/60'
                          }`}
                        >
                          {size.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Cap Type (Dynamic based on size!) */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#182850] dark:text-white block mb-2">
                    2. Cap Type (for {activeSize.label})
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeSize.caps.map((cap) => {
                      const active = cap === selectedCap;
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => setSelectedCap(cap)}
                          className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-all ${
                            active
                              ? 'bg-[#182850] text-white border-[#182850] dark:bg-[#1870B0] dark:border-[#1870B0]'
                              : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-[#D5E3F0] dark:border-slate-700 hover:border-[#1870B0]/60'
                          }`}
                        >
                          {cap}
                        </button>
                      );
                    })}
                  </div>

                  {/* Extra Choice for 21 mm Flip Cap (From Diary Page 04!) */}
                  {showUnitOption && (
                    <div className="mt-3 p-3 rounded-lg bg-[#EAF3FA]/80 dark:bg-slate-800/80 border border-[#1870B0]/25 dark:border-slate-700">
                      <span className="text-[11px] font-semibold text-[#182850] dark:text-sky-300 block mb-2">
                        21 mm Flip Cap Configuration:
                      </span>
                      <div className="flex flex-col sm:flex-row gap-2">
                        {cfg.unitOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSelectedUnit(opt)}
                            className={`flex-1 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                              selectedUnit === opt
                                ? 'bg-white dark:bg-slate-900 border-[#1870B0] text-[#182850] dark:text-white font-semibold shadow-sm'
                                : 'bg-transparent border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Step 3: Supply Format */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#182850] dark:text-white block mb-2">
                    3. Supply Format
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {cfg.supplyFormats.map((fmt) => {
                      const active = supplyFormat === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setSupplyFormat(fmt.id)}
                          className={`p-3 rounded-lg border text-left transition-all ${
                            active
                              ? 'bg-[#EAF3FA] dark:bg-slate-800 border-[#1870B0] dark:border-sky-400 shadow-sm'
                              : 'bg-white dark:bg-slate-800/50 border-[#D5E3F0] dark:border-slate-700 hover:border-[#1870B0]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#182850] dark:text-white">
                              {fmt.label}
                            </span>
                            {active && <Check className="w-3.5 h-3.5 text-[#1870B0] dark:text-sky-400" />}
                          </div>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                            {fmt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Cap & Nozzle Colors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Cap Color */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#182850] dark:text-white">
                        4. Cap Color
                      </span>
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {capColor.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cfg.colors.map((c) => {
                        const active = c.id === capColorId;
                        return (
                          <button
                            key={`cap-${c.id}`}
                            type="button"
                            onClick={() => setCapColorId(c.id)}
                            title={c.name}
                            aria-label={`Cap color ${c.name}`}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                              active ? 'ring-2 ring-offset-2 ring-[#1870B0] scale-110' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: c.hex, border: `1.5px solid ${c.border}` }}
                          >
                            {active && (
                              <Check
                                className={`w-3.5 h-3.5 ${
                                  c.id === 'white' || c.id === 'yellow' ? 'text-[#182850]' : 'text-white'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Nozzle Color */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#182850] dark:text-white">
                        5. Nozzle Color
                      </span>
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
                        {nozzleColor.name}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {cfg.colors.map((c) => {
                        const active = c.id === nozzleColorId;
                        return (
                          <button
                            key={`noz-${c.id}`}
                            type="button"
                            onClick={() => setNozzleColorId(c.id)}
                            title={c.name}
                            aria-label={`Nozzle color ${c.name}`}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                              active ? 'ring-2 ring-offset-2 ring-[#1870B0] scale-110' : 'hover:scale-105'
                            }`}
                            style={{ backgroundColor: c.hex, border: `1.5px solid ${c.border}` }}
                          >
                            {active && (
                              <Check
                                className={`w-3.5 h-3.5 ${
                                  c.id === 'white' || c.id === 'yellow' ? 'text-[#182850]' : 'text-white'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Live Preview & Summary */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="rounded-xl bg-[#F2F7FC] dark:bg-slate-800/70 border border-[#D5E3F0] dark:border-slate-700 overflow-hidden">
                  <div className="aspect-[4/3] w-full bg-[#EDF4FA] dark:bg-slate-800 flex items-center justify-center overflow-hidden border-b border-[#D5E3F0] dark:border-slate-700">
                    <img
                      src={getPreviewImage()}
                      alt={`${activeSize.label} ${selectedCap} preview`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="p-4 space-y-2.5 text-xs">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1870B0] dark:text-sky-400">
                      Your Configuration
                    </div>
                    <div className="divide-y divide-[#D5E3F0] dark:divide-slate-700">
                      <div className="py-1.5 flex justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Size</span>
                        <span className="font-semibold text-[#182850] dark:text-white">{activeSize.label}</span>
                      </div>
                      <div className="py-1.5 flex justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Nozzle</span>
                        <span className="font-medium text-[#182850] dark:text-white text-right">{activeSize.channel}</span>
                      </div>
                      <div className="py-1.5 flex justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Cap Type</span>
                        <span className="font-semibold text-[#182850] dark:text-white">{selectedCap}</span>
                      </div>
                      {showUnitOption && (
                        <div className="py-1.5 flex justify-between gap-2">
                          <span className="text-slate-500 dark:text-slate-400">Unit Style</span>
                          <span className="font-medium text-[#182850] dark:text-white text-right">{selectedUnit}</span>
                        </div>
                      )}
                      <div className="py-1.5 flex justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Format</span>
                        <span className="font-semibold text-[#182850] dark:text-white capitalize">{supplyFormat}</span>
                      </div>
                      <div className="py-1.5 flex items-center justify-between gap-2">
                        <span className="text-slate-500 dark:text-slate-400">Colors</span>
                        <div className="flex items-center gap-2 font-medium text-[#182850] dark:text-white">
                          <span className="inline-flex items-center gap-1">
                            <span
                              className="w-3 h-3 rounded-full inline-block"
                              style={{ backgroundColor: capColor.hex, border: `1px solid ${capColor.border}` }}
                            />
                            Cap: {capColor.short}
                          </span>
                          <span className="text-slate-400">|</span>
                          <span className="inline-flex items-center gap-1">
                            <span
                              className="w-3 h-3 rounded-full inline-block"
                              style={{ backgroundColor: nozzleColor.hex, border: `1px solid ${nozzleColor.border}` }}
                            />
                            Noz: {nozzleColor.short}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLoadIntoQuote}
                  className="btn-vibrant w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Load into Quotation Form</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
