import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Instagram, Sun, Moon } from 'lucide-react';
import { ActivePanel, ContentDictionary, Lang } from '../types';
import { SMOOTH_EASE, SOFT_SPRING } from '../utils/motion';
import { isRtlLang } from '../utils/routing';

interface HeaderProps {
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  lang: Lang;
  setLang: (lang: Lang) => void;
  dict: ContentDictionary;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
  onNavigateToArabic?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePanel,
  setActivePanel,
  lang,
  setLang,
  dict,
  theme = 'light',
  toggleTheme,
  onNavigateToArabic,
}) => {
  const isRtl = isRtlLang(lang);
  const isArabicEdition = lang === 'ar';
  const isHome = activePanel === 'home';

  const panelTabs: { id: Exclude<ActivePanel, 'home'>; label: string }[] = [
    { id: 'works', label: dict.navWorks },
    { id: 'about', label: dict.navAbout },
    { id: 'contact', label: dict.navContact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 flex items-center justify-between gap-2 sm:gap-3 ${
        isHome
          ? 'pointer-events-none p-6 lg:p-12'
          : 'pointer-events-auto lg:pointer-events-none px-3.5 py-3 sm:px-6 lg:p-10 bg-[#f4f4f4]/88 dark:bg-zinc-950/88 backdrop-blur-md border-b border-black/6 dark:border-white/10 lg:bg-transparent lg:dark:bg-transparent lg:backdrop-blur-none lg:border-b-0'
      }`}
    >
      {/* Home Brand Wordmark OR Active Panel Direct Switcher */}
      <div className={isRtl ? 'order-2' : 'order-1'}>
        <AnimatePresence mode="wait" initial={false}>
          {isHome ? (
            <motion.div
              key="brand-wordmark"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              className="pointer-events-auto"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={SOFT_SPRING}
                onClick={() => setActivePanel('home')}
                className="text-3xl md:text-4xl font-extrabold tracking-tighter text-black dark:text-white cursor-pointer uppercase select-none focus:outline-none whitespace-nowrap shrink-0"
                aria-label="VIBIA Home"
              >
                VIBIA
              </motion.button>
            </motion.div>
          ) : (
            <motion.nav
              key="panel-switcher"
              aria-label={dict.panelNavAriaLabel}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 p-1 rounded-full bg-black/5 dark:bg-white/10 lg:bg-white/85 lg:dark:bg-zinc-900/85 lg:backdrop-blur-md lg:border lg:border-black/8 lg:dark:border-white/10"
            >
              {panelTabs.map((tab) => {
                const isActive = activePanel === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivePanel(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'text-white dark:text-black'
                        : 'text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-panel-pill"
                        transition={SOFT_SPRING}
                        className="absolute inset-0 rounded-full bg-black dark:bg-white -z-0"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Right/Left Zone: Back button when inside panel OR Home Controls */}
      <div className={isRtl ? 'order-1' : 'order-2'}>
        <AnimatePresence mode="wait" initial={false}>
          {!isHome ? (
            <motion.div
              key="back-btn"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="pointer-events-auto flex items-center"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={SOFT_SPRING}
                onClick={() => setActivePanel('home')}
                className="flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black text-white dark:bg-white dark:text-black text-[11px] sm:text-xs font-bold tracking-wider hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{dict.backLabel}</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="home-controls"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="pointer-events-auto flex items-center gap-4 md:gap-6"
            >
              {toggleTheme && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={SOFT_SPRING}
                  onClick={toggleTheme}
                  className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Toggle dark mode"
                >
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>
              )}

              {!isArabicEdition && (
                <div className="flex items-center gap-2.5 md:gap-3">
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
                    className="text-sm font-bold cursor-pointer hover:opacity-60 border-b-2 border-black dark:border-white pb-0.5 transition-opacity focus:outline-none whitespace-nowrap shrink-0"
                    aria-label="Toggle language"
                  >
                    {lang === 'en' ? 'FA' : 'EN'}
                  </motion.button>
                  <span
                    aria-hidden="true"
                    className="h-3 w-px bg-black/20 dark:bg-white/20"
                  />
                  <a
                    href="/ar"
                    dir="rtl"
                    lang="ar"
                    onClick={(e) => {
                      if (
                        onNavigateToArabic &&
                        !e.metaKey &&
                        !e.ctrlKey &&
                        !e.shiftKey &&
                        !e.altKey &&
                        e.button === 0
                      ) {
                        e.preventDefault();
                        onNavigateToArabic();
                      }
                    }}
                    className="font-arabic text-[11px] font-medium text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    العَرَبِيّة
                  </a>
                </div>
              )}

              <nav className="flex items-center gap-3 md:gap-4 text-black dark:text-white" aria-label="Social Links">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-60 transition-opacity"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
