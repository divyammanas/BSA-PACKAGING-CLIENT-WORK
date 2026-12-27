import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import FactoryVideoSection from './components/FactoryVideoSection';
import BusinessPillars from './components/BusinessPillars';
import SpoutCatalog from './components/SpoutCatalog';
import IndustriesPouchGrid from './components/IndustriesPouchGrid';
import SampleGallerySection from './components/SampleGallerySection';
import PanIndiaReach from './components/PanIndiaReach';
import FAQSection from './components/FAQSection';
import QuoteFormSection from './components/QuoteFormSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import LeadershipSection from './components/LeadershipSection';
import Footer from './components/Footer';
import InteractiveBackground from './components/InteractiveBackground';
import SpoutCustomizerModal from './components/SpoutCustomizerModal';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedSpout, setPreselectedSpout] = useState('');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customSpoutSpec, setCustomSpoutSpec] = useState(null);

  const handleSelectService = (serviceName) => {
    setPreselectedService(serviceName);
  };

  const handleSelectSpout = (spoutName) => {
    setPreselectedSpout(spoutName);
  };

  const handleApplyCustomSpout = (spec) => {
    setCustomSpoutSpec(spec);
    setPreselectedService('Direct Spout Supply (Bulk Trading)');
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F2F7FC] dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 flex flex-col transition-colors duration-200 relative">
        <InteractiveBackground />
        <Header onSelectService={handleSelectService} />

        <main className="flex-grow relative z-10">
          <Hero />
          <FactoryVideoSection />
          <BusinessPillars
            onSelectService={handleSelectService}
            onOpenCustomizer={() => setCustomizerOpen(true)}
          />
          <SpoutCatalog onSelectSpout={handleSelectSpout} />
          <IndustriesPouchGrid />
          <SampleGallerySection />
          <PanIndiaReach />
          <FAQSection />
          <QuoteFormSection
            preselectedService={preselectedService}
            preselectedSpout={preselectedSpout}
            customSpoutSpec={customSpoutSpec}
            onEditCustomSpec={() => setCustomizerOpen(true)}
            onClearCustomSpec={() => setCustomSpoutSpec(null)}
          />
        </main>

        <SpoutCustomizerModal
          isOpen={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
          onApply={handleApplyCustomSpout}
          initialSpec={customSpoutSpec}
        />

        <FloatingWhatsApp />
        <div className="relative z-10">
          <LeadershipSection />
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}
