import React from 'react';
import { motion } from 'motion/react';
import { ActivePanel, ContentDictionary, Lang } from '../types';
import { ExternalLink } from 'lucide-react';
import {
  getSidePanelHiddenX,
  PANEL_TRANSITION,
  SMOOTH_EASE,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';
import { isRtlLang } from '../utils/routing';

interface AboutPanelProps {
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  lang: Lang;
  dict: ContentDictionary;
}

export const AboutPanel: React.FC<AboutPanelProps> = ({
  activePanel,
  lang,
  dict,
}) => {
  const isRtl = isRtlLang(lang);
  const isOpen = activePanel === 'about';

  const variants = {
    hidden: { x: getSidePanelHiddenX('about', isRtl), opacity: 0.85 },
    visible: { x: '0%', opacity: 1 }
  };

  return (
    <motion.section
      initial="hidden"
      animate={isOpen ? 'visible' : 'hidden'}
      variants={variants}
      transition={PANEL_TRANSITION}
      aria-hidden={!isOpen}
      className={`absolute inset-0 w-full h-full flex flex-col lg:flex-row z-30 bg-[#f4f4f4] dark:bg-zinc-950 overflow-y-auto lg:overflow-hidden will-change-transform ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className={`w-full lg:w-1/2 shrink-0 lg:h-full flex items-center justify-center px-6 pt-24 pb-6 sm:px-10 lg:py-16 lg:px-12 xl:px-16 ${isRtl ? 'lg:pr-16 xl:pr-24' : 'lg:pl-16 xl:pl-24'} bg-gray-200/50 dark:bg-zinc-900/50 relative overflow-hidden`}>
        <motion.div
          animate={{ scale: isOpen ? 1 : 0.94, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE, delay: isOpen ? 0.1 : 0 }}
          className="relative w-full aspect-[4/3] max-w-[min(32rem,calc(42vh*4/3))] lg:max-w-[min(32rem,calc(62vh*4/3))] rounded-2xl overflow-hidden shadow-2xl group will-change-transform bg-zinc-900"
        >
          <img
            src="https://iili.io/n5Q37JS.jpg"
            alt="VIBIA logo"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 cubic-transition group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 dark:bg-black/40 group-hover:bg-transparent transition-colors duration-500" />
        </motion.div>
      </div>

      <div className={`w-full lg:w-1/2 h-auto lg:h-full bg-[#f4f4f4] dark:bg-zinc-950 flex flex-col px-6 sm:px-12 lg:px-16 xl:px-20 pt-7 pb-12 lg:py-16 lg:overflow-y-auto ${isRtl ? 'lg:pl-20 xl:pl-24' : 'lg:pr-20 xl:pr-24'}`}>
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate={isOpen ? 'visible' : 'hidden'}
          className="max-w-xl w-full lg:my-auto mx-auto lg:mx-0 space-y-7 lg:space-y-8"
        >
          <motion.div variants={staggerItemVariants}>
            <span className="text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400 block mb-2">
              {dict.aboutTitle}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-black dark:text-white leading-tight [text-wrap:balance]">
              {dict.aboutBigTitle}
            </h2>
          </motion.div>

          <motion.div
            variants={staggerItemVariants}
            className="space-y-3.5 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium"
          >
            <p>{dict.aboutBioPara1}</p>
            <p>{dict.aboutBioPara2}</p>
          </motion.div>

          {/* 4-Step Editorial Collaboration Process */}
          <motion.div
            variants={staggerItemVariants}
            className="pt-6 border-t border-gray-200 dark:border-zinc-800"
          >
            <h3 className="text-xs font-bold tracking-widest text-gray-500 dark:text-gray-400 mb-4">
              {dict.processHeader}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {dict.processSteps.map((step) => (
                <div key={step.number} className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 tabular-nums">
                      {step.number}.
                    </span>
                    <h4 className="text-sm font-extrabold text-black dark:text-white">
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.summary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Upgraded Selected Portfolio Projects */}
          <motion.div
            variants={staggerItemVariants}
            className="pt-6 border-t border-gray-200 dark:border-zinc-800"
          >
            <h3 className="text-xs font-bold tracking-widest text-gray-500 dark:text-gray-400 mb-3">
              {dict.projectsHeader}
            </h3>
            <div className="divide-y divide-gray-200 dark:divide-zinc-800">
              {dict.projects.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
                >
                  <div className="min-w-0">
                    <span className="block text-sm font-extrabold text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {project.title}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400 font-medium mt-0.5 truncate">
                      {project.role}
                    </span>
                  </div>
                  <ExternalLink
                    size={16}
                    className="shrink-0 text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-transform duration-300 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};
