import { Lang } from '../types';

export type LocalizedSalonText = Record<Lang, string>;
export type MatrixCellValue = boolean | string | LocalizedSalonText;

export function resolveMatrixCell(value: MatrixCellValue, lang: Lang): boolean | string {
  if (typeof value === 'boolean' || typeof value === 'string') {
    return value;
  }
  return value[lang];
}

export interface PlanModule {
  name: LocalizedSalonText;
  description: LocalizedSalonText;
  features: LocalizedSalonText[];
}

export interface SalonPlan {
  id: 'starter' | 'professional' | 'premium';
  number: number;
  badge?: LocalizedSalonText;
  name: LocalizedSalonText;
  tagline: LocalizedSalonText;
  targetAudience: LocalizedSalonText;
  setupPrice: {
    irr: number; // in Tomans (fa)
    usd: number; // in USD (en & ar)
    formattedFa: string;
    formattedEn: string;
    formattedAr: string;
  };
  monthlyPrice: {
    irr: number; // in Tomans (fa)
    usd: number; // in USD (en & ar)
    formattedFa: string;
    formattedEn: string;
    formattedAr: string;
  };
  modules: PlanModule[];
  highlights: LocalizedSalonText[];
  isPopular?: boolean;
}

export interface MatrixRow {
  category: LocalizedSalonText;
  feature: LocalizedSalonText;
  starter: MatrixCellValue;
  professional: MatrixCellValue;
  premium: MatrixCellValue;
}

export const salonPlansContent = {
  fa: {
    pageTitle: 'راهکار جامع دیجیتال سالن‌های زیبایی',
    breadcrumbLabel: 'راهکار جامع سالن‌های زیبایی',
    shareLinkTitle: 'کپی لینک صفحه',
    freeDemoCta: 'مشاوره رایگان',
    heroKicker: 'فراتر از طراحی سایت — سیستم عامل هوشمند سالن زیبایی شما',
    heroTitle: 'راهکار کامل سالن زیبایی؛ نوبت‌دهی آنلاین، CRM و مدیریت هوشمند',
    heroSubtitle:
      'ما در ویبیا صرفاً یک وب‌سایت تحویل نمی‌دهیم؛ بلکه زیرساخت نرم‌افزاری کاملی برای نوبت‌دهی، اتوماسیون پیامکی، مدیریت پرسنل، پرونده مشتریان و حسابداری سالن شما راه‌اندازی و پشتیبانی می‌کنیم.',
    transparentPricingTitle: 'مدل شفاف هزینه‌ها',
    transparentPricingSubtitle:
      'هزینه یکپارچه استقرار و راه‌اندازی اختصاصی + اشتراک ماهانه برای سرور ابری، شارژ پیامک، مانیتورینگ ۲۴/۷، امنیت و پشتیبانی پیوسته فنی.',
    setupFeeLabel: 'هزینه راه‌اندازی و استقرار اختصاصی',
    monthlyFeeLabel: 'اشتراک ماهانه نگهداری و زیرساخت',
    billedMonthly: 'پرداخت ماهانه',
    billedYearly: 'پرداخت سالانه (۲۰٪ تخفیف اشتراک)',
    yearlyDiscountHint: 'با ۲۰٪ تخفیف سالانه',
    perMonth: 'ماهانه',
    oneTime: 'یک‌بار پرداخت',
    currency: 'تومان',
    popularBadge: 'محبوب‌ترین و کامل‌ترین',
    mobileSelectPlanLabel: 'انتخاب پلن جهت بررسی:',
    mobilePlanTabs: { starter: 'پلن ۱', professional: 'پلن ۲ (پیشنهادی)', premium: 'پلن ۳' },
    tierPrefix: 'پلن ۰',
    keyCapabilitiesLabel: 'امکانات و ارزش‌های کلیدی:',
    modulesUnit: 'ماژول نرم‌افزاری',
    orderPlan: 'درخواست مشاوره و سفارش',
    viewModules: 'مشاهده ماژول‌ها و جزئیات',
    allPreviousFeaturesIncluded: 'شامل تمام امکانات پلن‌های قبلی',
    featuresCount: 'ویژگی فعال',
    comparisonTitle: 'مقایسه جامع ماژول‌ها و قابلیت‌ها',
    comparisonSubtitle: 'بررسی دقیق تفاوت پلن‌ها در لاین‌های عملیاتی سالن',
    allCategoriesLabel: 'همه دسته‌بندی‌ها',
    moduleCapabilityHeader: 'ماژول و قابلیت',
    mobileMatrixShortNames: { starter: 'استارتر', professional: 'حرفه‌ای', premium: 'اینترپرایز' },
    calculatorTitle: 'محاسبه‌گر بازگشت سرمایه (ROI) برای سالن شما',
    calculatorHeading: 'سامانه هوشمند در عمل چقدر به درآمد ماهانه سالن اضافه می‌کند؟',
    calculatorSubtitle: 'ببینید این سیستم با کاهش کنسلی نوبت و اتوماسیون، چقدر درآمد ماهانه شما را افزایش می‌دهد.',
    calculatorPresetsLabel: 'انتخاب سریع حجم کاری سالن:',
    calculatorPresets: {
      boutique: 'سالن جمع‌وجور (۱۵ مشتری/روز)',
      busy: 'سالن شلوغ (۳۵ مشتری/روز)',
      clinic: 'کلینیک و سالن بزرگ (۶۰+ مشتری/روز)',
    },
    calculatorClientsPerDay: 'میانگین تعداد مشتری روزانه سالن:',
    calculatorClientsUnit: 'نفر',
    calculatorAverageTicket: 'میانگین هزینه هر خدمت (تومان):',
    calculatorTicketTicks: ['۲۰۰ هزار', '۱.۵ میلیون', '۳.۵ میلیون+'] as [string, string, string],
    calculatorNoShowRate: 'درصد کنسلی و غیبت فعلی:',
    calculatorRateTicks: ['پایین', 'میانگین', 'بالا'] as [string, string, string],
    calculatorEstimatedRecovery: 'درآمد بازیافتی ماهانه با یادآوری پیامکی:',
    calculatorRecoveryTemplate: 'با نجات ماهانه حدود {count} نوبت از کنسلی به واسطه ارسال ۲ مرحله پیامک هوشمند و پیش‌پرداخت بیعانه اینترنتی!',
    calculatorSavedHours: 'ساعت صرفه‌جویی زمان منشی در ماه:',
    calculatorSavedHoursSubtitle: 'عدم نیاز به هماهنگی تلفنی مکرر نوبت‌ها',
    calculatorHoursUnit: 'ساعت',
    calculatorFootnote: 'برآوردها بر پایه آمار میدانی سالن‌های زیبایی با سیستم پیامکی خودکار و بیعانه اینترنتی محاسبه شده است.',
    addonsTitle: 'خدمات تکمیلی و سفارشی',
    faqTitle: 'پرسش‌های متداول مدیران سالن‌ها',
    backToHome: 'بازگشت به سایت اصلی ویبیا',
    footerSubtitle: 'راهکار جامع دیجیتال سالن‌های زیبایی',
    mobileStickyKicker: 'مشاوره اختصاصی سالن',
    mobileStickyPhone: '۰۹۹۶۴۲۲۲۸۲۱',
    mobileStickyCall: 'تماس',
    mobileStickySms: 'پیامک',
    consultationCta: 'دریافت دموی زنده و مشاوره تلفنی',
    consultationDesc: 'برای مشاهده دموی پنل نوبت‌دهی و نرم‌افزار، با کارشناسان فنی ما در تماس باشید.',
    callButton: 'تماس فوری: ۰۹۹۶۴۲۲۲۸۲۱',
    smsButton: 'ارسال پیامک: ۰۹۹۶۴۲۲۲۸۲۱',
    copyLinkSuccess: 'لینک این صفحه کپی شد',
    modalKicker: 'مشاوره و ارتباط مستقیم',
    modalTitleGeneral: 'دریافت مشاوره رایگان سالن زیبایی',
    modalTitlePlanPrefix: 'مشاوره:',
    modalBody:
      'جهت هماهنگی جلسه دمو، مشاوره فنی و انتخاب مناسب‌ترین راهکار برای سالن زیبایی خود، می‌توانید مستقیماً تماس بگیرید یا پیامک ارسال نمایید:',
    modalDirectCall: 'تماس تلفنی مستقیم: ۰۹۹۶۴۲۲۲۸۲۱',
    modalDirectSms: 'ارسال پیامک (SMS): ۰۹۹۶۴۲۲۲۸۲۱',
    modalCopyPhone: 'کپی شماره تماس (۰۹۹۶۴۲۲۲۸۲۱)',
    modalCopyToast: 'شماره ۰۹۹۶۴۲۲۲۸۲۱ کپی شد',
    smsGeneralBody: 'سلام، مایل به دریافت مشاوره در خصوص راهکار سالن زیبایی هستم.',
    smsPlanBodyTemplate: 'سلام، مایل به دریافت مشاوره در خصوص {plan} برای سالن زیبایی هستم.',
    mailtoGeneralSubject: 'Salon Solution Inquiry',
    mailtoPlanSubjectPrefix: 'Salon Inquiry:',
  },
  en: {
    pageTitle: 'Comprehensive Beauty Salon Digital Solution',
    breadcrumbLabel: 'Beauty Salon Solution',
    shareLinkTitle: 'Share link',
    freeDemoCta: 'Free Demo',
    heroKicker: 'Beyond Web Design — The Intelligent Operating System for Your Salon',
    heroTitle: 'All-in-One Beauty Salon Solution: Booking, CRM & Management',
    heroSubtitle:
      'At VIBIA, we do not just design websites; we deliver end-to-end digital infrastructure covering online appointments, SMS automation, staff management, customer retention, and accounting.',
    transparentPricingTitle: 'Transparent Pricing Model',
    transparentPricingSubtitle:
      'Turnkey setup fee for custom deployment + continuous monthly subscription covering cloud hosting, SMS gateway, 24/7 monitoring, security, and technical maintenance.',
    setupFeeLabel: 'Custom Setup & Deployment Fee',
    monthlyFeeLabel: 'Monthly Maintenance & Infrastructure',
    billedMonthly: 'Monthly Billing',
    billedYearly: 'Annual Billing (20% Off Subscription)',
    yearlyDiscountHint: '20% off annual',
    perMonth: 'month',
    oneTime: 'one-time fee',
    currency: 'USD',
    popularBadge: 'Most Popular',
    mobileSelectPlanLabel: 'Select Plan to Inspect:',
    mobilePlanTabs: { starter: 'Plan 1', professional: 'Plan 2 (Pro)', premium: 'Plan 3' },
    tierPrefix: 'TIER 0',
    keyCapabilitiesLabel: 'Key Capabilities:',
    modulesUnit: 'modules',
    orderPlan: 'Request Consultation & Order',
    viewModules: 'View Modules & Details',
    allPreviousFeaturesIncluded: 'Includes all features from previous plans',
    featuresCount: 'active features',
    comparisonTitle: 'Complete Feature Comparison Matrix',
    comparisonSubtitle: 'A granular breakdown of capabilities across all tiers',
    allCategoriesLabel: 'All Categories',
    moduleCapabilityHeader: 'Module & Capability',
    mobileMatrixShortNames: { starter: 'Starter', professional: 'Pro', premium: 'Total' },
    calculatorTitle: 'Interactive ROI & Value Estimator',
    calculatorHeading: 'How Much Revenue Does This Automation Actually Recover?',
    calculatorSubtitle: 'See how automated reminders and online scheduling recover lost revenue for your salon.',
    calculatorPresetsLabel: 'Quick Salon Presets:',
    calculatorPresets: {
      boutique: 'Boutique (15 clients/day)',
      busy: 'Busy Salon (35 clients/day)',
      clinic: 'Large Clinic (60+ clients/day)',
    },
    calculatorClientsPerDay: 'Average daily salon clients:',
    calculatorClientsUnit: 'clients',
    calculatorAverageTicket: 'Average ticket price (USD):',
    calculatorTicketTicks: ['$5', '$30', '$60+'] as [string, string, string],
    calculatorNoShowRate: 'Current no-show / cancellation rate:',
    calculatorRateTicks: ['low', 'avg', 'high'] as [string, string, string],
    calculatorEstimatedRecovery: 'Recovered monthly revenue via SMS reminders:',
    calculatorRecoveryTemplate: 'By rescuing approx {count} missed appointments monthly through automated 2-step SMS & online deposits!',
    calculatorSavedHours: 'Receptionist hours saved per month:',
    calculatorSavedHoursSubtitle: 'Eliminates redundant telephone scheduling',
    calculatorHoursUnit: 'hrs',
    calculatorFootnote: 'Estimates based on beauty industry benchmarks implementing automated reminders and booking deposits.',
    addonsTitle: 'Custom Add-ons & Services',
    faqTitle: 'Frequently Asked Questions',
    backToHome: 'Back to VIBIA Agency',
    footerSubtitle: 'Beauty Salon Operating System',
    mobileStickyKicker: 'Salon Consultation',
    mobileStickyPhone: '+989964222821',
    mobileStickyCall: 'Call',
    mobileStickySms: 'SMS',
    consultationCta: 'Schedule a Live Demo & Consultation',
    consultationDesc: 'Get in touch with our technical leads to explore a live demonstration tailored to your salon.',
    callButton: 'Direct Call: +989964222821',
    smsButton: 'Send SMS: +989964222821',
    copyLinkSuccess: 'Page link copied to clipboard',
    modalKicker: 'Direct Consultation',
    modalTitleGeneral: 'Free Salon Solution Consultation',
    modalTitlePlanPrefix: 'Inquiry:',
    modalBody:
      'To schedule a live walkthrough, get technical guidance, or discuss custom requirements for your salon, reach out directly via call or SMS:',
    modalDirectCall: 'Call Direct: +989964222821',
    modalDirectSms: 'Send SMS: +989964222821',
    modalCopyPhone: 'Copy phone number (+989964222821)',
    modalCopyToast: 'Phone copied: +989964222821',
    smsGeneralBody: 'Hello, I would like to inquire about the beauty salon solution.',
    smsPlanBodyTemplate: 'Hello, I would like to inquire about {plan} for our beauty salon.',
    mailtoGeneralSubject: 'Salon Solution Inquiry',
    mailtoPlanSubjectPrefix: 'Salon Inquiry:',
  },
  ar: {
    pageTitle: 'المنظومة الرقمية المتكاملة لصالونات التجميل',
    breadcrumbLabel: 'منظومة صالونات التجميل',
    shareLinkTitle: 'نسخ رابط الصفحة',
    freeDemoCta: 'استشارة مجانية',
    heroKicker: 'أكثر من مجرد موقع إلكتروني — نظام التشغيل الذكي لصالونك',
    heroTitle: 'الحل المتكامل لصالونات التجميل: حجز إلكتروني، CRM وإدارة ذكية',
    heroSubtitle:
      'في فيبيا، لا نكتفي بتسليم موقع إلكتروني؛ بل نؤسّس لك بنية برمجية متكاملة تشمل حجز المواعيد، والرسائل النصية التلقائية، وإدارة فريق العمل، وملفات العميلات والمحاسبة، مع دعم فني متواصل.',
    transparentPricingTitle: 'هيكل تسعير واضح وشفاف',
    transparentPricingSubtitle:
      'رسوم تأسيس وتشغيل مخصصة تُدفع لمرة واحدة + اشتراك شهري يشمل الاستضافة السحابية، رصيد الرسائل الخدمية، المراقبة على مدار الساعة (24/7)، الأمان والصيانة الفنية المستمرة.',
    setupFeeLabel: 'رسوم التأسيس والإطلاق المخصص',
    monthlyFeeLabel: 'الاشتراك الشهري للصيانة والبنية التحتية',
    billedMonthly: 'دفع شهري',
    billedYearly: 'دفع سنوي (خصم 20% على الاشتراك)',
    yearlyDiscountHint: 'شامل خصم 20% للاشتراك السنوي',
    perMonth: 'شهرياً',
    oneTime: 'تُدفع لمرة واحدة',
    currency: 'دولار',
    popularBadge: 'الأكثر طلباً وتكاملاً',
    mobileSelectPlanLabel: 'اختر الباقة لاستعراض تفاصيلها:',
    mobilePlanTabs: { starter: 'الباقة 1', professional: 'الباقة 2 (الموصى بها)', premium: 'الباقة 3' },
    tierPrefix: 'الباقة 0',
    keyCapabilitiesLabel: 'أبرز المزايا والقدرات:',
    modulesUnit: 'وحدات برمجية',
    orderPlan: 'طلب استشارة وحجز الباقة',
    viewModules: 'عرض الوحدات والتفاصيل التقنية',
    allPreviousFeaturesIncluded: 'تشمل جميع مزايا الباقات السابقة',
    featuresCount: 'ميزة فعالة',
    comparisonTitle: 'مقارنة شاملة للوحدات والمزايا',
    comparisonSubtitle: 'استعرض الفروق الدقيقة بين الباقات في جميع الجوانب التشغيلية للصالون',
    allCategoriesLabel: 'جميع الفئات',
    moduleCapabilityHeader: 'الوحدة والميزة',
    mobileMatrixShortNames: { starter: 'الأساسية', professional: 'الاحترافية', premium: 'الشاملة' },
    calculatorTitle: 'حاسبة العائد على الاستثمار (ROI) لصالونك',
    calculatorHeading: 'كم يضيف النظام الذكي فعلياً إلى الإيرادات الشهرية لصالونك؟',
    calculatorSubtitle: 'اكتشف حجم الإيرادات التي تستعيدها شهرياً بفضل تقليل الإلغاء والتغيب وأتمتة الحجوزات.',
    calculatorPresetsLabel: 'اختيار سريع لحجم عمل الصالون:',
    calculatorPresets: {
      boutique: 'صالون متوسط (15 عميلة/يومياً)',
      busy: 'صالون مزدحم (35 عميلة/يومياً)',
      clinic: 'مركز تجميل كبير (60+ عميلة/يومياً)',
    },
    calculatorClientsPerDay: 'متوسط عدد العميلات يومياً:',
    calculatorClientsUnit: 'عميلة',
    calculatorAverageTicket: 'متوسط قيمة الفاتورة للخدمة (دولار):',
    calculatorTicketTicks: ['5 دولار', '30 دولار', '60+ دولار'] as [string, string, string],
    calculatorNoShowRate: 'نسبة التغيب وإلغاء المواعيد الحالية:',
    calculatorRateTicks: ['منخفضة', 'متوسطة', 'مرتفعة'] as [string, string, string],
    calculatorEstimatedRecovery: 'الإيرادات الشهرية المستعادة بفضل رسائل التذكير:',
    calculatorRecoveryTemplate: 'عبر إنقاذ قرابة {count} موعد شهرياً من التغيب أو الإلغاء بفضل التذكير الآلي على مرحلتين وتحصيل العربون الإلكتروني.',
    calculatorSavedHours: 'ساعات موظفة الاستقبال الموفّرة شهرياً:',
    calculatorSavedHoursSubtitle: 'الاستغناء عن الاتصالات الهاتفية المتكررة لتنسيق المواعيد',
    calculatorHoursUnit: 'ساعة',
    calculatorFootnote: 'تستند هذه التقديرات إلى مؤشرات ميدانية لصالونات التجميل التي تعتمد التذكير الآلي ونظام العربون الإلكتروني.',
    addonsTitle: 'خدمات إضافية وتخصيصات اختيارية',
    faqTitle: 'الأسئلة الشائعة لإدارة الصالونات',
    backToHome: 'العودة إلى موقع فيبيا الرئيسي',
    footerSubtitle: 'المنظومة الرقمية المتكاملة لصالونات التجميل',
    mobileStickyKicker: 'استشارة عبر واتساب للصالونات',
    mobileStickyPhone: '+989197970536',
    mobileStickyCall: 'واتساب',
    mobileStickySms: 'استشارة',
    consultationCta: 'احجز عرضاً تجريبياً مباشراً واستشارة عبر واتساب',
    consultationDesc: 'تواصل مع مستشارينا التقنيين عبر واتساب لمشاهدة عرض حي للوحة الحجز والنظام بما يتلاءم مع طبيعة صالونك.',
    callButton: 'تواصل عبر واتساب: +989197970536',
    smsButton: 'مراسلة عبر البريد الإلكتروني',
    copyLinkSuccess: 'تم نسخ رابط الصفحة',
    modalKicker: 'استشارة وتواصل مباشر',
    modalTitleGeneral: 'احصل على استشارة مجانية لصالونك',
    modalTitlePlanPrefix: 'استشارة حول:',
    modalBody:
      'لحجز عرض تجريبي مباشر أو الحصول على استشارة فنية لاختيار الباقة الأنسب لصالون التجميل الخاص بك، يمكنك مراسلتنا مباشرة عبر واتساب أو البريد الإلكتروني:',
    modalDirectCall: 'تواصل عبر واتساب: +989197970536',
    modalDirectSms: 'مراسلة عبر البريد الإلكتروني',
    modalCopyPhone: 'نسخ رقم واتساب (+989197970536)',
    modalCopyToast: 'تم نسخ رقم واتساب: +989197970536',
    smsGeneralBody: 'مرحباً، أرغب في الحصول على استشارة حول منظومة إدارة صالونات التجميل.',
    smsPlanBodyTemplate: 'مرحباً، أرغب في الاستفسار عن {plan} لإدارة صالون التجميل.',
    mailtoGeneralSubject: 'استفسار عن منظومة صالونات التجميل',
    mailtoPlanSubjectPrefix: 'استفسار عن باقة:',
  }
};

export const salonPlans: SalonPlan[] = [
  {
    id: 'starter',
    number: 1,
    name: {
      fa: 'پلن ۱: استارتر (Starter)',
      en: 'Plan 1: Starter',
      ar: 'الباقة 1: التأسيسية (Starter)'
    },
    tagline: {
      fa: 'حضور دیجیتال لوکس و سیستم پایه‌ای نوبت‌دهی آنلاین',
      en: 'Luxury digital presence & core online booking calendar',
      ar: 'حضور رقمي راقٍ ونظام أساسي لحجز المواعيد عبر الإنترنت'
    },
    targetAudience: {
      fa: 'مناسب سالن‌های تازه‌تاسیس یا تک‌شعبه که می‌خواهند وب‌سایتی شیک و نوبت‌دهی ۲۴ ساعته داشته باشند.',
      en: 'Ideal for boutique or single-location salons launching their online booking.',
      ar: 'مثالية للصالونات الحديثة أو ذات الفرع الواحد التي تسعى لموقع أنيق وحجز إلكتروني على مدار الساعة.'
    },
    setupPrice: {
      irr: 45000000,
      usd: 750,
      formattedFa: '۴۵,۰۰۰,۰۰۰',
      formattedEn: '750',
      formattedAr: '750'
    },
    monthlyPrice: {
      irr: 5000000,
      usd: 80,
      formattedFa: '۵,۰۰۰,۰۰۰',
      formattedEn: '80',
      formattedAr: '80'
    },
    highlights: [
      {
        fa: 'وبسایت اختصاصی با ویترین خدمات و گالری',
        en: 'Custom website with showcase gallery',
        ar: 'موقع إلكتروني مخصص يعرض قائمة الخدمات ومعرض الأعمال'
      },
      {
        fa: 'رزرو آنلاین نوبت با انتخاب ساعت و خدمات',
        en: 'Online booking with time & service selector',
        ar: 'حجز إلكتروني للمواعيد مع اختيار الخدمة والوقت المناسب'
      },
      {
        fa: 'تقویم ساده مدیریت نوبت‌ها (ثبت، لغو، تغییر)',
        en: 'Simple appointment calendar (view/edit/cancel)',
        ar: 'تقويم مرن لإدارة المواعيد (تسجيل، تعديل وإلغاء)'
      },
      {
        fa: 'سئو پایه گوگل و اتصال به شبکه‌های اجتماعی',
        en: 'Core Google SEO & social media linking',
        ar: 'تهيئة أساسية لمحرك بحث جوجل وربط بحسابات التواصل الاجتماعي'
      },
      {
        fa: 'پنل مدیریت تحت وب ساده و واکنش‌گرا',
        en: 'Responsive web admin management portal',
        ar: 'لوحة تحكم ويب سهلة الاستخدام ومتجاوبة مع جميع الأجهزة'
      },
      {
        fa: 'دامنه اختصاصی و استقرار اولیه کامل',
        en: 'Custom domain and cloud deployment',
        ar: 'نطاق (دومين) خاص وإطلاق متكامل على استضافة سحابية آمنة'
      }
    ],
    modules: [
      {
        name: { fa: 'وبسایت اختصاصی', en: 'Custom Website', ar: 'موقع إلكتروني مخصص' },
        description: {
          fa: 'صفحه اصلی مدرن، بخش خدمات با قیمت‌ها، درباره سالن، معرفی پرسنل و لاین‌های کاری، گالری عکس و نمونه کارها، تماس و لوکیشن نقشه.',
          en: 'Modern landing page, service catalog with prices, about us, staff showcase, high-res photo gallery, and map contact.',
          ar: 'صفحة رئيسية عصرية، قائمة الخدمات والأسعار، تعريف بالصالون وفريق الخبيرات، معرض صور للأعمال، وبيانات التواصل والموقع على الخريطة.'
        },
        features: [
          { fa: 'طراحی واکنش‌گرا (موبایل، تبلت، دسکتاپ)', en: 'Responsive design across all devices', ar: 'تصميم متجاوب بالكامل للهواتف والأجهزة اللوحية والحواسيب' },
          { fa: 'معرفی پرسنل سالن و نمونه کارهای هر متخصص', en: 'Staff profiles and portfolio showcases', ar: 'ملفات تعريفية لفريق الصالون وأعمال كل خبيرة' },
          { fa: 'فرم تماس و اتصال به نقشه و مسیریاب‌ها', en: 'Contact forms & location map integration', ar: 'نماذج تواصل وربط مباشر بالخرائط وتطبيقات الملاحة' }
        ]
      },
      {
        name: { fa: 'رزرو آنلاین', en: 'Online Booking', ar: 'الحجز الإلكتروني' },
        description: {
          fa: 'مشتریان در هر ساعت از شبانه‌روز خدمات، متخصص دلخواه، تاریخ و ساعت آزاد را انتخاب و اطلاعاتشان را ثبت می‌کنند.',
          en: '24/7 client booking with service, specialist, and available slot selection.',
          ar: 'يتيح للعميلات حجز الخدمات على مدار الساعة مع اختيار الخبيرة والتاريخ والوقت المتاح وتسجيل بياناتهن بسهولة.'
        },
        features: [
          { fa: 'انتخاب خدمات و لاین آرایشی', en: 'Select services & beauty lines', ar: 'اختيار الخدمات وأقسام التجميل المطلوبة' },
          { fa: 'انتخاب متخصص و اپراتور دلخواه', en: 'Choose preferred specialist', ar: 'اختيار الخبيرة أو الأخصائية المفضلة' },
          { fa: 'تقویم روزها و بازه‌های زمانی خالی', en: 'Calendar of available booking slots', ar: 'تقويم حي يعرض الأيام والأوقات الشاغرة' },
          { fa: 'ثبت خودکار اطلاعات و شماره تماس مشتری', en: 'Automatic client detail capture', ar: 'حفظ تلقائي لبيانات العميلة ورقم التواصل' }
        ]
      },
      {
        name: { fa: 'مدیریت نوبت', en: 'Appointment Management', ar: 'إدارة المواعيد' },
        description: {
          fa: 'مشاهده تقویم نوبت‌ها، تغییر زمان نوبت توسط منشی، ثبت نوبت‌های تلفنی و لغو نوبت.',
          en: 'Calendar view for reception, manual appointment creation, rescheduling, and cancellations.',
          ar: 'استعراض جدول المواعيد، إعادة جدولة المواعيد عبر موظفة الاستقبال، إضافة الحجوزات الهاتفية وإلغائها بسلاسة.'
        },
        features: [
          { fa: 'نمای روزانه و هفتگی نوبت‌ها', en: 'Daily & weekly schedule view', ar: 'عرض يومي وأسبوعي منظم لجميع المواعيد' },
          { fa: 'ثبت، ویرایش و ابطال سریع نوبت', en: 'Fast add, edit, and cancel actions', ar: 'إضافة وتعديل وإلغاء سريع لأي حجز' }
        ]
      },
      {
        name: { fa: 'SEO و آنلاین بودن', en: 'SEO & Online Presence', ar: 'الظهور الرقمي وتحسين محركات البحث (SEO)' },
        description: {
          fa: 'بهینه‌سازی مقدماتی برای موتور جستجوی گوگل، نمایه تجاری، و اتصال مستقیم به اینستاگرام سالن.',
          en: 'Search engine optimization for local Google ranking and direct Instagram links.',
          ar: 'تهيئة أولية للظهور في نتائج بحث جوجل المحلية، وربط مباشر بملف الصالون على إنستغرام وتطبيقات المراسلة.'
        },
        features: [
          { fa: 'دیده‌شدن در جستجوهای نام و محله سالن', en: 'Visibility in localized Google searches', ar: 'الظهور في عمليات البحث باسم الصالون والمنطقة' },
          { fa: 'اتصال لینک‌های اینستاگرام و پیام‌رسان‌ها', en: 'Social & messaging platform links', ar: 'ربط مباشر بحساب إنستغرام ومنصات التواصل' }
        ]
      },
      {
        name: { fa: 'پنل مدیریت', en: 'Admin Panel', ar: 'لوحة الإدارة' },
        description: {
          fa: 'مدیریت متون، تصاویر، لیست خدمات، تعرفه‌ها و نوبت‌های رزرو شده در پنلی سبک و امن.',
          en: 'Manage texts, photos, service prices, and registered appointments securely.',
          ar: 'تعديل النصوص والصور وقائمة الخدمات والأسعار ومتابعة الحجوزات المسجلة من لوحة تحكم سريعة وآمنة.'
        },
        features: [
          { fa: 'ویرایش اطلاعات و ساعات کاری سالن', en: 'Update salon hours & content easily', ar: 'تحديث بيانات الصالون وساعات العمل في أي وقت' },
          { fa: 'مشاهده فهرست نوبت‌ها با فیلتر تاریخ', en: 'Filter and inspect booked appointments', ar: 'استعراض قائمة المواعيد مع التصفية حسب التاريخ' }
        ]
      },
      {
        name: { fa: 'استقرار و زیرساخت', en: 'Deployment & Setup', ar: 'الإطلاق والبنية التحتية' },
        description: {
          fa: 'خرید و اتصال دامنه اختصاصی سالن، استقرار اولیه روی سرور ابری پایدار و گواهی امنیتی SSL.',
          en: 'Custom domain connection (.ir / .com), SSL certificate, and cloud hosting initialization.',
          ar: 'ربط النطاق الخاص بالصالون، والإطلاق على خادم سحابي مستقر ومزوّد بشهادة أمان SSL.'
        },
        features: [
          { fa: 'دامنه اختصاصی سالن', en: 'Dedicated salon domain', ar: 'نطاق (دومين) خاص باسم الصالون' },
          { fa: 'سرور امن با مانیتورینگ اولیه', en: 'Secure cloud hosting with uptime checks', ar: 'استضافة سحابية آمنة مع مراقبة الاستقرار' }
        ]
      }
    ]
  },
  {
    id: 'professional',
    number: 2,
    badge: { fa: 'انتخاب اکثر سالن‌ها', en: 'Most Popular', ar: 'الخيار الأكثر شيوعاً' },
    isPopular: true,
    name: {
      fa: 'پلن ۲: حرفه‌ای (Professional)',
      en: 'Plan 2: Professional',
      ar: 'الباقة 2: الاحترافية (Professional)'
    },
    tagline: {
      fa: 'اتوماسیون کامل نوبت‌دهی، پیامک، مدیریت پرسنل و CRM',
      en: 'Complete automation for scheduling, SMS, staff & customer CRM',
      ar: 'أتمتة كاملة للحجوزات، والرسائل النصية، وإدارة فريق العمل وملفات العميلات (CRM)'
    },
    targetAudience: {
      fa: 'سالن‌های پرمشتری با چندین پرسنل و لاین‌های تخصصی که می‌خواهند از تداخل نوبت، کنسلی و خطاهای دستی منشی خلاص شوند.',
      en: 'Busy salons with multiple stylists wanting to eliminate no-shows and reception chaos.',
      ar: 'مصممة للصالونات النشطة ذات الفريق المتعدد والأقسام التخصصية التي ترغب في إنهاء تضارب المواعيد والتغيب وأخطاء التنسيق اليدوي.'
    },
    setupPrice: {
      irr: 60000000,
      usd: 1000,
      formattedFa: '۶۰,۰۰۰,۰۰۰',
      formattedEn: '1,000',
      formattedAr: '1,000'
    },
    monthlyPrice: {
      irr: 8000000,
      usd: 130,
      formattedFa: '۸,۰۰۰,۰۰۰',
      formattedEn: '130',
      formattedAr: '130'
    },
    highlights: [
      { fa: 'تمام قابلیت‌های پلن ۱ (استارتر)', en: 'All features from Plan 1 (Starter)', ar: 'جميع مزايا الباقة 1 (التأسيسية)' },
      { fa: 'مدیریت پرسنل، شیفت‌ها، مرخصی و پورسانت آرایشگران', en: 'Staff roster, shifts, time-offs & commissions', ar: 'إدارة الموظفات، المناوبات، الإجازات وعمولات الخبيرات' },
      { fa: 'رزرو پیشرفته با بیعانه آنلاین و لیست انتظار هوشمند', en: 'Advanced booking with deposits & waitlist', ar: 'حجز متقدم مع تحصيل العربون الإلكتروني وقائمة الانتظار الذكية' },
      { fa: 'CRM مشتریان: پرونده، تاریخچه خدمات و یادداشت خصوصی', en: 'Client CRM: history, formulas, notes & visits', ar: 'نظام CRM للعميلات: ملفات، سجل الزيارات، وصفات الصبغة وملاحظات خاصة' },
      { fa: 'سامانه پیامکی: تایید نوبت، یادآوری قبل از موعد و پیگیری', en: 'Automated SMS: confirmation, reminders & follow-up', ar: 'رسائل نصية تلقائية: تأكيد فوري، تذكير قبل الموعد ومتابعة بعد الزيارة' },
      { fa: 'پکیج‌های خدماتی، کدهای تخفیف و کمپین‌های فصلی', en: 'Service packages, coupons & discount campaigns', ar: 'باقات خدمات مدمجة، أكواد خصم وحملات موسمية' },
      { fa: 'گزارش‌های آماری نوبت‌ها، ریزش مشتریان و درآمد پرسنل', en: 'Performance analytics on no-shows & staff revenue', ar: 'تقارير إحصائية للمواعيد، نسب الإلغاء وإيرادات كل خبيرة' },
      { fa: 'ثبت مالی: بیعانه‌ها، تسویه‌ها و پورسانت پرسنل', en: 'Financial logging: prepayments & commission rates', ar: 'سجل مالي منظم: العربون، التسويات وحساب عمولات الفريق' }
    ],
    modules: [
      {
        name: { fa: 'مدیریت پرسنل و آرایشگران', en: 'Staff & Shift Management', ar: 'إدارة الموظفات والمناوبات' },
        description: {
          fa: 'تعریف تک‌تک آرایشگران و متخصصان، تعیین تخصص‌ها، تقویم کاری، شیفت‌های چرخشی، تعطیلات و زمان‌های عدم دسترسی.',
          en: 'Define each stylist, service specialization, work hours, shifts, leaves, and blockout times.',
          ar: 'إعداد ملف مستقل لكل خبيرة تجميل يشمل تخصصاتها، جدول الدوام، المناوبات، الإجازات وأوقات عدم التفرغ.'
        },
        features: [
          { fa: 'پروفایل و تقویم مجزا برای هر پرسنل', en: 'Individual calendar per staff member', ar: 'ملف وتقويم مستقل لكل موظفة' },
          { fa: 'تنظیم شیفت کاری و زمان استراحت', en: 'Configure shift schedules and breaks', ar: 'ضبط جداول المناوبات وفترات الراحة بدقة' },
          { fa: 'جلوگیری خودکار از نوبت‌دهی در ایام مرخصی', en: 'Automatic blackout on approved time-off', ar: 'إغلاق تلقائي للحجز خلال أيام الإجازات المعتمدة' }
        ]
      },
      {
        name: { fa: 'رزرو پیشرفته و هوشمند', en: 'Advanced Smart Booking', ar: 'الحجز المتقدم والذكي' },
        description: {
          fa: 'محاسبه دقیق مدت زمان هر خدمت برای جلوگیری از تداخل، دریافت بیعانه اینترنتی جهت قطعی‌سازی، و لیست انتظار برای زمان‌های پر.',
          en: 'Automatic service duration buffering, online deposit payments, and automated client waitlists.',
          ar: 'احتساب دقيق لمدة كل خدمة مع فاصل زمني لمنع التضارب، وتحصيل عربون إلكتروني لتأكيد الحجز، وقائمة انتظار ذكية للأوقات الممتلئة.'
        },
        features: [
          { fa: 'اتصال به درگاه پرداخت برای دریافت بیعانه', en: 'Online payment gateway for deposits', ar: 'ربط ببوابة الدفع الإلكتروني لتحصيل العربون' },
          { fa: 'لیست انتظار هوشمند با اطلاع‌رسانی خودکار پیامکی', en: 'Waitlist alerting clients on openings', ar: 'قائمة انتظار تُشعر العميلات تلقائياً فور توفر موعد شاغر' },
          { fa: 'بافر زمانی بین خدمات جهت آماده‌سازی سالن', en: 'Buffer times between back-to-back services', ar: 'فواصل زمنية تلقائية بين الجلسات لتجهيز المحطة' }
        ]
      },
      {
        name: { fa: 'CRM و پرونده مشتریان', en: 'Customer CRM & History', ar: 'إدارة علاقات العميلات (CRM) وسجل الزيارات' },
        description: {
          fa: 'پرونده الکترونیک برای هر مشتری شامل تاریخچه مراجعات، خدمات دریافت شده، رنگ یا فرمول‌های استفاده‌شده، یادداشت‌های آرایشگر، تاریخ آخرین و نوبت بعدی.',
          en: 'Electronic client dossiers with service history, formula notes, last visit date, and scheduled appointments.',
          ar: 'ملف إلكتروني متكامل لكل عميلة يوثق سجل زياراتها، الخدمات السابقة، تركيبات الصبغة وتفضيلاتها، وملاحظات الخبيرات والمواعيد القادمة.'
        },
        features: [
          { fa: 'ثبت جزئیات و ترجیحات خاص مشتری', en: 'Record client preferences & color formulas', ar: 'حفظ تفضيلات العميلة وتركيبات الألوان والعناية' },
          { fa: 'مشاهده چرخه مراجعات و فواصل بین خدمات', en: 'Inspect visit intervals and loyalty patterns', ar: 'تتبع وتيرة الزيارات والفترات الزمنية بين الجلسات' },
          { fa: 'یادداشت‌های خصوصی فقط قابل رویت برای پرسنل', en: 'Private staff notes per customer', ar: 'ملاحظات داخلية خاصة لا يطّلع عليها سوى فريق الصالون' }
        ]
      },
      {
        name: { fa: 'سامانه ارتباط و یادآوری پیامکی (SMS)', en: 'SMS Notifications & Follow-ups', ar: 'منظومة الرسائل النصية والتذكير التلقائي (SMS)' },
        description: {
          fa: 'ارسال خودکار پیامک تایید فوری هنگام رزرو، یادآوری نوبت ۲۴ ساعت و ۲ ساعت قبل برای کاهش کنسلی، پیامک نظرسنجی و کمپین‌های تبریک تولد.',
          en: 'Instant SMS confirmation, dual reminders (24h & 2h before), feedback request, and birthday greetings.',
          ar: 'إرسال فوري لرسالة تأكيد الحجز، وتذكير تلقائي قبل الموعد بـ 24 ساعة وساعتين للحد من التغيب، إلى جانب رسائل التقييم وتهنئة أعياد الميلاد.'
        },
        features: [
          { fa: 'کاهش تا ۶۰٪ در عدم حضور (No-Show) مشتریان', en: 'Reduces salon no-shows by up to 60%', ar: 'خفض حالات التغيب (No-Show) بنسبة تصل إلى 60%' },
          { fa: 'ارسال با خط خدماتی (حتی برای شماره‌های بلک‌لیست)', en: 'Direct delivery through dedicated gateway', ar: 'إرسال مضمون عبر بوابات خدمية تصل حتى للأرقام الحاجبة للإعلانات' },
          { fa: 'کمپین‌های پیامکی برای مشتریانی که مدتی مراجعه نکرده‌اند', en: 'Win-back campaigns for lapsed clients', ar: 'حملات استعادة العميلات اللاتي لم يزرن الصالون منذ فترة' }
        ]
      },
      {
        name: { fa: 'پکیج و تخفیف', en: 'Packages & Discount Campaigns', ar: 'الباقات وعروض الخصم' },
        description: {
          fa: 'تعریف بسته‌های خدماتی ترکیبی (مانند پکیج عروس یا مراقبت مو)، کدهای تخفیف درصدی یا مبلغی با تاریخ انقضا.',
          en: 'Create bundled beauty packages, promo codes with expiration dates, and festive campaigns.',
          ar: 'إنشاء باقات تجميل متكاملة (مثل باقات العرائس أو العناية بالشعر)، وأكواد خصم بنسبة مئوية أو مبلغ ثابت مع صلاحية محددة.'
        },
        features: [
          { fa: 'پکیج‌های ترکیبی لاین‌های زیبایی', en: 'Multi-service bundled promotions', ar: 'عروض مدمجة تجمع عدة خدمات تجميلية' },
          { fa: 'کدهای تخفیف با محدودیت تعداد و تاریخ', en: 'Coupons with usage limits and dates', ar: 'قسائم خصم مقيدة بعدد الاستخدامات وتاريخ الانتهاء' }
        ]
      },
      {
        name: { fa: 'گزارش‌ها و آمار عملکرد', en: 'Reports & Analytics', ar: 'التقارير ومؤشرات الأداء' },
        description: {
          fa: 'تحلیل تعداد نوبت‌های موفق، کنسلی‌ها، پرسنل پردرآمد، ساعات شلوغ سالن، تعداد مشتریان جدید در برابر مشتریان برگشتی.',
          en: 'Detailed metrics on bookings, cancellations, top-earning stylists, and new vs returning guests.',
          ar: 'تحليل شامل للمواعيد المكتملة والإلغاءات، وأكثر الخبيرات تحقيقاً للإيرادات، وساعات الذروة، ونسبة العميلات الجدد مقابل الدائمات.'
        },
        features: [
          { fa: 'گزارش راندمان کاری هر آرایشگر', en: 'Stylist efficiency and volume stats', ar: 'تقارير إنتاجية وكفاءة كل خبيرة تجميل' },
          { fa: 'تحلیل نرخ بازگشت مشتریان', en: 'Customer retention rate metrics', ar: 'قياس دقيق لمعدل عودة العميلات وولائهن' }
        ]
      },
      {
        name: { fa: 'مدیریت مالی و پورسانت پرسنل', en: 'Financials & Commissions', ar: 'الإدارة المالية وعمولات الفريق' },
        description: {
          fa: 'ثبت مبالغ خدمات، مبالغ بیعانه، گزارش پایه درآمد روزانه و ماهانه سالن، و محاسبه پورسانت هر پرسنل بر اساس درصد قرارداد.',
          en: 'Record revenue, deposits, daily turnover, and automatic stylist commission calculations.',
          ar: 'توثيق إيرادات الخدمات ومبالغ العربون، وتقارير الدخل اليومي والشهري، واحتساب تلقائي لعمولة كل موظفة وفق نسبة عقدها.'
        },
        features: [
          { fa: 'محاسبه پورسانت پرسنل با درصدهای متغیر', en: 'Tiered commission calculations', ar: 'حساب العمولات بنسب مرنة ومتدرجة لكل موظفة' },
          { fa: 'گزارش مالی تفکیکی به تفکیک روش پرداخت', en: 'Financial summaries categorized by payment type', ar: 'ملخصات مالية مصنفة حسب وسيلة الدفع' }
        ]
      }
    ]
  },
  {
    id: 'premium',
    number: 3,
    badge: { fa: 'سازمانی و فول‌آپشن', en: 'Enterprise / Total Solution', ar: 'المتكاملة للمراكز والسلاسل' },
    name: {
      fa: 'پلن ۳: جامع و پیشرفته (Premium / Total Solution)',
      en: 'Plan 3: Premium / Total Solution',
      ar: 'الباقة 3: الشاملة والمتقدمة (Premium / Total Solution)'
    },
    tagline: {
      fa: 'سیستم جامع سازمانی، حسابداری، باشگاه وفاداری، انبار و چند شعبه',
      en: 'Enterprise ERP for salon chains, loyalty club, inventory & multi-branch',
      ar: 'منظومة مؤسسية متكاملة تشمل المحاسبة المتقدمة، ونادي الولاء، والمخزون وإدارة الفروع المتعددة'
    },
    targetAudience: {
      fa: 'کلینیک‌های زیبایی، سالن‌های زنجیره‌ای، برندهای نام‌آشنا و مراکز لوکس که نیازمند کنترل انبار، باشگاه مشتریان، گزارش‌های هوش تجاری و شعب متعدد هستند.',
      en: 'Chains, luxury clinics, and premier beauty brands requiring multi-branch control & ERP.',
      ar: 'مصممة لعيادات التجميل وسلاسل الصالونات والمراكز الفاخرة التي تتطلب ضبط المخزون، ونادي الولاء، وتحليلات ذكاء الأعمال وإدارة عدة فروع.'
    },
    setupPrice: {
      irr: 85000000,
      usd: 1400,
      formattedFa: '۸۵,۰۰۰,۰۰۰',
      formattedEn: '1,400',
      formattedAr: '1,400'
    },
    monthlyPrice: {
      irr: 10000000,
      usd: 170,
      formattedFa: '۱۰,۰۰۰,۰۰۰',
      formattedEn: '170',
      formattedAr: '170'
    },
    highlights: [
      { fa: 'تمام قابلیت‌های پلن‌های قبلی (استارتر و حرفه‌ای)', en: 'All features from Starter & Professional', ar: 'جميع مزايا الباقتين التأسيسية والاحترافية' },
      { fa: 'مالی پیشرفته: صندوق، هزینه، درآمد، تسویه و فیش حقوقی', en: 'Advanced finance: cash drawers, expenses & payouts', ar: 'محاسبة متقدمة: الصناديق، المصروفات، صافي الربح وكشوف الرواتب' },
      { fa: 'CRM پیشرفته: دسته‌بندی VIP، وفادار، غیرفعال و تحلیل ارزش', en: 'Advanced CRM: VIP tiers, churn risk & LTV analysis', ar: 'CRM متقدم: تصنيف عميلات VIP، ورصد الخمول وتحليل القيمة الدائمة (LTV)' },
      { fa: 'باشگاه مشتریان و وفاداری: کارت دیجیتال، امتیاز و رفرال', en: 'Loyalty club: digital rewards card & referral bonuses', ar: 'نادي الولاء: بطاقة رقمية، نظام نقاط ومكافآت دعوة الصديقات' },
      { fa: 'انبارداری و مواد مصرفی: کنترل رنگ، اکسیدان، کسر خودکار و هشدار', en: 'Inventory: track consumables, usage & auto alerts', ar: 'إدارة المخزون والمواد الاستهلاكية: خصم تلقائي مع كل خدمة وتنبيهات النفاد' },
      { fa: 'پکیج‌ها و اشتراک جلسه‌ای (لیزر، پوست، تراپی مو)', en: 'Multi-session plans with balance tracking', ar: 'باقات واشتراكات الجلسات المتعددة (الليزر، البشرة، علاج الشعر)' },
      { fa: 'مدیریت یکپارچه چند شعبه با گزارش‌های تفکیکی', en: 'Multi-branch control with unified oversight', ar: 'إدارة مركزية للفروع المتعددة مع تقارير تفصيلية ومجمّعة' },
      { fa: 'امنیت و سطوح دسترسی پیشرفته، مانیتورینگ اختصاصی و بک‌آپ ابری', en: 'Enterprise RBAC, dedicated SLA & daily cloud backup', ar: 'صلاحيات وصول متقدمة، اتفاقية مستوى خدمة (SLA) ونسخ احتياطي يومي' }
    ],
    modules: [
      {
        name: { fa: 'مالی و حسابداری پیشرفته', en: 'Advanced Financial Accounting', ar: 'المحاسبة والإدارة المالية المتقدمة' },
        description: {
          fa: 'مدیریت چند صندوق نقدی و پوز، ثبت هزینه‌های روزانه سالن (اجاره، مواد، قبوض)، فرمول‌های منعطف پورسانت، تسویه‌حساب دوره‌ای پرسنل و صدور فیش.',
          en: 'Multi-till cash management, operational expense tracking, complex commission models, and staff payslips.',
          ar: 'إدارة عدة صناديق نقدية وأجهزة دفع، وتسجيل المصروفات التشغيلية (الإيجار، المواد، الفواتير)، ومعادلات عمولات مرنة وإصدار كشوف التسوية للموظفات.'
        },
        features: [
          { fa: 'محاسبه سود خالص سالن پس از کسر هزینه‌ها و پورسانت', en: 'Net salon profit calculation after expenses', ar: 'احتساب صافي ربح الصالون بعد خصم المصروفات والعمولات' },
          { fa: 'فیش تسویه‌حساب دقیق برای هر پرسنل با ریز فاکتورها', en: 'Detailed itemized payout statements per staff', ar: 'كشف مستحقات مفصّل لكل موظفة مع تفاصيل الفواتير' },
          { fa: 'گزارش سود و زیان (P&L) دوره‌ای سالن', en: 'Periodic Profit & Loss statements', ar: 'قوائم الأرباح والخسائر الدورية (P&L)' }
        ]
      },
      {
        name: { fa: 'CRM پیشرفته و سگمنتیشن مشتریان', en: 'Advanced CRM & Segmentation', ar: 'تصنيف العميلات الذكي و CRM المتقدم' },
        description: {
          fa: 'گروه‌بندی هوشمند مشتریان به دسته‌های مشتریان VIP، پردرآمد، منظم، وفادار، مشتریان جدید و مشتریان غیرفعال (خاموش)، با تحلیل ارزش طول عمر (LTV).',
          en: 'Automated client clustering (VIP, regulars, at-risk, churned) with predictive Lifetime Value metrics.',
          ar: 'تصنيف تلقائي للعميلات إلى فئات (VIP، دائمات، جدد، غير نشطات أو معرضات للانقطاع) مع قياس القيمة الدائمة لكل عميلة (LTV).'
        },
        features: [
          { fa: 'شناسایی خودکار مشتریان در معرض ریزش', en: 'Automated churn risk detection', ar: 'رصد تلقائي للعميلات المعرضات للانقطاع لإعادة استهدافهن' },
          { fa: 'تحلیل سبد خرید و خدمات مکمل هر مشتری', en: 'Cross-sell and beauty basket analysis', ar: 'تحليل سلة الخدمات واقتراح الخدمات المكملة المناسبة' }
        ]
      },
      {
        name: { fa: 'باشگاه مشتریان و وفاداری (Loyalty Club)', en: 'Loyalty Club & Referral Rewards', ar: 'نادي الولاء ومكافآت الإحالة' },
        description: {
          fa: 'کارت وفاداری دیجیتال، اعطای امتیاز به ازای هر خرید، تبدیل امتیاز به تخفیف در مراجعات بعدی، و سیستم معرفی دوستان (Referral) با هدایای دوطرفه.',
          en: 'Digital loyalty cards, purchase points redemption, and viral friend referral rewards.',
          ar: 'بطاقة ولاء رقمية تمنح نقاطاً مع كل زيارة يمكن استبدالها بخصومات، إضافةً إلى برنامج دعوة الصديقات بمزايا ومكافآت للطرفين.'
        },
        features: [
          { fa: 'امتیازدهی خودکار به ازای هر سفارش', en: 'Automated points per transaction', ar: 'احتساب تلقائي للنقاط مع كل فاتورة' },
          { fa: 'لینک اختصاصی دعوت دوستان با پاداش خودکار', en: 'Personal referral links with bonuses', ar: 'رابط إحالة خاص لكل عميلة مع مكافأة فورية تلقائية' }
        ]
      },
      {
        name: { fa: 'انبارداری و کنترل مواد مصرفی', en: 'Inventory & Consumables Tracking', ar: 'إدارة المخزون والمواد الاستهلاكية' },
        description: {
          fa: 'تعریف انبار مواد اولیه و محصولات مصرفی (تیوب رنگ، دکلره، مواد احیا و کراتین، مواد مراقبت پوست)، کسر خودکار با هر خدمت و هشدار اتمام موجودی.',
          en: 'Track supplies (hair dyes, keratins, skincare products), auto-deduct per service, and low-stock alerts.',
          ar: 'جرد ومتابعة المستحضرات والمواد الاستهلاكية (الصبغات، الكيراتين، منتجات العناية بالبشرة)، مع خصم تلقائي عند تنفيذ كل خدمة وتنبيهات عند انخفاض المخزون.'
        },
        features: [
          { fa: 'فرمول مصرف مواد به ازای هر خدمت', en: 'Recipe-based material usage per service', ar: 'ربط معدل استهلاك المواد الخام بكل خدمة تلقائياً' },
          { fa: 'هشدار پیامکی و سیستمی به مدیر هنگام کمبود موجودی', en: 'Immediate low inventory notifications', ar: 'تنبيهات فورية للإدارة عند اقتراب نفاد أي صنف' }
        ]
      },
      {
        name: { fa: 'پکیج‌ها و اشتراک جلسه‌ای', en: 'Multi-Session Service Subscriptions', ar: 'باقات واشتراكات الجلسات المتعددة' },
        description: {
          fa: 'مدیریت خدماتی که نیاز به چندین جلسه دارند (مانند لیزر، فیشیال، کراتینه و ماساژ)، کسر خودکار تعداد جلسات مصرف‌شده و ارسال پیامک وضعیت جلسات باقیمانده به مشتری.',
          en: 'Package subscriptions for multi-visit treatments (laser, facials) with remaining session trackers.',
          ar: 'إدارة البرامج التي تتطلب عدة جلسات (الليزر، تنظيف البشرة، معالجات الشعر)، مع خصم تلقائي لكل جلسة وإشعار العميلة برصيد جلساتها المتبقية.'
        },
        features: [
          { fa: 'کیف جلسات اختصاصی برای هر مشتری', en: 'Session balance wallet per client', ar: 'محفظة رصيد جلسات مخصصة في ملف كل عميلة' },
          { fa: 'پیامک خودکار پس از هر جلسه با اعلام باقیمانده', en: 'SMS alert of remaining sessions after each visit', ar: 'رسالة تلقائية بعد كل جلسة توضح عدد الجلسات المتبقية' }
        ]
      },
      {
        name: { fa: 'مدیریت چند شعبه (Multi-Branch)', en: 'Multi-Branch Management', ar: 'إدارة الفروع المتعددة (Multi-Branch)' },
        description: {
          fa: 'مدیریت متمرکز شعب مختلف سالن یا کلینیک در شهرهای گوناگون، انتخاب شعبه توسط مشتری هنگام رزرو، و گزارش‌های آماری تفکیکی و تجمیعی برای مدیر ارشد.',
          en: 'Centralized control for salon chains with branch selector on booking and consolidated headquarter BI.',
          ar: 'تحكم مركزي بجميع فروع الصالون أو العيادة، مع إمكانية اختيار العميلة للفرع الأقرب عند الحجز، ولوحة تقارير مجمّعة وتفصيلية للإدارة العليا.'
        },
        features: [
          { fa: 'داشبورد تجمیعی مدیر کل برای مقایسه شعب', en: 'HQ comparison dashboard across branches', ar: 'لوحة تحكم قيادية لمقارنة أداء جميع الفروع' },
          { fa: 'جداسازی حسابداری، پرسنل و نوبت‌های هر شعبه', en: 'Segregated branch ledger, staff, and schedules', ar: 'فصل كامل للحسابات والموظفات والمواعيد الخاصة بكل فرع' }
        ]
      },
      {
        name: { fa: 'سطوح دسترسی و امنیت سازمانی', en: 'Role-Based Access & Enterprise Security', ar: 'الصلاحيات المتقدمة والأمان المؤسسي' },
        description: {
          fa: 'تعریف نقش‌های کاربری با اختیارات محدود (مدیر ارشد، مدیر شعبه، منشی، حسابدار، آرایشگر)، لاگ کامل فعالیت‌ها، مانیتورینگ اختصاصی، بک‌آپ روزانه ابری و توافق SLA پشتیبانی.',
          en: 'Granular permissions (CEO, Branch Manager, Receptionist, Stylist), audit trail, daily backups, and SLA.',
          ar: 'تحديد صلاحيات دقيقة لكل دور (الإدارة العليا، مديرة الفرع، الاستقبال، المحاسبة، الخبيرات)، مع سجل تدقيق للعمليات ونسخ احتياطي يومي وضمان مستوى خدمة (SLA).'
        },
        features: [
          { fa: 'عدم دسترسی پرسنل به شماره تماس یا اطلاعات محرمانه مشتریان', en: 'Data privacy shields masking client phones from staff', ar: 'حماية خصوصية بيانات العميلات وإخفاء أرقام الهواتف عن الموظفات' },
          { fa: 'بک‌آپ خودکار و بازیابی اضطراری بدون وقفه', en: 'Redundant cloud backups with instant restore', ar: 'نسخ احتياطي سحابي يومي واستعادة سريعة دون توقف' }
        ]
      },
      {
        name: { fa: 'گزارش‌های پیشرفته و هوش تجاری (BI)', en: 'Advanced Business Intelligence', ar: 'التحليلات المتقدمة وذكاء الأعمال (BI)' },
        description: {
          fa: 'تحلیل روند درآمدی، سودآورترین لاین‌های خدماتی سالن، نرخ بازگشت مشتریان (Retention Rate)، سنجش اثربخشی کمپین‌ها و پیش‌بینی تقاضای فصلی.',
          en: 'Actionable BI on highest-margin services, customer retention graphs, and seasonal revenue forecasting.',
          ar: 'رؤى تحليلية متقدمة حول مسار الإيرادات، والخدمات الأعلى ربحية، ومعدل الاحتفاظ بالعميلات، وقياس عائد الحملات وتوقع الطلب الموسمي.'
        },
        features: [
          { fa: 'نمودارهای تعاملی درآمد و رشد سالانه', en: 'Interactive charts for yearly growth', ar: 'رسوم بيانية تفاعلية للنمو الشهري والسنوي' },
          { fa: 'شناسایی لاین‌های پرهزینه یا کم‌بازده سالن', en: 'Identify high-cost vs high-profit beauty lines', ar: 'تحديد الأقسام الأعلى ربحية والأقسام ذات التكلفة المرتفعة' }
        ]
      }
    ]
  }
];

export const comparisonMatrix: MatrixRow[] = [
  // Website & Digital Presence
  {
    category: { fa: 'وبسایت و پرزنت دیجیتال', en: 'Website & Digital Showcase', ar: 'الموقع والحضور الرقمي' },
    feature: {
      fa: 'صفحه اختصاصی سالن با ویترین خدمات، عکس‌ها و بیوگرافی',
      en: 'Custom branded showcase page with gallery & staff bios',
      ar: 'موقع مخصص بهوية الصالون مع قائمة الخدمات والمعرض وفريق العمل'
    },
    starter: true,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'وبسایت و پرزنت دیجیتال', en: 'Website & Digital Showcase', ar: 'الموقع والحضور الرقمي' },
    feature: {
      fa: 'دامنه اختصاصی (.ir / .com) و میزبانی ابری امن SSL',
      en: 'Custom domain and dedicated cloud hosting with SSL',
      ar: 'نطاق (دومين) خاص واستضافة سحابية آمنة بشهادة SSL'
    },
    starter: true,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'وبسایت و پرزنت دیجیتال', en: 'Website & Digital Showcase', ar: 'الموقع والحضور الرقمي' },
    feature: {
      fa: 'سئو محلی و تکنیکال برای دیده‌شدن در رتبه‌های بالای گوگل',
      en: 'Local & technical SEO for high Google search ranking',
      ar: 'تحسين محركات البحث المحلي والتقني لتصدّر نتائج جوجل'
    },
    starter: { fa: 'پایه (نام سالن)', en: 'پایه (نام سالن)', ar: 'أساسي (اسم الصالون)' },
    professional: { fa: 'پیشرفته (خدمات و محله)', en: 'پیشرفته (خدمات و محله)', ar: 'متقدم (الخدمات والمنطقة)' },
    premium: { fa: 'جامع (تمام لاین‌ها و کلمات کلیدی رقابتی)', en: 'جامع (تمام لاین‌ها و کلمات کلیدی رقابتی)', ar: 'شامل (جميع الأقسام والكلمات التنافسية)' },
  },

  // Appointments & Booking
  {
    category: { fa: 'نوبت‌دهی و تقویم', en: 'Appointments & Scheduling', ar: 'الحجوزات والتقويم' },
    feature: {
      fa: 'رزرو آنلاین ۲۴ ساعته با انتخاب خدمات و زمان خالی',
      en: '24/7 online booking with real-time slot selection',
      ar: 'حجز إلكتروني على مدار الساعة مع اختيار الخدمة والوقت المتاح'
    },
    starter: true,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'نوبت‌دهی و تقویم', en: 'Appointments & Scheduling', ar: 'الحجوزات والتقويم' },
    feature: {
      fa: 'مدیریت زمان هر خدمت و بافر برای جلوگیری از تداخل نوبت',
      en: 'Service duration & buffer times preventing double booking',
      ar: 'إدارة مدة كل خدمة والفواصل الزمنية لمنع تضارب المواعيد'
    },
    starter: { fa: 'دستی', en: 'دستی', ar: 'يدوي' },
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'نوبت‌دهی و تقویم', en: 'Appointments & Scheduling', ar: 'الحجوزات والتقويم' },
    feature: {
      fa: 'دریافت آنلاین بیعانه جهت تضمین حضور مشتری',
      en: 'Online deposit payments to secure bookings',
      ar: 'تحصيل العربون إلكترونياً لضمان التزام العميلة بالموعد'
    },
    starter: false,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'نوبت‌دهی و تقویم', en: 'Appointments & Scheduling', ar: 'الحجوزات والتقويم' },
    feature: {
      fa: 'لیست انتظار خودکار در روزهای پر و ساعات شلوغ',
      en: 'Automated waitlist for fully-booked days',
      ar: 'قائمة انتظار تلقائية لأيام الذروة والأوقات الممتلئة'
    },
    starter: false,
    professional: true,
    premium: true,
  },

  // Staff & Shifts
  {
    category: { fa: 'مدیریت پرسنل و شیفت‌ها', en: 'Staff & Shift Management', ar: 'إدارة الموظفات والمناوبات' },
    feature: {
      fa: 'تعریف آرایشگران با تخصص‌ها و تقویم کاری اختصاصی',
      en: 'Stylist profiles with custom schedules',
      ar: 'ملفات الخبيرات بالتخصصات وتقويم دوام مستقل لكل موظفة'
    },
    starter: { fa: 'تا ۳ پرسنل', en: 'تا ۳ پرسنل', ar: 'حتى 3 موظفات' },
    professional: { fa: 'نامحدود', en: 'نامحدود', ar: 'غير محدود' },
    premium: { fa: 'نامحدود با دسترسی مجزا', en: 'نامحدود با دسترسی مجزا', ar: 'غير محدود بصلاحيات مستقلة' },
  },
  {
    category: { fa: 'مدیریت پرسنل و شیفت‌ها', en: 'Staff & Shift Management', ar: 'إدارة الموظفات والمناوبات' },
    feature: {
      fa: 'ثبت شیفت‌های چرخشی، تعطیلات و مرخصی‌ها',
      en: 'Rotating shifts, days off & blackout dates',
      ar: 'تنظيم المناوبات وأيام العطل والإجازات'
    },
    starter: false,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'مدیریت پرسنل و شیفت‌ها', en: 'Staff & Shift Management', ar: 'إدارة الموظفات والمناوبات' },
    feature: {
      fa: 'محاسبه خودکار پورسانت بر اساس درصد توافقی هر پرسنل',
      en: 'Automated tiered commission calculations',
      ar: 'حساب تلقائي للعمولات وفق النسبة المتفق عليها لكل موظفة'
    },
    starter: false,
    professional: { fa: 'پایه', en: 'پایه', ar: 'أساسي' },
    premium: { fa: 'پیشرفته با فیش حقوقی', en: 'پیشرفته با فیش حقوقی', ar: 'متقدم مع كشف مستحقات' },
  },

  // Customer Management & SMS
  {
    category: { fa: 'ارتباط با مشتری (CRM) و پیامک', en: 'Customer CRM & SMS', ar: 'إدارة العميلات (CRM) والرسائل' },
    feature: {
      fa: 'پرونده الکترونیکی، تاریخچه مراجعات و فرمول رنگ مو',
      en: 'Electronic client cards with treatment notes & hair formulas',
      ar: 'ملف إلكتروني للعميلة وسجل الزيارات وتركيبات الصبغة'
    },
    starter: { fa: 'لیست ساده', en: 'لیست ساده', ar: 'قائمة أساسية' },
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'ارتباط با مشتری (CRM) و پیامک', en: 'Customer CRM & SMS', ar: 'إدارة العميلات (CRM) والرسائل' },
    feature: {
      fa: 'ارسال پیامک تایید آنی و ۲ مرحله یادآوری قبل از نوبت',
      en: 'Instant booking SMS & 2-stage reminder prior to visit',
      ar: 'رسالة تأكيد فورية وتذكير تلقائي على مرحلتين قبل الموعد'
    },
    starter: false,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'ارتباط با مشتری (CRM) و پیامک', en: 'Customer CRM & SMS', ar: 'إدارة العميلات (CRM) والرسائل' },
    feature: {
      fa: 'دسته‌بندی هوشمند مشتریان (VIP، وفادار، غیرفعال و در معرض ریزش)',
      en: 'AI Customer segmentation (VIP, Regulars, Churn risk)',
      ar: 'تصنيف ذكي للعميلات (VIP، دائمات، غير نشطات ومعرضات للانقطاع)'
    },
    starter: false,
    professional: false,
    premium: true,
  },
  {
    category: { fa: 'ارتباط با مشتری (CRM) و پیامک', en: 'Customer CRM & SMS', ar: 'إدارة العميلات (CRM) والرسائل' },
    feature: {
      fa: 'باشگاه مشتریان، کارت وفاداری دیجیتال و رفرال دوستان',
      en: 'Digital loyalty club, points system & referral gifts',
      ar: 'نادي الولاء والبطاقة الرقمية ونظام النقاط ودعوة الصديقات'
    },
    starter: false,
    professional: false,
    premium: true,
  },

  // Packages & Multi-session
  {
    category: { fa: 'پکیج‌ها و خدمات جلسه‌ای', en: 'Packages & Multi-Session Treatments', ar: 'الباقات والجلسات المتعددة' },
    feature: {
      fa: 'پکیج‌های تخفیفی و کدهای تبلیغاتی فصلی',
      en: 'Discount packages & seasonal promo vouchers',
      ar: 'باقات العروض وأكواد الخصم الترويجية والموسمية'
    },
    starter: false,
    professional: true,
    premium: true,
  },
  {
    category: { fa: 'پکیج‌ها و خدمات جلسه‌ای', en: 'Packages & Multi-Session Treatments', ar: 'الباقات والجلسات المتعددة' },
    feature: {
      fa: 'پکیج‌های چند جلسه‌ای (لیزر، فیشیال، احیا) با رهگیری جلسات',
      en: 'Multi-session tracking with automated remaining alerts',
      ar: 'باقات الجلسات المتعددة (الليزر، البشرة، معالجة الشعر) مع تتبع الرصيد'
    },
    starter: false,
    professional: false,
    premium: true,
  },

  // Finance & Inventory
  {
    category: { fa: 'مالی، انبار و گزارش‌گیری', en: 'Finance, Stock & Analytics', ar: 'المالية والمخزون والتقارير' },
    feature: {
      fa: 'گزارش‌های آماری نوبت‌ها، کنسلی‌ها و درآمد روزانه',
      en: 'Statistical reports on appointments & revenue',
      ar: 'تقارير إحصائية للمواعيد والإلغاءات والإيرادات اليومية'
    },
    starter: { fa: 'پایه', en: 'پایه', ar: 'أساسي' },
    professional: { fa: 'کامل', en: 'کامل', ar: 'متكامل' },
    premium: { fa: 'پیشرفته (هوش تجاری BI)', en: 'پیشرفته (هوش تجاری BI)', ar: 'متقدم (ذكاء الأعمال BI)' },
  },
  {
    category: { fa: 'مالی، انبار و گزارش‌گیری', en: 'Finance, Stock & Analytics', ar: 'المالية والمخزون والتقارير' },
    feature: {
      fa: 'مدیریت هزینه‌های سالن، چند صندوق و محاسبه سود خالص',
      en: 'Expense ledger, multi-tills & net margin tracking',
      ar: 'إدارة مصروفات الصالون وتعدد الصناديق واحتساب صافي الربح'
    },
    starter: false,
    professional: false,
    premium: true,
  },
  {
    category: { fa: 'مالی، انبار و گزارش‌گیری', en: 'Finance, Stock & Analytics', ar: 'المالية والمخزون والتقارير' },
    feature: {
      fa: 'انبارداری، کنترل مواد مصرفی سالن و کسر خودکار با هر خدمت',
      en: 'Supply inventory with auto-deduct per beauty service',
      ar: 'إدارة المخزون وضبط المواد الاستهلاكية مع الخصم التلقائي لكل خدمة'
    },
    starter: false,
    professional: false,
    premium: true,
  },

  // Scaling & Security
  {
    category: { fa: 'مقیاس‌پذیری، امنیت و پشتیبانی', en: 'Scalability, Security & Support', ar: 'التوسع والأمان والدعم الفني' },
    feature: {
      fa: 'مدیریت چندین شعبه در پنل متمرکز',
      en: 'Multi-branch centralized management',
      ar: 'إدارة الفروع المتعددة من لوحة تحكم مركزية واحدة'
    },
    starter: false,
    professional: false,
    premium: true,
  },
  {
    category: { fa: 'مقیاس‌پذیری، امنیت و پشتیبانی', en: 'Scalability, Security & Support', ar: 'التوسع والأمان والدعم الفني' },
    feature: {
      fa: 'سطوح دسترسی امنیتی مجزا (منشی، پرسنل، حسابدار، مدیر)',
      en: 'Role-based access security (masking private numbers)',
      ar: 'صلاحيات وصول متعددة (الاستقبال، الموظفات، المحاسبة، الإدارة)'
    },
    starter: { fa: 'تک کاربر', en: 'تک کاربر', ar: 'مستخدم واحد' },
    professional: { fa: '۲ سطح دسترسی', en: '۲ سطح دسترسی', ar: 'مستويان للصلاحيات' },
    premium: { fa: 'چندسطحی نامحدود', en: 'چندسطحی نامحدود', ar: 'صلاحيات متعددة غير محدودة' },
  },
  {
    category: { fa: 'مقیاس‌پذیری، امنیت و پشتیبانی', en: 'Scalability, Security & Support', ar: 'التوسع والأمان والدعم الفني' },
    feature: {
      fa: 'پشتیبانی فنی اختصاصی، مانیتورینگ ۲۴/۷ و بک‌آپ ابری',
      en: 'Dedicated technical SLA, 24/7 monitoring & daily cloud backup',
      ar: 'دعم فني مخصص، مراقبة 24/7 ونسخ احتياطي سحابي يومي'
    },
    starter: { fa: 'استاندارد', en: 'استاندارد', ar: 'قياسي' },
    professional: { fa: 'اولویت‌دار', en: 'اولویت‌دار', ar: 'بأولوية متقدمة' },
    premium: { fa: 'VIP ویژه با مدیر حساب اختصاصی', en: 'VIP ویژه با مدیر حساب اختصاصی', ar: 'دعم VIP مع مدير حساب مخصص' },
  },
];

export const salonAddons = [
  {
    title: {
      fa: 'عکاسی و تولید محتوای پرسنلی و سالن',
      en: 'Professional Salon Photography & Content',
      ar: 'التصوير الاحترافي وإنتاج محتوى الصالون'
    },
    desc: {
      fa: 'اعزام تیم عکاسی صنعتی و فیلمبرداری برای ثبت عکس‌های ژورنالی از محیط سالن، نمونه کارهای آرایشگران و تهیه ویدیوی معرفی.',
      en: 'High-end studio photography & reel production of your salon space and stylist work.',
      ar: 'جلسات تصوير فوتوغرافي وفيديو احترافي لمساحة الصالون وأعمال الخبيرات لإبراز هوية مركزك بأعلى مستوى بصري.'
    },
    tag: { fa: 'سفارشی', en: 'Custom', ar: 'مخصص' }
  },
  {
    title: {
      fa: 'ارسال پیامک با نام تجاری سالن (Sender ID)',
      en: 'Custom Branded SMS Sender ID',
      ar: 'إرسال الرسائل النصية باسم الصالون (Sender ID)'
    },
    desc: {
      fa: 'ارسال تمام پیامک‌های نوبت و یادآوری با نام مستقیم برند سالن شما به جای شماره‌های عمومی اپراتور.',
      en: 'Send all booking alerts directly with your salon brand name instead of generic numbers.',
      ar: 'وصول جميع رسائل التأكيد والتذكير باسم علامة صالونك التجارية مباشرة بدلاً من الأرقام العامة.'
    },
    tag: { fa: 'پرطرفدار', en: 'Popular', ar: 'الأكثر طلباً' }
  },
  {
    title: {
      fa: 'آموزش حضوری و استقرار در محل سالن',
      en: 'On-site Salon Staff Training & Onboarding',
      ar: 'تدريب الفريق وتهيئة النظام في مقر الصالون'
    },
    desc: {
      fa: 'حضور کارشناس فنی در محل سالن جهت آموزش کاربری منشی، مدیران و پرسنل و انتقال فایل‌های نوبت‌های قبلی.',
      en: 'Hands-on in-person onboarding for your receptionists, managers, and staff.',
      ar: 'تدريب عملي لموظفات الاستقبال والإدارة والفريق، مع نقل بيانات المواعيد والعميلات السابقة بسلاسة.'
    },
    tag: { fa: 'پشتیبانی VIP', en: 'VIP Support', ar: 'دعم VIP' }
  },
  {
    title: {
      fa: 'اتصال به سیستم تلفنی ابری و کال‌سنتر (VoIP)',
      en: 'Cloud VoIP & Call Center Integration',
      ar: 'الربط بنظام الهاتف السحابي ومركز الاتصال (VoIP)'
    },
    desc: {
      fa: 'هوشمندسازی تماس‌های سالن، پاپ‌آپ پرونده مشتری هنگام تماس منشی، و صف انتظار تلفنی.',
      en: 'Smart salon telephony with automatic client popups upon incoming calls.',
      ar: 'إدارة ذكية لمكالمات الصالون مع ظهور ملف العميلة تلقائياً على شاشة الاستقبال فور الاتصال وتنظيم صف الانتظار.'
    },
    tag: { fa: 'پیشرفته', en: 'Advanced', ar: 'متقدم' }
  }
];

export const salonFaq = [
  {
    q: {
      fa: 'چرا علاوه بر هزینه راه‌اندازی، اشتراک ماهانه دریافت می‌شود؟',
      en: 'Why is there a monthly subscription in addition to the setup fee?',
      ar: 'لماذا يوجد اشتراك شهري إلى جانب رسوم التأسيس الأولية؟'
    },
    a: {
      fa: 'هزینه راه‌اندازی شامل طراحی اختصاصی، برنامه‌نویسی، پیکربندی سرور و شخصی‌سازی ماژول‌ها برای سالن شماست. اشتراک ماهانه تمام هزینه‌های مداوم را پوشش می‌دهد: سرور ابری پرسرعت، بسته‌های شارژ پیامک خدماتی، مانیتورینگ ۲۴ ساعته جهت جلوگیری از قطعی، به‌روزرسانی‌های امنیتی و پشتیبانی فنی مستقیم تا سالن شما هیچ‌گاه با وقفه مواجه نشود.',
      en: 'The setup fee covers turnkey custom configuration, domain connection, and data modeling. The monthly subscription covers ongoing cloud hosting, high-throughput SMS credit, 24/7 uptime monitoring, security patches, and direct developer support.',
      ar: 'تغطي رسوم التأسيس التصميم المخصص، وإعداد الوحدات البرمجية، وربط النطاق وتهيئة النظام ليتناسب مع خدمات صالونك. أما الاشتراك الشهري فيشمل التكاليف التشغيلية المستمرة: الاستضافة السحابية فائقة السرعة، وباقات الرسائل النصية الخدمية، والمراقبة على مدار الساعة (24/7)، والتحديثات الأمنية والدعم الفني المباشر لضمان استمرار العمل دون أي انقطاع.'
    }
  },
  {
    q: {
      fa: 'آیا برای کار با این سیستم، پرسنل سالن نیاز به دانش فنی خاصی دارند؟',
      en: 'Does our salon staff need technical expertise to operate the system?',
      ar: 'هل يحتاج فريق الصالون إلى خبرة تقنية مسبقة لاستخدام النظام؟'
    },
    a: {
      fa: 'خیر، رابط کاربری این سامانه بر اساس ساده‌ترین استانداردهای تجربه کاربری (UX) طراحی شده است. منشی و پرسنل شما ظرف کمتر از ۳۰ دقیقه کار با تقویم، ثبت نوبت و پرونده مشتریان را فرا می‌گیرند. علاوه بر این، ویدیوهای آموزشی گام‌به‌گام و پشتیبانی در دسترس شماست.',
      en: 'Not at all. The interface is engineered for maximum simplicity and zero learning curve. Stylists and receptionists master appointment entries and client cards within 30 minutes.',
      ar: 'إطلاقاً؛ فقد صُممت واجهة المنظومة وفق أحدث معايير البساطة وسهولة الاستخدام (UX). يمكن لموظفات الاستقبال والفريق إتقان إدارة التقويم وتسجيل المواعيد وملفات العميلات في أقل من 30 دقيقة، مع توفر شروحات مصوّرة ودعم فني مستمر.'
    }
  },
  {
    q: {
      fa: 'آیا پیامک‌های یادآوری برای شماره‌هایی که پیامک تبلیغاتی‌شان بسته است ارسال می‌شود؟',
      en: 'Do reminder SMS get delivered to clients who blocked promotional messages?',
      ar: 'هل تصل رسائل التذكير للعميلات اللاتي قمن بحظر الرسائل الإعلانية؟'
    },
    a: {
      fa: 'بله، صد درصد. تمامی پیامک‌های نوبت، تایید و یادآوری از طریق خطوط خدماتی بدون فیلتر ارسال می‌شوند و تمام مشتریان، حتی کسانی که پیامک‌های تبلیغاتی را مسدود کرده‌اند، پیامک‌ها را فوراً دریافت خواهند کرد.',
      en: 'Yes. All operational confirmations and reminder alerts are routed through verified transactional gateways, ensuring 100% delivery even to DND-blocked numbers.',
      ar: 'نعم، بنسبة 100%. تُرسل جميع رسائل تأكيد المواعيد والتذكير عبر بوابات خدمية معتمدة (Transactional)، ما يضمن وصولها الفوري لجميع العميلات حتى في حال تفعيل حظر الرسائل الترويجية.'
    }
  },
  {
    q: {
      fa: 'فرآیند راه‌اندازی سیستم برای سالن چقدر زمان می‌برد؟',
      en: 'How long does the setup and deployment process take?',
      ar: 'كم تستغرق عملية تأسيس النظام وإطلاقه للصالون؟'
    },
    a: {
      fa: 'برای پلن استارتر بین ۳ تا ۵ روز کاری، برای پلن حرفه‌ای ۵ تا ۷ روز کاری، و برای پلن جامع سازمانی بین ۱۰ تا ۱۴ روز کاری زمان نیاز است تا تمام تنظیمات، دامنه، درگاه پرداخت و لاین‌های خدمات به طور کامل مستقر شوند.',
      en: 'Starter plans deploy in 3-5 business days; Professional plans in 5-7 business days; and Enterprise plans in 10-14 business days including full data onboarding and payment gateway setups.',
      ar: 'تستغرق الباقة التأسيسية من 3 إلى 5 أيام عمل، والباقة الاحترافية من 5 إلى 7 أيام عمل، بينما تتراوح مدة إطلاق الباقة الشاملة بين 10 إلى 14 يوم عمل شاملةً تهيئة الأقسام وربط بوابة الدفع ونقل البيانات بالكامل.'
    }
  }
];
