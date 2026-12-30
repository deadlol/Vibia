import { ContentDictionary, Lang, Service } from '../types';

export const content: Record<Lang, ContentDictionary> = {
  en: {
    homeTitle: "Brand Architecture, Software Engineering & Commercial Growth, Under One Roof.",
    homeSubtitle: "Ambitious businesses shouldn't lose momentum managing fragmented vendors. VIBIA unifies product design, custom software engineering, strategic PR, and performance marketing into one cohesive execution partner, maximizing speed, brand consistency, and ROI.",
    heroPrimaryCta: "Book a Consultation",
    heroSecondaryCta: "Explore Services",
    navWorks: "SERVICES",
    navAbout: "ABOUT VIBIA",
    navContact: "CONTACT",
    navHome: "HOME",
    backLabel: "BACK",
    panelNavAriaLabel: "Panel Navigation",
    salonPlansCta: "Salon Management Platform",
    salonPlansShortCta: "Ready-Made Products: Beauty Salon Management Platform",
    selectedProjects: "OUR SERVICES",
    viewProject: "VIEW",
    deliverablesLabel: "Key Deliverables",
    requestConsultation: "Book a Consultation",
    inquiryTopicLabel: "Selected service",
    callNow: "Direct Call",
    whatsappNow: "WhatsApp",
    sendEmail: "Send Email",
    copyLabel: "Copy",
    close: "CLOSE",
    aboutTitle: "ABOUT VIBIA",
    aboutBigTitle: "Your Strategic Partner at the Intersection of Design, Technology & Market Growth.",
    aboutBioPara1: "Most scaling companies hit the same bottleneck: disconnect between design, engineering, and marketing. Products get built off-brand, or campaigns launch on infrastructure that can't convert. VIBIA exists to eliminate that gap.",
    aboutBioPara2: "By uniting systems-level design, senior software engineering, and strategic communications, we partner with leadership teams from initial product architecture to market capture, backed by transparent governance, clear KPIs, and an uncompromising focus on sustainable growth.",
    processHeader: "OUR PROCESS",
    processSteps: [
      {
        number: "01",
        title: "Discovery & Strategy",
        summary: "Current-state audit, competitive analysis, and a technical and commercial roadmap tied to measurable business goals."
      },
      {
        number: "02",
        title: "Systems Design & Architecture",
        summary: "Brand identity systems, interactive UI/UX prototypes, and scalable software architecture built for longevity."
      },
      {
        number: "03",
        title: "Engineering & Delivery",
        summary: "Clean, secure full-stack development with multi-layer quality assurance and structured milestone delivery."
      },
      {
        number: "04",
        title: "Launch, Authority & Growth",
        summary: "Strategic market entry through targeted PR, performance campaigns, and continuous conversion optimization."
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
    contactEyebrow: "START A CONVERSATION",
    contactHeadline: "Ready to Elevate Your Brand & Digital Infrastructure?",
    contactSubtitle: "Share a brief overview of your objectives. Our strategy and engineering leads will review your inquiry and follow up within 24 business hours.",
    contactSlaLabel: "RESPONSE SLA",
    contactSla: "Typically responds within 24 business hours",
    whatsappGreeting: "Hello VIBIA team, I would like to discuss a new project.",
    contactForm: {
      nameLabel: "Full Name & Company",
      namePlaceholder: "e.g., Alex Morgan, Horizon Group",
      contactLabel: "Work Email or WhatsApp",
      contactPlaceholder: "name@company.com",
      servicesLabel: "Area of Interest",
      serviceChips: [
        { id: "brand-product", label: "Brand & Product Design" },
        { id: "web-software", label: "Custom Software & Web" },
        { id: "public-relations", label: "Public Relations" },
        { id: "digital-marketing", label: "Digital Marketing" },
        { id: "salon-platform", label: "Salon Platform (SaaS)" }
      ],
      overviewLabel: "Project Overview",
      overviewPlaceholder: "Briefly describe your goals, scope, or target timeline...",
      submitCta: "Submit Inquiry & Request a Call",
      successMessage: "Thank you. Your brief has been received, our team will respond within 24 business hours.",
      sendViaWhatsApp: "Send Brief via WhatsApp",
      sendViaEmail: "Open in Email",
      newInquiry: "Submit another inquiry",
      errorNameRequired: "Please enter your name or company.",
      errorContactInvalid: "Please enter a valid work email or WhatsApp number."
    },
    phoneLabel: "WHATSAPP & PHONE",
    emailLabel: "DIRECT EMAIL",
    creditsLabel: "COPYRIGHT",
    phoneValue: "+989964222821",
    phoneDisplay: "+98 996 422 2821",
    emailValue: "hello@vibia.ir",
    creditsValue: "© 2026 VIBIA Agency. All rights reserved.",
    copied: "COPIED",
  },
  fa: {
    homeTitle: "معماری برند، مهندسی نرم‌افزار و رشد تجاری؛ یکپارچه در یک آژانس.",
    homeSubtitle: "کسب‌وکارهای پیشرو برای رشد، به چند پیمانکار پراکنده نیاز ندارند. در ویبیا، طراحی محصول، توسعه نرم‌افزار اختصاصی، روابط عمومی و بازاریابی داده‌محور را زیر یک سقف هم‌راستا می‌کنیم تا سرعت اجرا، انسجام برند و بازگشت سرمایه شما به حداکثر برسد.",
    heroPrimaryCta: "رزرو جلسه مشاوره",
    heroSecondaryCta: "راهکارها و خدمات",
    navWorks: "خدمات ما",
    navAbout: "درباره ویبیا",
    navContact: "تماس با ما",
    navHome: "خانه",
    backLabel: "بازگشت",
    panelNavAriaLabel: "ناوبری بخش‌ها",
    salonPlansCta: "راهکار اختصاصی سالن‌های زیبایی",
    salonPlansShortCta: "محصولات آماده: پلتفرم مدیریت سالن‌های زیبایی",
    selectedProjects: "خدمات ما",
    viewProject: "مشاهده",
    deliverablesLabel: "خروجی‌ها و خدمات کلیدی",
    requestConsultation: "رزرو جلسه مشاوره",
    inquiryTopicLabel: "موضوع مشاوره",
    callNow: "تماس مستقیم",
    whatsappNow: "واتساپ",
    sendEmail: "ارسال ایمیل",
    copyLabel: "کپی",
    close: "بستن",
    aboutTitle: "درباره ویبیا",
    aboutBigTitle: "شریک استراتژیک برندها در تقاطع طراحی، فناوری و بازار.",
    aboutBioPara1: "بیشتر کسب‌وکارها هنگام توسعه، درگیر گسست میان تیم‌های فنی، طراحی و بازاریابی می‌شوند؛ محصولی ساخته می‌شود که با هویت برند هم‌خوان نیست یا کمپینی اجرا می‌شود که زیرساخت فنی پاسخگوی آن نیست. ویبیا برای حذف همین شکاف شکل گرفته است.",
    aboutBioPara2: "ما با ترکیب تفکر مهندسی، طراحی سیستماتیک و استراتژی‌های ارتباطی، از لحظه تعریف مدل محصول تا استقرار نرم‌افزار و جذب سهم بازار در کنار مدیران می‌ایستیم؛ با قراردادهای شفاف، شاخص‌های قابل سنجش (KPI) و تمرکز مطلق بر رشد پایدار کسب‌وکار.",
    processHeader: "فرآیند همکاری ما",
    processSteps: [
      {
        number: "۰۱",
        title: "کشف نیاز و استراتژی",
        summary: "ممیزی وضعیت فعلی، تحلیل رقبا و تدوین نقشه راه فنی و تجاری با اهداف قابل اندازه‌گیری."
      },
      {
        number: "۰۲",
        title: "طراحی سیستم و معماری",
        summary: "خلق سیستم هویت بصری، پروتوتایپ تجربه کاربری (UI/UX) و طراحی معماری مقیاس‌پذیر نرم‌افزار."
      },
      {
        number: "۰۳",
        title: "مهندسی و پیاده‌سازی",
        summary: "توسعه نرم‌افزار و زیرساخت وب با کدنویسی تمیز، تست‌های کیفی چندلایه و تحویل مرحله‌به‌مرحله."
      },
      {
        number: "۰۴",
        title: "عرضه، اعتبارسازی و رشد",
        summary: "ورود هدفمند به بازار از طریق روابط عمومی، اجرای کمپین‌های عملکردی و بهینه‌سازی مداوم نرخ تبدیل."
      }
    ],
    projectsHeader: "نمونه پروژه‌های منتخب",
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
    contactEyebrow: "شروع همکاری",
    contactHeadline: "آماده ارتقای برند و زیرساخت دیجیتال خود هستید؟",
    contactSubtitle: "جزئیات پروژه خود را با ما در میان بگذارید؛ تیم استراتژی و فنی ویبیا ظرف کمتر از ۲۴ ساعت کاری برای هماهنگی جلسه معارفه با شما تماس می‌گیرد.",
    contactSlaLabel: "زمان پاسخ‌گویی",
    contactSla: "پاسخ‌گویی در کمتر از ۲۴ ساعت کاری",
    whatsappGreeting: "سلام تیم ویبیا، مایل به هماهنگی برای مشاوره پروژه جدید هستم.",
    contactForm: {
      nameLabel: "نام و نام خانوادگی / نام شرکت",
      namePlaceholder: "مثلاً: آرش رضایی — شرکت نوآوران",
      contactLabel: "ایمیل یا شماره تماس (واتساپ)",
      contactPlaceholder: "contact@company.com یا 0912...",
      servicesLabel: "خدمت مورد نظر",
      serviceChips: [
        { id: "brand-product", label: "هویت بصری و طراحی" },
        { id: "web-software", label: "نرم‌افزار و وب اختصاصی" },
        { id: "public-relations", label: "روابط عمومی" },
        { id: "digital-marketing", label: "دیجیتال مارکتینگ" },
        { id: "salon-platform", label: "راهکار سالن زیبایی" }
      ],
      overviewLabel: "شرح کوتاه هدف یا چالش شما",
      overviewPlaceholder: "به‌طور خلاصه درباره پروژه، زمان‌بندی یا هدف خود بنویسید...",
      submitCta: "ارسال درخواست و رزرو جلسه",
      successMessage: "درخواست شما ثبت شد. تیم ویبیا حداکثر تا ۲۴ ساعت کاری آینده با شما ارتباط می‌گیرد.",
      sendViaWhatsApp: "ارسال فوری در واتساپ",
      sendViaEmail: "ارسال با ایمیل",
      newInquiry: "ثبت درخواست جدید",
      errorNameRequired: "لطفاً نام خود یا نام شرکت را وارد کنید.",
      errorContactInvalid: "لطفاً یک ایمیل معتبر یا شماره تماس (واتساپ) وارد کنید."
    },
    phoneLabel: "تماس و واتساپ",
    emailLabel: "ایمیل سازمانی",
    creditsLabel: "حقوق مالکیت",
    phoneValue: "+989964222821",
    phoneDisplay: "+98 996 422 2821",
    emailValue: "hello@vibia.ir",
    creditsValue: "© ۲۰۲۶ آژانس ویبیا (VIBIA). تمامی حقوق محفوظ است.",
    copied: "کپی شد",
  },
  ar: {
    homeTitle: "هندسة العلامات التجارية، تطوير البرمجيات والنمو التجاري؛ تحت سقف واحد.",
    homeSubtitle: "الشركات الطموحة لا ينبغي أن تفقد زخمها في إدارة موردين متفرقين. في فيبيا، نوحّد تصميم المنتجات، تطوير البرمجيات المخصصة، العلاقات العامة الاستراتيجية، والتسويق القائم على الأداء ضمن شريك تنفيذي واحد—لتعظيم سرعة الإنجاز، اتساق العلامة التجارية، والعائد على الاستثمار (ROI).",
    heroPrimaryCta: "احجز جلسة استشارية",
    heroSecondaryCta: "استكشف خدماتنا",
    navWorks: "خدماتنا",
    navAbout: "عن فيبيا",
    navContact: "تواصل معنا",
    navHome: "الرئيسية",
    backLabel: "رجوع",
    panelNavAriaLabel: "التنقل بين الأقسام",
    salonPlansCta: "منصة إدارة صالونات التجميل",
    salonPlansShortCta: "المنتجات الجاهزة: منصة إدارة صالونات التجميل",
    selectedProjects: "خدماتنا",
    viewProject: "استعراض",
    deliverablesLabel: "المخرجات الرئيسية",
    requestConsultation: "احجز جلسة استشارية",
    inquiryTopicLabel: "موضوع الاستشارة",
    callNow: "تواصل عبر واتساب",
    whatsappNow: "واتساب مباشر",
    sendEmail: "إرسال بريد إلكتروني",
    copyLabel: "نسخ",
    close: "إغلاق",
    aboutTitle: "عن فيبيا",
    aboutBigTitle: "شريكك الاستراتيجي في نقطة التقاء التصميم، التقنية ونمو الأعمال.",
    aboutBioPara1: "تواجه معظم الشركات في مرحلة التوسع العقبة ذاتها: الفجوة بين فرق التصميم والهندسة والتسويق؛ فتُبنى منتجات لا تعكس هوية العلامة، أو تُطلق حملات على بنية تقنية غير مؤهلة لتحويل العملاء. تأسست فيبيا لإنهاء هذه الفجوة.",
    aboutBioPara2: "من خلال دمج التصميم المنهجي، الهندسة البرمجية المتقدمة، والاتصال الاستراتيجي، نقف إلى جانب القيادات التنفيذية منذ صياغة البنية الأولية للمنتج وحتى الاستحواذ على حصة السوق—بمنهجية شفافة، مؤشرات أداء واضحة (KPIs)، وتركيز مطلق على النمو المستدام.",
    processHeader: "منهجية العمل",
    processSteps: [
      {
        number: "٠١",
        title: "الاستكشاف والاستراتيجية",
        summary: "تدقيق الوضع الراهن، تحليل المنافسين، ووضع خارطة طريق تقنية وتجارية مرتبطة بأهداف قابلة للقياس."
      },
      {
        number: "٠٢",
        title: "تصميم الأنظمة والمعمارية",
        summary: "بناء أنظمة الهوية البصرية، النماذج التفاعلية لتجربة المستخدم (UI/UX)، وهندسة برمجية قابلة للتوسع طويل الأمد."
      },
      {
        number: "٠٣",
        title: "الهندسة والتنفيذ",
        summary: "تطوير برمجي متكامل بمعايير أمان عالية، كود برمجي نظيف، وضمان جودة متعدد المراحل مع تسليم مرحلي منضبط."
      },
      {
        number: "٠٤",
        title: "الإطلاق، ترسيخ المكانة والنمو",
        summary: "دخول مدروس إلى السوق عبر العلاقات العامة الموجهة، الحملات الأدائية، والتحسين المستمر لمعدلات التحويل."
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
    contactEyebrow: "ابدأ التعاون معنا",
    contactHeadline: "هل أنت مستعد للارتقاء بعلامتك التجارية وبنيتك الرقمية؟",
    contactSubtitle: "شاركنا نبذة عن أهداف مشروعك؛ سيقوم فريق الاستراتيجية والتطوير في فيبيا بمراجعة طلبك والتواصل معك خلال ٢٤ ساعة عمل.",
    contactSlaLabel: "سرعة الاستجابة",
    contactSla: "الرد خلال أقل من ٢٤ ساعة عمل",
    whatsappGreeting: "مرحباً فريق فيبيا، أرغب في مناقشة مشروع جديد",
    contactForm: {
      nameLabel: "الاسم الكامل واسم الشركة",
      namePlaceholder: "مثال: طارق المنصور — مجموعة الأفق",
      contactLabel: "البريد الإلكتروني أو رقم الواتساب",
      contactPlaceholder: "name@company.com",
      servicesLabel: "الخدمة المطلوبة",
      serviceChips: [
        { id: "brand-product", label: "الهوية البصرية والتصميم" },
        { id: "web-software", label: "البرمجيات والويب المخصص" },
        { id: "public-relations", label: "العلاقات العامة" },
        { id: "digital-marketing", label: "التسويق الرقمي" },
        { id: "salon-platform", label: "منصة صالونات التجميل" }
      ],
      overviewLabel: "نبذة مختصرة عن المشروع",
      overviewPlaceholder: "حدثنا بإيجاز عن أهدافك، نطاق العمل، أو الجدول الزمني المتوقع...",
      submitCta: "إرسال الطلب وحجز جلسة استشارية",
      successMessage: "تم استلام طلبك بنجاح. سيتواصل معك فريق فيبيا خلال ٢٤ ساعة عمل.",
      sendViaWhatsApp: "إرسال فوري عبر واتساب",
      sendViaEmail: "إرسال عبر البريد الإلكتروني",
      newInquiry: "إرسال طلب جديد",
      errorNameRequired: "يرجى إدخال الاسم الكامل أو اسم الشركة.",
      errorContactInvalid: "يرجى إدخال بريد إلكتروني صحيح أو رقم واتساب."
    },
    phoneLabel: "واتساب والتواصل المباشر",
    emailLabel: "البريد الرسمي",
    creditsLabel: "حقوق النشر",
    phoneValue: "+989197970536",
    phoneDisplay: "+98 919 797 0536",
    emailValue: "hello@vibia.ir",
    creditsValue: "© ٢٠٢٦ وكالة فيبيا (VIBIA). جميع الحقوق محفوظة.",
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
      en: 'Build market distinction and high-trust digital experiences that drive adoption and retention.',
      fa: 'خلق تمایز در بازار و طراحی تجربه کاربری برای افزایش اعتماد و ماندگاری مشتری.',
      ar: 'صناعة التميز في السوق وتصميم تجارب رقمية عالية الموثوقية تعزز اعتماد المنتج وولاء العملاء.'
    },
    modalSubtitle: {
      en: 'Branding, Design Systems & UI/UX',
      fa: 'برندینگ، سیستم طراحی و تجربه کاربری (UI/UX)',
      ar: 'بناء العلامة التجارية، أنظمة التصميم وتجربة المستخدم (UI/UX)'
    },
    description: {
      en: "Design isn't decoration, it is the first trust filter your customers use to evaluate your business. We craft cohesive visual identities and scalable design systems so your brand and digital products feel authoritative, unified, and built to compete across every touchpoint.",
      fa: 'طراحی فقط زیبایی ظاهری نیست؛ اولین فیلتر تصمیم‌گیری مشتری برای اعتماد به کسب‌وکار شماست. ما یک زبان بصری منسجم و سیستم طراحی مقیاس‌پذیر (Design System) می‌سازیم تا محصول و برند شما در تمام نقاط تماس—از وب‌سایت و اپلیکیشن تا اسناد سازمانی—حرفه‌ای، یکپارچه و آماده رقابت باشد.',
      ar: 'التصميم ليس مجرد تجميل بصري؛ بل هو المعيار الأول الذي يبني عليه عملاؤك قرار الثقة في أعمالك. نصمم هويات بصرية متماسكة وأنظمة تصميم قابلة للتوسع (Design Systems) لتظهر علامتك ومنتجاتك الرقمية بمظهر احترافي موحّد وجاهز للمنافسة في كل نقطة تواصل.'
    },
    deliverables: {
      en: 'Brand Strategy & Guidelines · Design Systems · UI/UX Design · Interactive Product Prototypes',
      fa: 'استراتژی و کتابچه برند (Brand Book) · سیستم طراحی (Design System) · طراحی رابط و تجربه کاربری (UI/UX) · پروتوتایپ تعاملی محصول',
      ar: 'استراتيجية ودليل الهوية البصرية · أنظمة التصميم (Design Systems) · تصميم واجهة وتجربة المستخدم (UI/UX) · النماذج التفاعلية للمنتجات'
    },
    ctaLabel: {
      en: 'Request a Brand & Design Consultation',
      fa: 'درخواست جلسه برندینگ و طراحی',
      ar: 'اطلب استشارة الهوية والتصميم'
    },
    image: '/images/service-brand-product.jpg',
    bgHex: '#13172e',
    accentColor: '#4f46e5',
    tags: ['Brand Strategy', 'Visual Identity', 'Design System', 'UI/UX Design', 'Product Design'],
    tagsAr: ['استراتيجية العلامة', 'الهوية البصرية', 'أنظمة التصميم', 'تجربة المستخدم UI/UX', 'تصميم المنتجات']
  },
  {
    id: 'web-software',
    title: {
      en: 'Custom Web & Software Engineering',
      fa: 'مهندسی وب و نرم‌افزار اختصاصی',
      ar: 'تطوير الويب والبرمجيات المخصصة'
    },
    category: {
      en: 'Architect scalable platforms, web applications, and operational systems tailored to your business model.',
      fa: 'ساخت پلتفرم‌های مقیاس‌پذیر، وب‌اپلیکیشن‌ها و سامانه‌های عملیاتی متناسب با مدل کسب‌وکار شما.',
      ar: 'بناء منصات قابلة للتوسع، تطبيقات ويب، وأنظمة تشغيلية مصممة خصيصاً وفق نموذج عملك.'
    },
    modalSubtitle: {
      en: 'Web Platforms, Custom Applications & Enterprise Systems',
      fa: 'پلتفرم‌های وب، وب‌اپلیکیشن و سامانه‌های سازمانی',
      ar: 'المنصات المؤسسية، تطبيقات الويب والأنظمة المخصصة'
    },
    description: {
      en: 'Your technology stack should accelerate growth, not constrain it. We engineer corporate websites, full-stack web applications, and bespoke operational software with modern architecture, high performance, and enterprise-grade security, built to scale seamlessly alongside your users and operations.',
      fa: 'زیرساخت نرم‌افزاری نباید مانع رشد کسب‌وکار شود. ما وب‌سایت‌های سازمانی، وب‌اپلیکیشن‌ها و سامانه‌های اختصاصی مدیریت فرآیند را با معماری مدرن، سرعت بارگذاری بالا و امنیت استاندارد توسعه می‌دهیم تا سیستم شما بدون افت کیفیت همگام با افزایش کاربران و تراکنش‌ها مقیاس‌پذیر بماند.',
      ar: 'يجب أن تكون البنية التقنية محركاً لتسريع نموك لا عائقاً أمامه. نطوّر المواقع المؤسسية، تطبيقات الويب المتكاملة، والأنظمة التشغيلية المخصصة بمعمارية حديثة، أداء فائق، ومعايير أمان مؤسسية—مصممة للتوسع بسلاسة مع نمو مستخدميك وعملياتك.'
    },
    deliverables: {
      en: 'Multilingual Corporate Platforms · Custom Full-Stack Web Apps · Management Dashboards & Automation · API Integration & Technical Support',
      fa: 'وب‌سایت‌های سازمانی و چندزبانه · وب‌اپلیکیشن‌های اختصاصی (Full-Stack) · داشبوردهای مدیریتی و اتوماسیون · یکپارچه‌سازی API و پشتیبانی فنی',
      ar: 'مواقع مؤسسية متعددة اللغات · تطبيقات ويب متكاملة (Full-Stack) · لوحات تحكم إدارية وأتمتة · ربط الأنظمة (API) والدعم التقني'
    },
    ctaLabel: {
      en: 'Request Technical Scope & Estimate',
      fa: 'بررسی فنی و برآورد پروژه',
      ar: 'اطلب دراسة تقنية وتقديراً للمشروع'
    },
    image: '/images/service-web-software.jpg',
    bgHex: '#0b1120',
    accentColor: '#38bdf8',
    tags: ['Custom Software', 'Full-Stack Web Apps', 'Scalable Architecture', 'Enterprise Platforms', 'API Integration'],
    tagsAr: ['برمجيات مخصصة', 'تطبيقات ويب متكاملة', 'معمارية قابلة للتوسع', 'منصات مؤسسية', 'تكامل API']
  },
  {
    id: 'public-relations',
    title: {
      en: 'Public Relations & Strategic Communications',
      fa: 'روابط عمومی و ارتباطات استراتژیک',
      ar: 'العلاقات العامة والاتصال الاستراتيجي'
    },
    category: {
      en: 'Shape market perception, secure high-impact media visibility, and safeguard brand equity under pressure.',
      fa: 'مدیریت اعتبار برند، جایگاه‌سازی در رسانه‌های کلیدی و هدایت ارتباطات در شرایط حساس.',
      ar: 'توجيه الصورة الذهنية، تعزيز الحضور الإعلامي المؤثر، وحماية سمعة العلامة التجارية في مختلف الظروف.'
    },
    modalSubtitle: {
      en: 'Media Relations, Reputation Management & Brand Strategy',
      fa: 'ارتباطات رسانه‌ای، مدیریت اعتبار و استراتژی برند',
      ar: 'العلاقات الإعلامية، إدارة السمعة واستراتيجية العلامة'
    },
    description: {
      en: "Reputation is a company's highest-leverage asset in enterprise sales, partnerships, and market expansion. We structure your brand narrative and execute targeted media outreach, press releases, and executive positioning, establishing industry authority while protecting your brand in critical moments.",
      fa: 'اعتبار برند بزرگ‌ترین دارایی یک کسب‌وکار در مذاکرات، جذب سرمایه و اعتماد بازار است. ما روایت برند شما را ساختارمند می‌کنیم و از طریق ارتباطات رسانه‌ای هدفمند، رپورتاژ و بیانیه‌های رسمی، جایگاه شما را به‌عنوان مرجع معتبر صنعت تثبیت کرده و از شهرت برند در برابر بحران‌ها محافظت می‌کنیم.',
      ar: 'سمعة العلامة التجارية هي الأصل الأعلى قيمة في الصفقات الكبرى، الشراكات، والتوسع في الأسواق. نصيغ سردية علامتك بهيكلة احترافية، وندير التواصل الإعلامي، البيانات الصحفية، وتموضع القيادات—لترسيخ مكانتك كمرجع موثوق في قطاعك وحماية سمعتك في الأوقات الحرجة.'
    },
    deliverables: {
      en: 'Communications Strategy & Messaging · Media Relations & Press Releases · Executive & Brand Positioning · Crisis Communication Protocols',
      fa: 'استراتژی ارتباطات و پیام‌های کلیدی · تعامل با رسانه‌ها و بیانیه‌های خبری · مدیریت اعتبار مدیران و برند · پروتکل مدیریت بحران',
      ar: 'استراتيجية الاتصال والرسائل المحورية · العلاقات الإعلامية والبيانات الصحفية · إدارة سمعة العلامة والقيادات · بروتوكولات إدارة الأزمات'
    },
    ctaLabel: {
      en: 'Discuss Your Communications Strategy',
      fa: 'مشاوره استراتژی ارتباطات',
      ar: 'ناقش استراتيجية الاتصال لعلامتك'
    },
    image: '/images/service-public-relations.jpg',
    bgHex: '#23141c',
    accentColor: '#d97757',
    tags: ['Public Relations', 'Corporate Comms', 'Media Strategy', 'Brand Reputation', 'Crisis Management'],
    tagsAr: ['العلاقات العامة', 'الاتصال المؤسسي', 'الاستراتيجية الإعلامية', 'إدارة السمعة', 'إدارة الأزمات']
  },
  {
    id: 'digital-marketing',
    title: {
      en: 'Digital Marketing & Performance Growth',
      fa: 'دیجیتال مارکتینگ و رشد داده‌محور',
      ar: 'التسويق الرقمي والنمو القائم على البيانات'
    },
    category: {
      en: 'Build data-backed acquisition engines through technical SEO, targeted campaigns, and ROI-focused funnels.',
      fa: 'طراحی قیف‌های جذب مشتری، سئو و کمپین‌های عملکردی با تمرکز بر بازگشت سرمایه (ROI).',
      ar: 'بناء محركات استحواذ عملاء مدعومة بالبيانات عبر تحسين محركات البحث (SEO) والحملات الموجهة لتعظيم العائد.'
    },
    modalSubtitle: {
      en: 'Performance Campaigns, SEO, Content & Conversion',
      fa: 'کمپین‌های عملکردی، سئو، محتوا و نرخ تبدیل',
      ar: 'الحملات الأدائية، تحسين محركات البحث (SEO)، المحتوى والتحويل'
    },
    description: {
      en: 'Marketing spend only matters when it translates into qualified pipeline and revenue. Rather than running disconnected campaigns, we engineer measurable customer acquisition systems, combining technical SEO, strategic content, performance advertising, and conversion optimization with transparent ROI reporting.',
      fa: 'بودجه بازاریابی زمانی ارزشمند است که مستقیماً به سرنخ فروش (Lead) و درآمد تبدیل شود. ما به‌جای کمپین‌های پراکنده، یک سیستم جذب مشتری مبتنی بر داده می‌سازیم؛ از بهینه‌سازی سئو و تولید محتوای تخصصی تا تبلیغات عملکردی و اصلاح قیف فروش، با گزارش‌دهی شفاف از هزینه جذب هر مشتری.',
      ar: 'لا قيمة لميزانية التسويق إلا عندما تتحول إلى عملاء محتملين مؤهلين وإيرادات فعلية. بدلاً من الحملات المتفرقة، نبني أنظمة استحواذ عملاء قابلة للقياس—تجمع بين تحسين محركات البحث التقني (SEO)، المحتوى الاستراتيجي، الإعلانات الأدائية، وتحسين معدلات التحويل مع تقارير شفافة للعائد على الاستثمار (ROI).'
    },
    deliverables: {
      en: 'Technical & Content SEO · Performance Ad Campaigns · Conversion Rate Optimization (CRO) · Analytics Dashboards & ROI Reporting',
      fa: 'سئو فنی و محتوایی (SEO) · کمپین‌های تبلیغات عملکردی (Performance) · بهینه‌سازی نرخ تبدیل (CRO) · داشبورد تحلیل داده و گزارش ROI',
      ar: 'تحسين محركات البحث (SEO) التقني والمحتوى · حملات التسويق بالأداء · تحسين معدل التحويل (CRO) · لوحات تحليل البيانات وتقارير العائد'
    },
    ctaLabel: {
      en: 'Request a Growth Audit',
      fa: 'درخواست تحلیل و برنامه رشد',
      ar: 'اطلب تدقيقاً وخطة للنمو'
    },
    image: '/images/service-digital-marketing.jpg',
    bgHex: '#06231f',
    accentColor: '#10b981',
    tags: ['Performance Marketing', 'Technical SEO', 'Growth Strategy', 'Conversion Optimization', 'Data Analytics'],
    tagsAr: ['التسويق بالأداء', 'SEO تقني', 'استراتيجيات النمو', 'تحسين التحويل', 'تحليل البيانات']
  }
];
