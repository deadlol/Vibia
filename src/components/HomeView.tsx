import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GeometricShape } from './GeometricShape';
import { ActivePanel, ContentDictionary, Lang } from '../types';
import { getHomeParallaxState, PANEL_TRANSITION, SMOOTH_EASE, SOFT_SPRING } from '../utils/motion';
import { isRtlLang } from '../utils/routing';

interface HomeViewProps {
  dict: ContentDictionary;
  lang: Lang;
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  theme?: 'light' | 'dark';
  onNavigateToPricing?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  dict,
  lang,
  activePanel,
  setActivePanel,
  theme = 'light',
  onNavigateToPricing,
}) => {
  const isRtl = isRtlLang(lang);
  const parallaxState = getHomeParallaxState(activePanel, isRtl);

  return (
    <motion.section
      initial={false}
      animate={parallaxState}
      transition={PANEL_TRANSITION}
      className="relative w-full h-screen flex items-center justify-center px-6 md:px-16 bg-[#f4f4f4] dark:bg-zinc-950 overflow-hidden z-10 will-change-transform transition-colors duration-500"
    >
      <GeometricShape theme={theme} />

      <div className={`relative z-10 max-w-4xl mx-auto text-center pointer-events-auto pb-24 md:pb-0 pt-12 md:pt-0 ${activePanel !== 'home' ? 'pointer-events-none' : ''}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={lang}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.34, ease: SMOOTH_EASE }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-black dark:text-white select-none">
              {dict.homeTitle}
            </h1>

            <p className="mt-6 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
              {dict.homeSubtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SOFT_SPRING}
            onClick={() => setActivePanel('contact')}
            className="px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs md:text-sm font-bold tracking-wide hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-300 shadow-md cursor-pointer"
          >
            {dict.heroPrimaryCta}
          </motion.button>
          <motion.button
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={SOFT_SPRING}
            onClick={() => setActivePanel('works')}
            className="px-6 py-3 rounded-full border border-black text-black dark:border-white dark:text-white text-xs md:text-sm font-bold tracking-wide hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors duration-300 cursor-pointer"
          >
            {dict.heroSecondaryCta}
          </motion.button>
          {onNavigateToPricing && (
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={SOFT_SPRING}
              onClick={onNavigateToPricing}
              className="px-6 py-3 rounded-full border border-blue-600/50 text-blue-600 dark:border-blue-400/50 dark:text-blue-400 text-xs md:text-sm font-bold tracking-wide hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-colors duration-300 cursor-pointer flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              <span>{dict.salonPlansCta}</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.section>
  );
};
