import React from 'react';
import { motion } from 'motion/react';
import { ActivePanel, ContentDictionary, Lang } from '../types';
import { SMOOTH_EASE } from '../utils/motion';
import { isRtlLang } from '../utils/routing';

interface EdgeNavProps {
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  lang: Lang;
  dict: ContentDictionary;
}

export const EdgeNav: React.FC<EdgeNavProps> = ({
  activePanel,
  setActivePanel,
  lang,
  dict,
}) => {
  const isRtl = isRtlLang(lang);
  const isHome = activePanel === 'home';

  // Toggle panel helper
  const handlePanelClick = (panel: ActivePanel) => {
    if (activePanel === panel) {
      setActivePanel('home');
    } else {
      setActivePanel(panel);
    }
  };

  return (
    <nav aria-label="Edge Navigation">
      <motion.div
        animate={{
          opacity: isHome ? 1 : 0,
          x: isHome ? 0 : isRtl ? 14 : -14,
        }}
        transition={{ duration: 0.35, ease: SMOOTH_EASE }}
        className={`hidden md:flex fixed top-1/2 -translate-y-1/2 z-50 ${
          isHome ? 'pointer-events-auto' : 'pointer-events-none'
        } ${
          isRtl ? 'right-4 md:right-8' : 'left-4 md:left-8'
        }`}
      >
        <button
          onClick={() => handlePanelClick('works')}
          className={`group flex items-center gap-2 cursor-pointer transition-all duration-300 cubic-transition focus:outline-none ${
            activePanel === 'works' ? 'scale-110 opacity-100 font-black' : 'opacity-80 hover:opacity-100'
          }`}
          aria-label={dict.navWorks}
        >
          <span className="vertical-text-start text-xs md:text-sm uppercase tracking-widest font-bold text-black dark:text-white py-2">
            {activePanel === 'works' ? dict.navHome : dict.navWorks}
          </span>
          <span
            className={`w-1.5 h-1.5 rounded-full bg-black dark:bg-white transition-transform duration-300 cubic-transition ${
              activePanel === 'works' ? 'scale-150 bg-blue-600 dark:bg-blue-500' : 'scale-0 group-hover:scale-100'
            }`}
          />
        </button>
      </motion.div>

      <motion.div
        animate={{
          opacity: isHome ? 1 : 0,
          x: isHome ? 0 : isRtl ? -14 : 14,
        }}
        transition={{ duration: 0.35, ease: SMOOTH_EASE }}
        className={`hidden md:flex fixed top-1/2 -translate-y-1/2 z-50 ${
          isHome ? 'pointer-events-auto' : 'pointer-events-none'
        } ${
          isRtl ? 'left-4 md:left-8' : 'right-4 md:right-8'
        }`}
      >
        <button
          onClick={() => handlePanelClick('about')}
          className={`group flex items-center gap-2 cursor-pointer transition-all duration-300 cubic-transition focus:outline-none ${
            activePanel === 'about' ? 'scale-110 opacity-100 font-black' : 'opacity-80 hover:opacity-100'
          }`}
          aria-label={dict.navAbout}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full bg-black dark:bg-white transition-transform duration-300 cubic-transition ${
              activePanel === 'about' ? 'scale-150 bg-blue-600 dark:bg-blue-500' : 'scale-0 group-hover:scale-100'
            }`}
          />
          <span className="vertical-text-end text-xs md:text-sm uppercase tracking-widest font-bold text-black dark:text-white py-2">
            {activePanel === 'about' ? dict.navHome : dict.navAbout}
          </span>
        </button>
      </motion.div>

      <motion.div
        animate={{
          opacity: isHome ? 1 : 0,
          y: isHome ? 0 : 14,
        }}
        transition={{ duration: 0.35, ease: SMOOTH_EASE }}
        className={`fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-50 ${
          isHome ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <button
          onClick={() => handlePanelClick('contact')}
          className={`group flex flex-col items-center gap-1 cursor-pointer transition-all duration-300 cubic-transition focus:outline-none ${
            activePanel === 'contact' ? 'scale-110 opacity-100 font-black' : 'opacity-80 hover:opacity-100'
          }`}
          aria-label={dict.navContact}
        >
          <span className="text-xs md:text-sm uppercase tracking-widest font-bold text-black dark:text-white bg-[#f4f4f4]/80 dark:bg-zinc-950/80 px-2 py-1 rounded backdrop-blur-sm">
            {activePanel === 'contact' ? dict.backLabel : dict.navContact}
          </span>
          <span
            className={`w-8 h-0.5 bg-black dark:bg-white transition-all duration-300 cubic-transition ${
              activePanel === 'contact' ? 'w-12 bg-blue-600 dark:bg-blue-500' : 'w-4 group-hover:w-8'
            }`}
          />
        </button>
      </motion.div>
    </nav>
  );
};
