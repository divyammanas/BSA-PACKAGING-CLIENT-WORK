import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { StoreProvider } from './context/StoreContext';
import { AuthProvider } from './context/AuthContext';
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
import AdminPortal from './components/admin/AdminPortal';

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.hash === '#admin' ||
    window.location.pathname === '/admin' ||
    window.location.pathname.endsWith('/admin')
  );
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(checkIsAdminRoute);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedSpout, setPreselectedSpout] = useState('');
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [customSpoutSpec, setCustomSpoutSpec] = useState(null);

  useEffect(() => {
    const syncRoute = () => setIsAdmin(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleBackToSite = () => {
    if (window.location.hash === '#admin') {
      window.location.hash = '';
    } else if (window.location.pathname.endsWith('/admin')) {
      window.history.pushState({}, '', '/');
    }
    setIsAdmin(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    <MotionConfig reducedMotion="user">
    <ThemeProvider>
      <AuthProvider>
        <StoreProvider>
          {isAdmin ? (
            <AdminPortal onBackToSite={handleBackToSite} />
          ) : (
          <div className="min-h-screen bg-transparent text-[#A8B8CA] flex flex-col relative">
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
        )}
        </StoreProvider>
      </AuthProvider>
    </ThemeProvider>
    </MotionConfig>
  );
}
