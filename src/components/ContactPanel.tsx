import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActivePanel, ContentDictionary, Lang, Service } from '../types';
import {
  Copy,
  Check,
  Phone,
  Mail,
  X,
  Clock,
  ArrowRight,
  ArrowLeft,
  Instagram,
  Linkedin,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import {
  modalBackdropVariants,
  PANEL_TRANSITION,
  SMOOTH_EASE,
  SOFT_SPRING,
  staggerContainerVariants,
  staggerItemVariants,
} from '../utils/motion';
import { buildConsultationMailto, buildWhatsAppUrl } from '../utils/preloader';
import {
  buildInquiryMailtoUrl,
  buildInquiryWhatsAppUrl,
  InquiryFormDraft,
  toggleServiceSelection,
  validateInquiryForm,
} from '../utils/contactForm';
import { isRtlLang } from '../utils/routing';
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
  const isOpen = activePanel === 'contact';
  const isRtl = isRtlLang(lang);
  const isArabicEdition = lang === 'ar';
  const formDict = dict.contactForm;

  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [overview, setOverview] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ name?: boolean; contact?: boolean }>({});
  const [submittedDraft, setSubmittedDraft] = useState<InquiryFormDraft | null>(null);

  // Auto-select the matching service chip whenever navigated from a Service detail modal
  useEffect(() => {
    if (inquiryService?.id) {
      setSelectedServices((prev) =>
        prev.includes(inquiryService.id) ? prev : [...prev, inquiryService.id]
      );
      setSubmittedDraft(null);
    }
  }, [inquiryService]);

  // Allow Escape key to close the contact drawer cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePanel('home');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, setActivePanel]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => {
      setCopiedItem(null);
    }, 2000);
  };

  const handleToggleChip = (chipId: string) => {
    setSelectedServices((prev) => toggleServiceSelection(prev, chipId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const draft: InquiryFormDraft = {
      name,
      contact,
      selectedServices,
      overview,
    };
    const validation = validateInquiryForm(draft);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }
    setFieldErrors({});
    setSubmittedDraft(draft);
  };

  const handleResetForm = () => {
    setName('');
    setContact('');
    setOverview('');
    setSelectedServices(inquiryService ? [inquiryService.id] : []);
    setFieldErrors({});
    setSubmittedDraft(null);
  };

  const resolveServiceLabels = (ids: string[]) =>
    ids
      .map((id) => formDict.serviceChips.find((chip) => chip.id === id)?.label)
      .filter((label): label is string => Boolean(label));

  const variants = {
    hidden: { y: '100%', opacity: 0.92 },
    visible: { y: '0%', opacity: 1 },
  };

  const mailtoHref = buildConsultationMailto(
    dict.emailValue,
    inquiryService ? inquiryService.title[lang] : null,
    lang
  );

  const directWhatsAppText = inquiryService
    ? isArabicEdition
      ? `مرحباً فريق فيبيا، أرغب في مناقشة مشروع حول ${inquiryService.title.ar}.`
      : lang === 'en'
        ? `Hello VIBIA team, I would like to discuss ${inquiryService.title.en}.`
        : `سلام تیم ویبیا، مایل به مشاوره درباره ${inquiryService.title.fa} هستم.`
    : dict.whatsappGreeting;

  const whatsappHref = buildWhatsAppUrl(dict.phoneValue, directWhatsAppText);

  const submittedLabels = submittedDraft ? resolveServiceLabels(submittedDraft.selectedServices) : [];
  const submittedWhatsAppHref = submittedDraft
    ? buildInquiryWhatsAppUrl(dict.phoneValue, submittedDraft, submittedLabels, lang)
    : whatsappHref;
  const submittedMailtoHref = submittedDraft
    ? buildInquiryMailtoUrl(dict.emailValue, submittedDraft, submittedLabels, lang)
    : mailtoHref;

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
            className="fixed inset-0 z-30 bg-black/35 dark:bg-black/60 backdrop-blur-[3px]"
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
        className={`fixed bottom-0 left-0 w-full min-h-[60vh] max-h-[calc(100dvh-5.25rem)] bg-white dark:bg-zinc-900 border-t border-black/10 dark:border-white/10 rounded-t-3xl z-40 overflow-y-auto shadow-2xl will-change-transform select-text ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Subtle drag-handle indicator */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-14 pt-3.5 pb-2 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md">
          <span className="w-10 h-1 rounded-full bg-black/10 dark:bg-white/15 mx-auto" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setActivePanel('home')}
            aria-label={dict.close}
            className="absolute end-5 sm:end-8 top-3 p-1.5 rounded-full text-gray-400 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate={isOpen ? 'visible' : 'hidden'}
          className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 md:px-14 pt-2 pb-6 sm:pb-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* COLUMN 1: Executive Conversation Starter & Direct Channels */}
            <motion.div variants={staggerItemVariants} className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-0.5 bg-blue-600 dark:bg-blue-400" />
                  <span className="text-xs font-extrabold tracking-widest text-blue-600 dark:text-blue-400">
                    {dict.contactEyebrow}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-black dark:text-white leading-tight [text-wrap:balance]">
                  {dict.contactHeadline}
                </h2>

                <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed font-medium">
                  {dict.contactSubtitle}
                </p>

                <div className="inline-flex items-center gap-2 pt-1 text-xs font-semibold text-gray-500 dark:text-zinc-400">
                  <Clock size={14} className="text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>{dict.contactSla}</span>
                </div>
              </div>

              {/* Direct Channels Stack */}
              <div className="space-y-4 pt-5 border-t border-black/8 dark:border-white/10">
                {/* Corporate Email */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-gray-500 dark:text-zinc-400">
                    <Mail size={13} className="text-black dark:text-white" />
                    <span>{dict.emailLabel}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(dict.emailValue, 'email')}
                      className="inline-flex items-center gap-2 text-base font-extrabold text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      title={dict.copyLabel}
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
                            className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold"
                          >
                            <Check size={12} /> {dict.copied}
                          </motion.span>
                        ) : (
                          <Copy size={13} className="text-gray-400 dark:text-zinc-500" />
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
                </div>

                {/* WhatsApp & Direct Call */}
                <div className="space-y-2 pt-3 border-t border-black/6 dark:border-white/8">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest text-gray-500 dark:text-zinc-400">
                    {isArabicEdition ? (
                      <WhatsAppIcon size={14} className="text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Phone size={13} className="text-black dark:text-white" />
                    )}
                    <span>{dict.phoneLabel}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(dict.phoneValue, 'phone')}
                      className="inline-flex items-center gap-2 text-base font-extrabold text-black dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                      title={dict.copyLabel}
                    >
                      <span dir="ltr" className="tabular-nums">
                        {dict.phoneDisplay}
                      </span>
                      <AnimatePresence mode="wait" initial={false}>
                        {copiedItem === 'phone' ? (
                          <motion.span
                            key="copied-phone"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={SOFT_SPRING}
                            className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold"
                          >
                            <Check size={12} /> {dict.copied}
                          </motion.span>
                        ) : (
                          <Copy size={13} className="text-gray-400 dark:text-zinc-500" />
                        )}
                      </AnimatePresence>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20 dark:border-emerald-400/25 text-xs font-bold hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-black transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon size={13} />
                      <span>{dict.whatsappNow}</span>
                    </a>

                    {!isArabicEdition && (
                      <a
                        href={`tel:${dict.phoneValue}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.07] text-black dark:text-white border border-black/10 dark:border-white/15 text-xs font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors whitespace-nowrap"
                      >
                        <Phone size={12} />
                        <span>{dict.callNow}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Social Channels (LinkedIn & Instagram) */}
                <div className="flex items-center gap-3 pt-3 border-t border-black/6 dark:border-white/8">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/12 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors"
                  >
                    <Linkedin size={13} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/10 dark:border-white/12 text-xs font-semibold text-gray-700 dark:text-zinc-300 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors"
                  >
                    <Instagram size={13} />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* COLUMN 2: Smart Project Inquiry Form */}
            <motion.div
              variants={staggerItemVariants}
              className="lg:col-span-7 rounded-2xl bg-[#f4f4f4]/80 dark:bg-zinc-950/70 border border-black/8 dark:border-white/10 p-5 sm:p-6"
            >
              <AnimatePresence mode="wait" initial={false}>
                {submittedDraft ? (
                  <motion.div
                    key="inquiry-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                    className="py-6 sm:py-8 space-y-5 text-start"
                  >
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-emerald-600/12 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={24} />
                    </div>

                    <div className="space-y-2">
                      <p className="text-base sm:text-lg font-extrabold text-black dark:text-white leading-snug">
                        {formDict.successMessage}
                      </p>
                      {submittedLabels.length > 0 && (
                        <p className="text-xs font-medium text-gray-500 dark:text-zinc-400">
                          {submittedLabels.join(' · ')}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <a
                        href={submittedWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors"
                      >
                        <WhatsAppIcon size={14} />
                        <span>{formDict.sendViaWhatsApp}</span>
                      </a>
                      <a
                        href={submittedMailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 dark:border-white/20 text-black dark:text-white text-xs font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                      >
                        <Mail size={14} />
                        <span>{formDict.sendViaEmail}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-gray-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <RotateCcw size={13} />
                        <span>{formDict.newInquiry}</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-4"
                  >
                    {/* Context indicator when navigated from a specific service modal */}
                    {inquiryService && onClearInquiry && (
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/8 dark:border-white/10 text-xs">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span className="font-semibold text-gray-500 dark:text-zinc-400">
                            {dict.inquiryTopicLabel}:
                          </span>
                          <span className="font-extrabold text-blue-600 dark:text-blue-400">
                            {inquiryService.title[lang]}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={onClearInquiry}
                          aria-label={dict.close}
                          className="p-1 rounded-full text-gray-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      </div>
                    )}

                    {/* Row 1: Name/Company + Contact */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-gray-700 dark:text-zinc-300"
                        >
                          {formDict.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          aria-invalid={Boolean(fieldErrors.name)}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: false }));
                          }}
                          placeholder={formDict.namePlaceholder}
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border text-sm text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600/40 transition-colors ${
                            fieldErrors.name
                              ? 'border-red-500 dark:border-red-400'
                              : 'border-black/10 dark:border-white/12 focus:border-blue-600 dark:focus:border-blue-400'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p role="alert" className="text-[11px] font-semibold text-red-600 dark:text-red-400">
                            {formDict.errorNameRequired}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-channel"
                          className="block text-xs font-bold text-gray-700 dark:text-zinc-300"
                        >
                          {formDict.contactLabel}
                        </label>
                        <input
                          id="contact-channel"
                          type="text"
                          value={contact}
                          aria-invalid={Boolean(fieldErrors.contact)}
                          onChange={(e) => {
                            setContact(e.target.value);
                            if (fieldErrors.contact) setFieldErrors((p) => ({ ...p, contact: false }));
                          }}
                          placeholder={formDict.contactPlaceholder}
                          className={`w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border text-sm text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600/40 transition-colors ${
                            fieldErrors.contact
                              ? 'border-red-500 dark:border-red-400'
                              : 'border-black/10 dark:border-white/12 focus:border-blue-600 dark:focus:border-blue-400'
                          }`}
                        />
                        {fieldErrors.contact && (
                          <p role="alert" className="text-[11px] font-semibold text-red-600 dark:text-red-400">
                            {formDict.errorContactInvalid}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Selectable Multi-Service Chips */}
                    <div className="space-y-2">
                      <span className="block text-xs font-bold text-gray-700 dark:text-zinc-300">
                        {formDict.servicesLabel}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {formDict.serviceChips.map((chip) => {
                          const isSelected = selectedServices.includes(chip.id);
                          return (
                            <button
                              key={chip.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => handleToggleChip(chip.id)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-xs'
                                  : 'bg-white dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 border-black/10 dark:border-white/12 hover:border-black/40 dark:hover:border-white/40'
                              }`}
                            >
                              {chip.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 3: Short Project Overview */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-overview"
                        className="block text-xs font-bold text-gray-700 dark:text-zinc-300"
                      >
                        {formDict.overviewLabel}
                      </label>
                      <textarea
                        id="contact-overview"
                        rows={3}
                        value={overview}
                        onChange={(e) => setOverview(e.target.value)}
                        placeholder={formDict.overviewPlaceholder}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/12 text-sm text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-600/40 focus:border-blue-600 dark:focus:border-blue-400 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit CTA */}
                    <div className="pt-1 flex justify-end">
                      <motion.button
                        whileHover={{ scale: 1.015 }}
                        whileTap={{ scale: 0.98 }}
                        transition={SOFT_SPRING}
                        type="submit"
                        className="w-full sm:w-auto px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black text-xs sm:text-sm font-bold tracking-wide hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
                      >
                        <span>{formDict.submitCta}</span>
                        {isRtl ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom Unified Agency Copyright Bar */}
          <div className="mt-6 pt-4 border-t border-black/8 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-gray-500 dark:text-zinc-400">
            <p>{dict.creditsValue}</p>
            <span dir="ltr" className="text-[11px] font-bold tracking-widest uppercase text-black/40 dark:text-white/40">
              VIBIA AGENCY
            </span>
          </div>
        </motion.div>
      </motion.section>
    </>
  );
};
