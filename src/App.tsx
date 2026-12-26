import React, { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ActivePanel, Lang, Service } from './types';
import { content, services } from './data/dictionary';
import { Header } from './components/Header';
import { EdgeNav } from './components/EdgeNav';
import { HomeView } from './components/HomeView';
import { WorksPanel } from './components/ServicesPanel';
import { AboutPanel } from './components/AboutPanel';
import { ContactPanel } from './components/ContactPanel';
import { Preloader } from './components/Preloader';
import { SalonPricingPage } from './components/SalonPricingPage';
import { useSEO } from './hooks/useSEO';
import { useDarkMode } from './hooks/useDarkMode';
import { useRouter } from './hooks/useRouter';
import { pageVariants } from './utils/motion';
import {
  markPreloaderSeen,
  PRELOADER_MAX_MS,
  PRELOADER_MIN_MS,
  shouldShowPreloader,
} from './utils/preloader';
import { getLangFontClass, isRtlLang } from './utils/routing';

export default function App() {
  const { route, isArabicEdition, navigateTo } = useRouter();
  const [activePanel, setActivePanel] = useState<ActivePanel>('home');
  const [siteLang, setSiteLang] = useState<'fa' | 'en'>('fa');
  const lang: Lang = isArabicEdition ? 'ar' : siteLang;
  const setLang = (next: Lang) => {
    if (next === 'fa' || next === 'en') {
      setSiteLang(next);
    }
  };
  const { theme, toggleTheme } = useDarkMode();
  const [inquiryService, setInquiryService] = useState<Service | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(() =>
    shouldShowPreloader({
      route,
      search: typeof window !== 'undefined' ? window.location.search : '',
      storage: typeof window !== 'undefined' ? window.sessionStorage : null,
    })
  );

  // Preload service images quietly; only show fast intro preloader once per session
  useEffect(() => {
    const preloadAll = Promise.all(
      services.map(
        (service) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.src = service.image;
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
      )
    );

    if (!isLoading) return;

    let cancelled = false;
    const minDelay = new Promise<void>((resolve) => setTimeout(resolve, PRELOADER_MIN_MS));
    const maxCap = new Promise<void>((resolve) => setTimeout(resolve, PRELOADER_MAX_MS));

    Promise.race([Promise.all([preloadAll, minDelay]), maxCap]).then(() => {
      if (cancelled) return;
      markPreloaderSeen(typeof window !== 'undefined' ? window.sessionStorage : null);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [isLoading]);

  const dict = content[lang];
  const isRtl = isRtlLang(lang);
  const fontClass = getLangFontClass(lang);

  useSEO(lang, route);

  const handleRequestConsultation = (service: Service) => {
    setInquiryService(service);
    setActivePanel('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <Preloader isLoading={isLoading} />
      <AnimatePresence mode="wait">
        {route === 'pricing' ? (
          <motion.div
            key={`pricing-page-${isArabicEdition ? 'ar' : 'default'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="min-h-screen w-full"
          >
            <SalonPricingPage
              lang={lang}
              setLang={setLang}
              theme={theme}
              toggleTheme={toggleTheme}
              onNavigateHome={() => navigateTo('home')}
              onNavigateToArabic={() => navigateTo('pricing', { isArabicEdition: true })}
            />
          </motion.div>
        ) : (
          <motion.main
            key={`home-page-${isArabicEdition ? 'ar' : 'default'}`}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`relative w-screen h-screen overflow-hidden bg-[#f4f4f4] dark:bg-zinc-950 text-black dark:text-white select-none transition-colors duration-500 will-change-transform ${fontClass}`}
          >
            <Header
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              lang={lang}
              setLang={setLang}
              dict={dict}
              theme={theme}
              toggleTheme={toggleTheme}
              onNavigateToArabic={() => {
                setActivePanel('home');
                navigateTo('home', { isArabicEdition: true });
              }}
            />

            <EdgeNav
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              lang={lang}
              dict={dict}
            />

            <HomeView
              dict={dict}
              lang={lang}
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              theme={theme}
              onNavigateToPricing={() => navigateTo('pricing')}
            />

            <WorksPanel
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              lang={lang}
              dict={dict}
              services={services}
              onNavigateToPricing={() => navigateTo('pricing')}
              onRequestConsultation={handleRequestConsultation}
            />

            <AboutPanel
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              lang={lang}
              dict={dict}
            />

            <ContactPanel
              activePanel={activePanel}
              setActivePanel={setActivePanel}
              lang={lang}
              dict={dict}
              inquiryService={inquiryService}
              onClearInquiry={() => setInquiryService(null)}
            />
          </motion.main>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
