export type ActivePanel = 'home' | 'works' | 'about' | 'contact';
export type Lang = 'en' | 'fa' | 'ar';
export type LocalizedText = Record<Lang, string>;

export interface Service {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;

  image: string;
  bgHex: string;
  accentColor: string;
  tags: string[];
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

export interface ContentDictionary {
  homeTitle: string;
  homeSubtitle: string;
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
  requestConsultation: string;
  inquiryTopicLabel: string;
  callNow: string;
  sendEmail: string;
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
  phoneLabel: string;
  emailLabel: string;
  creditsLabel: string;
  phoneValue: string;
  emailValue: string;
  creditsValue: string;
  copied: string;
}
