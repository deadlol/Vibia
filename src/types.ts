export type ActivePanel = 'home' | 'works' | 'about' | 'contact';
export type Lang = 'en' | 'fa' | 'ar';
export type LocalizedText = Record<Lang, string>;

export interface Service {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  modalSubtitle: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText;
  ctaLabel: LocalizedText;

  image: string;
  bgHex: string;
  accentColor: string;
  tags: string[];
  tagsAr: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  role: string;
  url: string;
}

export interface ContactChip {
  id: string;
  label: string;
}

export interface ContactFormDictionary {
  nameLabel: string;
  namePlaceholder: string;
  contactLabel: string;
  contactPlaceholder: string;
  servicesLabel: string;
  serviceChips: ContactChip[];
  overviewLabel: string;
  overviewPlaceholder: string;
  submitCta: string;
  successMessage: string;
  sendViaWhatsApp: string;
  sendViaEmail: string;
  newInquiry: string;
  errorNameRequired: string;
  errorContactInvalid: string;
}

export interface ContentDictionary {
  homeTitle: string;
  homeSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  navWorks: string;
  navAbout: string;
  navContact: string;
  navHome: string;
  backLabel: string;
  panelNavAriaLabel: string;
  salonPlansCta: string;
  salonPlansShortCta: string;
  selectedProjects: string;
  viewProject: string;
  deliverablesLabel: string;
  requestConsultation: string;
  inquiryTopicLabel: string;
  callNow: string;
  whatsappNow: string;
  sendEmail: string;
  copyLabel: string;
  close: string;
  aboutTitle: string;
  aboutBigTitle: string;
  aboutBioPara1: string;
  aboutBioPara2: string;
  processHeader: string;
  processSteps: ProcessStep[];
  prj1: string;
  prj2: string;
  prj3: string;
  projectsHeader: string;
  projects: PortfolioProject[];
  getInTouch: string;
  contactEyebrow: string;
  contactHeadline: string;
  contactSubtitle: string;
  contactSlaLabel: string;
  contactSla: string;
  whatsappGreeting: string;
  contactForm: ContactFormDictionary;
  phoneLabel: string;
  emailLabel: string;
  creditsLabel: string;
  phoneValue: string;
  phoneDisplay: string;
  emailValue: string;
  creditsValue: string;
  copied: string;
}
