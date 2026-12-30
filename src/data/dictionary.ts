import { ContentDictionary, Lang, Service } from '../types';

export const content: Record<Lang, ContentDictionary> = {
  en: {
    homeTitle: "Crafting Iconic Brands, Custom Software & Digital Growth",
    homeSubtitle: "At Vibia, we unite visual identity and product design with custom web engineering, public relations management, and digital marketing to build category-leading brands.",
    navWorks: "SERVICES",
    navAbout: "ABOUT AGENCY",
    navContact: "CONTACT",
    navHome: "HOME",
    backLabel: "BACK",
    panelNavAriaLabel: "Panel Navigation",
    salonPlansCta: "Salon Solutions & Pricing",
    salonPlansShortCta: "Salon Plans",
    selectedProjects: "OUR SERVICES",
    viewProject: "VIEW",
    requestConsultation: "Request Consultation",
    inquiryTopicLabel: "Selected service",
    callNow: "Call",
    sendEmail: "Email",
    close: "CLOSE",
    aboutTitle: "ABOUT OUR AGENCY",
    aboutBigTitle: "Uniting distinctive design, custom engineering, and strategic communications to scale modern brands",
    aboutBioPara1: "Vibia is a multidisciplinary studio specializing in visual identity, product design, custom web and software development, public relations management, and digital marketing. We partner with ambitious businesses to turn brand vision into cohesive digital products and measurable market impact.",
    aboutBioPara2: "Bringing together senior product designers, full-stack engineers, PR strategists, and growth marketers under one roof, we guide every engagement from initial concept and engineering to media positioning and sustained audience growth.",
    processHeader: "HOW WE WORK",
    processSteps: [
      {
        number: "01",
        title: "Discovery & Strategy",
        summary: "Auditing market position, audience behavior, and business objectives."
      },
      {
        number: "02",
        title: "Design & Architecture",
        summary: "Crafting visual identity, product UX, and scalable technical blueprints."
      },
      {
        number: "03",
        title: "Build & Production",
        summary: "Engineering custom web platforms and complete brand deliverables."
      },
      {
        number: "04",
        title: "PR & Growth",
        summary: "Driving media authority, digital campaigns, and measurable conversion."
      }
    ],
    projectsHeader: "SELECTED WORK",
    prj1: "Armin Amani's Portfolio",
    prj2: "A Video Game's Landing Page",
    prj3: "Nexus Crypto Tracker",
    projects: [
      {
        id: "armin-amani",
        title: "Armin Amani's Portfolio",
        role: "Visual Identity & Interactive Web",
        url: "https://armin-amani.vercel.app/"
      },
      {
        id: "game-landing",
        title: "A Video Game's Landing Page",
        role: "Product UI & Launch Experience",
        url: "https://lol-app-ochre.vercel.app/"
      },
      {
        id: "nexus-crypto",
        title: "Nexus Crypto Tracker",
        role: "Custom Web App & Data Interface",
        url: "https://nexus-crypto-three.vercel.app/"
      }
    ],
    getInTouch: "Get in touch",
    phoneLabel: "PHONE",
    emailLabel: "EMAIL",
    creditsLabel: "CREDITS",
    phoneValue: "+989964222821",
    emailValue: "vibia.studio@gmail.com",
    creditsValue: "© 2026 VIBIA STUDIO. ALL RIGHTS RESERVED.",
    copied: "COPIED",
  },
  fa: {
    homeTitle: 'خلق هویت ماندگار، مهندسی نرم‌افزار و رشد هوشمند برند',
    homeSubtitle: 'در ویبیا، هویت بصری و طراحی محصول را با توسعه وب و نرم‌افزار اختصاصی، مدیریت روابط عمومی و دیجیتال مارکتینگ یکپارچه می‌کنیم تا برند شما در بازار متمایز و پیشرو باشد.',
    navWorks: "خدمات ما",
    navAbout: "درباره آژانس",
    navContact: "تماس با ما",
    navHome: "خانه",
    backLabel: "بازگشت",
    panelNavAriaLabel: "ناوبری بخش‌ها",
    salonPlansCta: "پلن‌های راهکار سالن زیبایی",
    salonPlansShortCta: "پلن‌های سالن زیبایی",
    selectedProjects: "خدمات ما",
    viewProject: "مشاهده",
    requestConsultation: "درخواست مشاوره برای این خدمت",
    inquiryTopicLabel: "موضوع مشاوره",
    callNow: "تماس مستقیم",
    sendEmail: "ارسال ایمیل",
    close: "بستن",
    aboutTitle: "درباره آژانس ما",
    aboutBigTitle: "پیوند میان طراحی ماندگار، مهندسی نرم‌افزار و ارتباطات اثرگذار برای رشد برندها.",
    aboutBioPara1: "ویبیا یک آژانس چندتخصصی در حوزه هویت بصری و طراحی محصول، توسعه وب و نرم‌افزار اختصاصی، مدیریت روابط عمومی و دیجیتال مارکتینگ است. ما به کسب‌وکارها کمک می‌کنیم از شکل‌گیری هویت برند و ساخت محصولات دیجیتال تا دیده‌شدن در رسانه‌ها و جذب مشتریان واقعی، مسیری منسجم و قابل اندازه‌گیری را طی کنند.",
    aboutBioPara2: "با تکیه بر تیمی هماهنگ از طراحان محصول، توسعه‌دهندگان ارشد، استراتژیست‌های ارتباطات و متخصصان بازاریابی دیجیتال، هر پروژه را از مرحله ایده‌پردازی تا اجرا و رشد پایدار در بازار با بالاترین استاندارد کیفی همراهی می‌کنیم.",
    processHeader: "فرآیند همکاری ما",
    processSteps: [
      {
        number: "۰۱",
        title: "شناخت و استراتژی",
        summary: "تحلیل دقیق بازار، مخاطب هدف و تدوین نقشه راه برند"
      },
      {
        number: "۰۲",
        title: "طراحی و معماری",
        summary: "خلق هویت بصری، تجربه کاربری و معماری فنی محصول"
      },
      {
        number: "۰۳",
        title: "توسعه و پیاده‌سازی",
        summary: "مهندسی وب‌سایت و نرم‌افزار اختصاصی با استاندارد کیفی بالا"
      },
      {
        number: "۰۴",
        title: "انتشار و رشد",
        summary: "مدیریت روابط عمومی، اجرای کمپین‌های دیجیتال و بهینه‌سازی مستمر"
      }
    ],
    projectsHeader: 'نمونه پروژه‌های منتخب',
    prj1: "پورتفولیو آرمین امانی",
    prj2: "لندینگ پیج یک بازی ویدیویی",
    prj3: "دنبال کننده بازار کریپتو نکسوس",
    projects: [
      {
        id: "armin-amani",
        title: "پورتفولیو آرمین امانی",
        role: "هویت بصری و وب‌سایت تعاملی",
        url: "https://armin-amani.vercel.app/"
      },
      {
        id: "game-landing",
        title: "لندینگ پیج یک بازی ویدیویی",
        role: "طراحی رابط کاربری و صفحه معرفی",
        url: "https://lol-app-ochre.vercel.app/"
      },
      {
        id: "nexus-crypto",
        title: "دنبال‌کننده بازار کریپتو نکسوس",
        role: "وب‌اپلیکیشن اختصاصی و نمایش زنده داده",
        url: "https://nexus-crypto-three.vercel.app/"
      }
    ],
    getInTouch: "در تماس باشید",
    phoneLabel: "تلفن",
    emailLabel: "ایمیل",
    creditsLabel: "شناسنامه",
    phoneValue: "+989964222821",
    emailValue: "vibia.studio@gmail.com",
    creditsValue: "© ۲۰۲۶ استودیو ویبیا. تمامی حقوق محفوظ است.",
    copied: "کپی شد",
  },
  ar: {
    homeTitle: "نصنع هويات راسخة، برمجيات مخصصة ونمواً رقمياً مدروساً",
    homeSubtitle: "في فيبيا، نوحّد الهوية البصرية وتصميم المنتجات مع تطوير الويب والبرمجيات المخصصة، وإدارة العلاقات العامة والتسويق الرقمي؛ لنمنح علامتك التجارية حضوراً متفرداً ومكانة رائدة في السوق.",
    navWorks: "خدماتنا",
    navAbout: "عن الوكالة",
    navContact: "تواصل معنا",
    navHome: "الرئيسية",
    backLabel: "رجوع",
    panelNavAriaLabel: "التنقل بين الأقسام",
    salonPlansCta: "باقات منظومة صالونات التجميل",
    salonPlansShortCta: "باقات صالونات التجميل",
    selectedProjects: "خدماتنا",
    viewProject: "استعراض",
    requestConsultation: "طلب استشارة لهذه الخدمة",
    inquiryTopicLabel: "موضوع الاستشارة",
    callNow: "تواصل عبر واتساب",
    sendEmail: "إرسال بريد إلكتروني",
    close: "إغلاق",
    aboutTitle: "عن وكالتنا",
    aboutBigTitle: "نجمع بين التصميم المتقن، والهندسة البرمجية، والتواصل الاستراتيجي لنموّ العلامات التجارية.",
    aboutBioPara1: "فيبيا وكالة متعددة التخصصات تجمع بين الهوية البصرية وتصميم المنتجات، وتطوير الويب والبرمجيات المخصصة، وإدارة العلاقات العامة والتسويق الرقمي. نرافق الشركات والعلامات الطموحة من مرحلة صياغة الهوية وبناء المنتجات الرقمية حتى ترسيخ الحضور الإعلامي واستقطاب العملاء بنتائج ملموسة وقابلة للقياس.",
    aboutBioPara2: "بفضل فريق متكامل من مصممي المنتجات، ومهندسي البرمجيات ذوي الخبرة، ومستشاري العلاقات العامة وخبراء التسويق الرقمي، نتولى كل مشروع من الفكرة الأولى حتى الإطلاق والتوسع المستدام بأعلى معايير الدقة والجودة.",
    processHeader: "آلية عملنا",
    processSteps: [
      {
        number: "01",
        title: "الاستكشاف والاستراتيجية",
        summary: "دراسة معمّقة للسوق والجمهور المستهدف ورسم خارطة طريق العلامة."
      },
      {
        number: "02",
        title: "التصميم والهندسة المعمارية",
        summary: "ابتكار الهوية البصرية وتجربة المستخدم وبناء البنية التقنية للمنتج."
      },
      {
        number: "03",
        title: "التطوير والتنفيذ",
        summary: "هندسة المواقع والبرمجيات المخصصة ومخرجات العلامة بأعلى معايير الإتقان."
      },
      {
        number: "04",
        title: "الإطلاق والنمو",
        summary: "إدارة العلاقات العامة وتنفيذ الحملات الرقمية وتحسين الأداء باستمرار."
      }
    ],
    projectsHeader: "أعمال مختارة",
    prj1: "معرض أعمال آرمين أماني",
    prj2: "صفحة إطلاق للعبة فيديو",
    prj3: "منصة نيكسوس لمتابعة العملات الرقمية",
    projects: [
      {
        id: "armin-amani",
        title: "معرض أعمال آرمين أماني",
        role: "هوية بصرية وموقع تفاعلي",
        url: "https://armin-amani.vercel.app/"
      },
      {
        id: "game-landing",
        title: "صفحة إطلاق للعبة فيديو",
        role: "تصميم واجهة المستخدم وتجربة الإطلاق",
        url: "https://lol-app-ochre.vercel.app/"
      },
      {
        id: "nexus-crypto",
        title: "منصة نيكسوس لمتابعة العملات الرقمية",
        role: "تطبيق ويب مخصص وعرض فوري للبيانات",
        url: "https://nexus-crypto-three.vercel.app/"
      }
    ],
    getInTouch: "تواصل معنا",
    phoneLabel: "واتساب",
    emailLabel: "البريد الإلكتروني",
    creditsLabel: "حقوق النشر",
    phoneValue: "+989197970536",
    emailValue: "vibia.studio@gmail.com",
    creditsValue: "© 2026 استوديو فيبيا. جميع الحقوق محفوظة.",
    copied: "تم النسخ",
  }
};

export const services: Service[] = [
  {
    id: 'brand-product',
    title: {
      en: 'Visual Identity & Product Design',
      fa: 'هویت بصری و طراحی محصول',
      ar: 'الهوية البصرية وتصميم المنتجات'
    },
    category: {
      en: 'Branding, Design Systems & Digital Product UI/UX',
      fa: 'برندینگ، سیستم طراحی و تجربه کاربری (UI/UX)',
      ar: 'العلامة التجارية، أنظمة التصميم وتجربة المستخدم (UI/UX)'
    },
    description: {
      en: 'We craft distinctive visual identities and cohesive product experiences built to stand out. From brand architecture, logotypes, and comprehensive visual guidelines to intuitive UI/UX design systems for digital products, we ensure every customer touchpoint feels intentional, memorable, and effortless.',
      fa: 'ما هویت بصری متمایز و زبان طراحی یکپارچه‌ای برای برند شما خلق می‌کنیم؛ از طراحی لوگو، کتابچه هویت برند و سیستم‌های گرافیکی تا طراحی رابط و تجربه کاربری (UI/UX) محصولات دیجیتال. هدف ما خلق تجربه‌ای ماندگار، قابل اعتماد و کاربردی در تمامی نقاط تماس مخاطب با برند شماست.',
      ar: 'نصمم هويات بصرية متفردة وتجارب منتجات رقمية متماسكة تمنح علامتك التجارية حضوراً لا يُنسى. بدءاً من هندسة العلامة التجارية وتصميم الشعار والأدلة البصرية الشاملة، وصولاً إلى أنظمة التصميم وواجهات وتجربة المستخدم (UI/UX)، نحرص على أن تكون كل نقطة تفاعل مع عملائك سلسة ومدروسة وذات أثر راسخ.'
    },
    image: '/images/service-brand-product.jpg',
    bgHex: '#13172e',
    accentColor: '#4f46e5',
    tags: ['VisualIdentity', 'ProductDesign', 'Branding', 'UI_UX', 'DesignSystem', 'ArtDirection']
  },
  {
    id: 'web-software',
    title: {
      en: 'Web & Custom Software Development',
      fa: 'توسعه وب و نرم‌افزار اختصاصی',
      ar: 'تطوير الويب والبرمجيات المخصصة'
    },
    category: {
      en: 'High-Performance Websites, Web Apps & Tailored Platforms',
      fa: 'وب‌سایت‌های مدرن، وب‌اپلیکیشن و سامانه‌های سفارشی',
      ar: 'مواقع عصرية، تطبيقات ويب ومنظومات برمجية حسب الطلب'
    },
    description: {
      en: 'We engineer fast, secure, and scalable websites, web applications, and bespoke software platforms tailored to your exact business workflows. Whether launching a flagship brand website or building custom operational software from the ground up, we deliver clean architecture built for long-term growth.',
      fa: 'وب‌سایت‌ها، وب‌اپلیکیشن‌ها و نرم‌افزارهای اختصاصی شما را با معماری مقیاس‌پذیر، سرعت بالا و امنیت استاندارد مهندسی می‌کنیم. چه به دنبال یک وب‌سایت معرفی برند حرفه‌ای باشید و چه یک سامانه اختصاصی برای مدیریت فرآیندهای کسب‌وکار، راهکاری پایدار و منطبق بر نیاز واقعی شما پیاده‌سازی می‌کنیم.',
      ar: 'نهندس مواقع إلكترونية وتطبيقات ويب وبرمجيات مخصصة فائقة السرعة والأمان، مصممة خصيصاً لتتوافق مع سير عملك وأهداف نموّك. سواء كنت تطلق موقعاً تعريفياً رائداً لعلامتك أو تبني منظومة تشغيلية متكاملة من الصفر، نقدم بنية برمجية نظيفة وقابلة للتوسع على المدى الطويل.'
    },
    image: '/images/service-web-software.jpg',
    bgHex: '#0b1120',
    accentColor: '#38bdf8',
    tags: ['WebDevelopment', 'CustomSoftware', 'WebApps', 'FullStack', 'ScalableArchitecture', 'CleanCode']
  },
  {
    id: 'public-relations',
    title: {
      en: 'Public Relations Management',
      fa: 'مدیریت روابط عمومی',
      ar: 'إدارة العلاقات العامة'
    },
    category: {
      en: 'Media Relations, Brand Reputation & Strategic Communications',
      fa: 'ارتباطات رسانه‌ای، مدیریت اعتبار و استراتژی برند',
      ar: 'التواصل الإعلامي، إدارة السمعة وبناء الحضور المؤسسي'
    },
    description: {
      en: 'We shape and safeguard your public reputation through deliberate, high-trust communication. From strategic messaging, press coverage, and executive positioning to stakeholder engagement and crisis preparedness, we help your brand earn lasting credibility and authoritative media presence.',
      fa: 'تصویر عمومی و اعتبار برند شما را به‌صورت هدفمند مدیریت و تقویت می‌کنیم. از تدوین استراتژی ارتباطات و تنظیم بیانیه‌های خبری تا تعامل مؤثر با رسانه‌ها، مدیریت بحران و ایجاد جایگاه معتبر در ذهن مخاطبان و ذی‌نفعان، صدای برند شما را حرفه‌ای و اثرگذار به گوش بازار می‌رسانیم.',
      ar: 'نبني سمعة علامتك التجارية ونحميها عبر تواصل استراتيجي موثوق وهادف. من صياغة الرسائل المؤسسية والبيانات الصحفية وبناء العلاقات مع وسائل الإعلام، إلى إدارة الأزمات وتعزيز التموضع القيادي، نرسّخ مصداقية علامتك ونوصل صوتها باحترافية وتأثير حقيقي.'
    },
    image: '/images/service-public-relations.jpg',
    bgHex: '#23141c',
    accentColor: '#d97757',
    tags: ['PublicRelations', 'MediaStrategy', 'BrandReputation', 'CorporateComms', 'PressRelations', 'CrisisManagement']
  },
  {
    id: 'digital-marketing',
    title: {
      en: 'Digital Marketing',
      fa: 'دیجیتال مارکتینگ',
      ar: 'التسويق الرقمي'
    },
    category: {
      en: 'Performance Campaigns, SEO, Content & Growth Marketing',
      fa: 'کمپین‌های تبلیغاتی، سئو، محتوا و بازاریابی عملکردی',
      ar: 'الحملات الإعلانية، تحسين محركات البحث (SEO)، المحتوى وتسويق الأداء'
    },
    description: {
      en: 'We design and execute data-driven digital marketing strategies that turn attention into measurable revenue. Spanning search engine optimization (SEO), targeted paid media, content marketing, and conversion rate optimization, we build repeatable acquisition engines that accelerate sustainable growth.',
      fa: 'با تکیه بر تحلیل داده و شناخت دقیق رفتار مخاطب، کمپین‌های یکپارچه دیجیتال مارکتینگ را برای جذب مشتری و افزایش فروش طراحی و اجرا می‌کنیم. از بهینه‌سازی موتورهای جستجو (SEO) و بازاریابی محتوایی تا مدیریت تبلیغات هدفمند و بهینه‌سازی نرخ تبدیل، رشد برند شما را شفاف و قابل سنجش می‌سازیم.',
      ar: 'نصمم وننفّذ استراتيجيات تسويق رقمي قائمة على البيانات تحوّل الانتباه إلى عوائد ملموسة ومستدامة. بدءاً من تحسين محركات البحث (SEO) وتسويق المحتوى، وصولاً إلى الحملات الإعلانية الموجهة وتحسين معدلات التحويل، نؤسس منظومة نمو واضحة وفعالة لاستقطاب العملاء ومضاعفة المبيعات.'
    },
    image: '/images/service-digital-marketing.jpg',
    bgHex: '#06231f',
    accentColor: '#10b981',
    tags: ['DigitalMarketing', 'PerformanceMarketing', 'SEO', 'ContentStrategy', 'GrowthMarketing', 'ConversionOptimization']
  }
];
