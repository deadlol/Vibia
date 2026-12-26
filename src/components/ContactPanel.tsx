import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActivePanel, ContentDictionary, Lang, Service } from '../types';
import { Copy, Check, Phone, Mail, X } from 'lucide-react';
import {
  modalBackdropVariants,
  PANEL_TRANSITION,
  SOFT_SPRING,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';
import { buildConsultationMailto, buildWhatsAppUrl } from '../utils/preloader';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactPanelProps {
  activePanel: ActivePanel;
  setActivePanel: (panel: ActivePanel) => void;
  lang: Lang;
  dict: ContentDictionary;
  inquiryService?: Service | null;
  onClearInquiry?: () => void;
}

export const ContactPanel: React.FC<ContactPanelProps> = ({
  activePanel,
  setActivePanel,
  lang,
  dict,
  inquiryService,
  onClearInquiry,
}) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const isOpen = activePanel === 'contact';

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => {
      setCopiedItem(null);
    }, 2000);
  };

  const variants = {
    hidden: { y: '100%', opacity: 0.9 },
    visible: { y: '0%', opacity: 1 }
  };

  const isArabicEdition = lang === 'ar';
  const mailtoHref = buildConsultationMailto(
    dict.emailValue,
    inquiryService ? inquiryService.title[lang] : null,
    lang
  );
  const whatsappHref = buildWhatsAppUrl(
    dict.phoneValue,
    inquiryService
      ? `مرحباً، أرغب في الاستشارة حول خدمة ${inquiryService.title.ar}.`
      : 'مرحباً، أرغب في التواصل مع وكالة فيبيا.'
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="contact-backdrop"
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-30 bg-black/20 dark:bg-black/40 backdrop-blur-[2px]"
            onClick={() => setActivePanel('home')}
          />
        )}
      </AnimatePresence>

      <motion.section
        id="contact"
        initial="hidden"
        animate={isOpen ? 'visible' : 'hidden'}
        variants={variants}
        transition={PANEL_TRANSITION}
        aria-hidden={!isOpen}
        className={`fixed bottom-0 left-0 w-full min-h-[14rem] bg-white dark:bg-zinc-900 border-t border-gray-200 dark:border-zinc-800 z-40 flex items-center px-6 md:px-16 overflow-hidden shadow-2xl will-change-transform ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate={isOpen ? 'visible' : 'hidden'}
          className="relative z-10 w-full max-w-6xl mx-auto py-7 space-y-5"
        >
          {/* Contextual inquiry topic when navigated from a service modal */}
          <AnimatePresence>
            {inquiryService && (
              <motion.div
                key="inquiry-context"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center justify-between gap-3 pb-4 border-b border-gray-200 dark:border-zinc-800"
              >
                <div className="flex flex-wrap items-baseline gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-gray-500 dark:text-zinc-400">
                    {dict.inquiryTopicLabel}:
                  </span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">
                    {inquiryService.title[lang]}
                  </span>
                </div>
                {onClearInquiry && (
                  <button
                    type="button"
                    onClick={onClearInquiry}
                    aria-label={dict.close}
                    className="p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-12 items-start md:items-center">
            <motion.div variants={staggerItemVariants} className="group space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-gray-500 dark:text-zinc-400">
                {isArabicEdition ? (
                  <WhatsAppIcon size={15} className="text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Phone size={14} className="text-black dark:text-white" />
                )}
                <span>{dict.phoneLabel}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(dict.phoneValue, 'phone')}
                  className="flex items-center gap-2 text-base md:text-lg font-bold text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  title={isArabicEdition ? 'انقر لنسخ رقم واتساب' : 'Click to copy phone number'}
                >
                  <span dir="ltr" className="tabular-nums">{dict.phoneValue}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedItem === 'phone' ? (
                      <motion.span
                        key="copied-phone"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={SOFT_SPRING}
                        className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-bold"
                      >
                        <Check size={13} /> {dict.copied}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-phone"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Copy size={14} className="text-gray-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                {isArabicEdition ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline whitespace-nowrap"
                  >
                    <WhatsAppIcon size={13} />
                    <span>{dict.callNow}</span>
                  </a>
                ) : (
                  <a
                    href={`tel:${dict.phoneValue}`}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                  >
                    {dict.callNow}
                  </a>
                )}
              </div>
            </motion.div>

            <motion.div variants={staggerItemVariants} className="group space-y-2">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-gray-500 dark:text-zinc-400">
                <Mail size={14} className="text-black dark:text-white" />
                <span>{dict.emailLabel}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleCopy(dict.emailValue, 'email')}
                  className="flex items-center gap-2 text-base md:text-lg font-bold text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  title="Click to copy email"
                >
                  <span dir="ltr">{dict.emailValue}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {copiedItem === 'email' ? (
                      <motion.span
                        key="copied-email"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={SOFT_SPRING}
                        className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-bold"
                      >
                        <Check size={13} /> {dict.copied}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy-email"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Copy size={14} className="text-gray-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
                <a
                  href={mailtoHref}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  {dict.sendEmail}
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={staggerItemVariants}
              className="space-y-1.5 border-t md:border-t-0 md:border-s border-gray-200 dark:border-zinc-800 pt-4 md:pt-0 md:ps-8"
            >
              <div className="text-xs font-extrabold tracking-widest text-gray-500 dark:text-zinc-400">
                {dict.creditsLabel}
              </div>
              <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 leading-relaxed">
                {dict.creditsValue}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>
    </>
  );
};
