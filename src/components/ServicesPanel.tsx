import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActivePanel, ContentDictionary, Lang, Service } from '../types';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import {
  getSidePanelHiddenX,
  modalBackdropVariants,
  modalCardVariants,
  PANEL_TRANSITION,
  SMOOTH_EASE,
  SOFT_SPRING,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';
import { isRtlLang } from '../utils/routing';

interface WorksPanelProps {
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  lang: Lang;
  dict: ContentDictionary;
  services: Service[];
  onNavigateToPricing?: () => void;
  onRequestConsultation?: (service: Service) => void;
}

export const WorksPanel: React.FC<WorksPanelProps> = ({
  activePanel,
  setActivePanel,
  lang,
  dict,
  services,
  onNavigateToPricing,
  onRequestConsultation,
}) => {
  const isRtl = isRtlLang(lang);
  const isOpen = activePanel === 'works';
  const [hoveredProject, setHoveredProject] = useState<Service>(services[0]);
  const [selectedProject, setSelectedProject] = useState<Service | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setSelectedProject(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const variants = {
    hidden: { x: getSidePanelHiddenX('works', isRtl), opacity: 0.85 },
    visible: { x: '0%', opacity: 1 }
  };

  const handleConsultClick = (service: Service) => {
    setSelectedProject(null);
    if (onRequestConsultation) {
      onRequestConsultation(service);
    } else {
      setActivePanel('contact');
    }
  };

  return (
    <motion.section
      initial="hidden"
      animate={isOpen ? 'visible' : 'hidden'}
      variants={variants}
      transition={PANEL_TRANSITION}
      aria-hidden={!isOpen}
      className={`absolute inset-0 w-full h-full flex flex-col lg:flex-row z-30 bg-[#f4f4f4] dark:bg-zinc-950 will-change-transform ${
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      } ${selectedProject ? 'overflow-hidden' : 'overflow-y-auto lg:overflow-hidden'}`}
    >
      {/* Desktop-only interactive visual showcase pane (lg+) */}
      <div
        className={`hidden lg:flex lg:w-1/2 shrink-0 lg:h-full items-center justify-center relative overflow-hidden transition-colors duration-700 cubic-transition lg:py-16 lg:px-12 xl:px-16 ${isRtl ? 'lg:pr-16 xl:pr-24' : 'lg:pl-16 xl:pl-24'}`}
        style={{ backgroundColor: hoveredProject.bgHex }}
      >
        <motion.div
          animate={{ scale: isOpen ? 1 : 0.94, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE, delay: isOpen ? 0.1 : 0 }}
          className="relative w-full aspect-[4/3] max-w-[min(34rem,calc(62vh*4/3))] rounded-xl overflow-hidden shadow-2xl group border border-white/10 bg-black/10 will-change-transform"
        >
          {services.map((service) => (
            <img
              key={service.id}
              src={service.image}
              alt={service.title[lang]}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 cubic-transition group-hover:scale-105 ${
                hoveredProject.id === service.id ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0'
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 z-20 pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6 text-white z-30 pointer-events-none overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h3
                key={`${hoveredProject.id}-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                className="text-xl md:text-2xl font-extrabold tracking-tight"
              >
                {hoveredProject.title[lang]}
              </motion.h3>
            </AnimatePresence>
          </div>
        </motion.div>

        <div
          className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-30 pointer-events-none transition-colors duration-700 cubic-transition"
          style={{ backgroundColor: hoveredProject.accentColor }}
        />
      </div>

      {/* Main Services Content: Visual Cards on Mobile/Tablet (< lg), Interactive List on Desktop (lg+) */}
      <div
        className={`w-full lg:w-1/2 h-auto lg:h-full bg-[#f4f4f4] dark:bg-zinc-950 flex flex-col px-5 sm:px-8 lg:px-16 xl:px-20 pt-24 pb-12 lg:py-12 ${selectedProject ? 'overflow-hidden' : 'lg:overflow-y-auto'
          } ${isRtl ? 'lg:pl-20 xl:pl-24' : 'lg:pr-20 xl:pr-24'}`}
      >
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate={isOpen ? 'visible' : 'hidden'}
          className="max-w-3xl lg:max-w-md w-full lg:my-auto mx-auto lg:mx-0"
        >
          <motion.div variants={staggerItemVariants} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-6 lg:mb-8">
            <div className="flex items-center gap-3 shrink-0">
              <span className="w-6 h-0.5 bg-black dark:bg-white" />
              <h2 className="text-xs tracking-widest font-bold text-gray-500 dark:text-gray-400">
                {dict.selectedProjects}
              </h2>
            </div>
            {onNavigateToPricing && (
              <motion.button
                whileHover={{ x: isRtl ? -3 : 3 }}
                whileTap={{ scale: 0.96 }}
                transition={SOFT_SPRING}
                onClick={onNavigateToPricing}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:opacity-75 transition-opacity inline-flex items-center gap-1 cursor-pointer focus:outline-none text-start"
              >
                <span>{dict.salonPlansShortCta}</span>
                {isRtl ? <ArrowLeft size={12} className="shrink-0" /> : <ArrowRight size={12} className="shrink-0" />}
              </motion.button>
            )}
          </motion.div>

          {/* Mobile & Tablet (< lg): Unified Visual Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
            {services.map((service, idx) => (
              <motion.button
                variants={staggerItemVariants}
                type="button"
                key={service.id}
                onClick={() => {
                  setHoveredProject(service);
                  setSelectedProject(service);
                }}
                whileTap={{ scale: 0.985 }}
                className="group text-start flex flex-col rounded-xl overflow-hidden bg-white dark:bg-zinc-900 border border-black/8 dark:border-white/10 transition-all duration-300 hover:border-black/25 dark:hover:border-white/25 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div
                  className="relative w-full aspect-[4/3] overflow-hidden"
                  style={{ backgroundColor: service.bgHex }}
                >
                  <img
                    src={service.image}
                    alt={service.title[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 cubic-transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 start-4 text-xs font-bold tracking-widest text-white/90 tabular-nums">
                    0{idx + 1}.
                  </span>
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div className="space-y-1">
                    <span className="block text-base sm:text-lg font-extrabold text-black dark:text-white leading-snug">
                      {service.title[lang]}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                      {service.category[lang]}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors pt-1">
                    <span>{dict.viewProject}</span>
                    {isRtl ? <ArrowLeft size={13} /> : <ArrowRight size={13} />}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Desktop (lg+): Editorial Numbered Service List with Live Hover Preview */}
          <div className="hidden lg:block space-y-8">
            {services.map((service, idx) => {
              const isHovered = hoveredProject.id === service.id;
              return (
                <motion.button
                  variants={staggerItemVariants}
                  type="button"
                  key={service.id}
                  onMouseEnter={() => setHoveredProject(service)}
                  onFocus={() => setHoveredProject(service)}
                  onClick={() => setSelectedProject(service)}
                  whileTap={{ scale: 0.99 }}
                  className="w-full text-start group cursor-pointer border-b border-gray-200 dark:border-zinc-800 pb-4 transition-colors duration-300 focus:outline-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-3xl xl:text-4xl font-extrabold tracking-tight transition-all duration-400 cubic-transition ${isHovered
                        ? `text-black dark:text-white ${isRtl ? '-translate-x-2' : 'translate-x-2'}`
                        : 'text-gray-400 dark:text-zinc-600 hover:text-black dark:hover:text-white'
                        }`}
                    >
                      {service.title[lang]}
                    </span>

                    <span
                      className={`shrink-0 text-xs font-bold tracking-wider flex items-center gap-1 transition-all duration-300 cubic-transition ${isHovered
                        ? 'text-black dark:text-white opacity-100'
                        : 'opacity-0 group-hover:opacity-100 text-gray-500 dark:text-gray-400'
                        }`}
                    >
                      {dict.viewProject}
                      {isRtl ? <ArrowLeft size={13} /> : <ArrowRight size={13} />}
                    </span>
                  </div>

                  <span className="block text-xs text-gray-500 dark:text-gray-400 font-medium mt-1.5 tabular-nums">
                    0{idx + 1}. {service.category[lang]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* MODAL with smooth Framer Motion AnimatePresence enter & exit + Consultation CTA */}
      <AnimatePresence>
        {isOpen && selectedProject && (
          <motion.div
            key="service-modal-backdrop"
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 cursor-pointer"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              key="service-modal-card"
              variants={modalCardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white dark:bg-zinc-900 text-black dark:text-white w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col cursor-auto will-change-transform"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-zinc-800 flex items-center justify-between gap-4 bg-gray-50 dark:bg-zinc-900/50">
                <div>
                  <span className="text-xs font-semibold text-gray-500 dark:text-zinc-400 block mb-0.5">
                    {selectedProject.modalSubtitle[lang]}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black leading-tight">{selectedProject.title[lang]}</h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setSelectedProject(null)}
                  className="p-2.5 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                  aria-label={dict.close}
                >
                  <X size={20} />
                </motion.button>
              </div>

              <div className="p-5 sm:p-8 overflow-y-auto space-y-6">
                <div className="flex justify-center w-full">
                  <div
                    className="w-full max-w-[min(40rem,calc(48vh*4/3))] aspect-[4/3] rounded-xl overflow-hidden"
                    style={{ backgroundColor: selectedProject.bgHex }}
                  >
                    <motion.img
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
                      src={selectedProject.image}
                      alt={selectedProject.title[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                  {selectedProject.description[lang]}
                </p>

                {/* Key Deliverables */}
                <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-1.5">
                  <h4 className="text-xs font-extrabold tracking-wide text-black dark:text-white">
                    {dict.deliverablesLabel}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-zinc-300 leading-relaxed font-medium">
                    {selectedProject.deliverables[lang]}
                  </p>
                </div>

                {/* Subtle fine pills for capability tags (Arabic tags in AR, spaced English tags in FA/EN) */}
                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className={`flex flex-wrap items-center gap-2 pt-3 border-t border-gray-100 dark:border-zinc-800 ${
                    lang === 'fa' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {(lang === 'ar' ? selectedProject.tagsAr : selectedProject.tags).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide text-gray-600 dark:text-zinc-300 bg-black/[0.035] dark:bg-white/[0.06] border border-black/[0.08] dark:border-white/[0.1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:px-6 border-t border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900/50 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2.5 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  {dict.close}
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={SOFT_SPRING}
                  type="button"
                  onClick={() => handleConsultClick(selectedProject)}
                  className="px-5 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs font-bold tracking-wide hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>{selectedProject.ctaLabel[lang]}</span>
                  {isRtl ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};