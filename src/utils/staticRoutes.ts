export interface StaticRouteConfig {
  /** Output directory path relative to dist/, e.g. 'ar', 'ar/pricing', 'pricing' */
  routeDir: string;
  lang: 'fa' | 'ar';
  dir: 'rtl' | 'ltr';
  locale: string;
  siteName: string;
  imageAlt: string;
  canonicalUrl: string;
  alternates: { fa: string; ar: string; xDefault: string };
  title: string;
  description: string;
  keywords: string;
  jsonLd: Record<string, unknown>;
  noscriptHtml: string;
}

const ARABIC_WHATSAPP_NUMBER = '+989197970536';
const ARABIC_WHATSAPP_URL = 'https://wa.me/989197970536';
const IRAN_PHONE_NUMBER = '+989964222821';
const STUDIO_EMAIL = 'hello@vibia.ir';
const OG_IMAGE_URL = 'https://iili.io/CtlSCaS.jpg';

export const STATIC_ROUTE_CONFIGS: StaticRouteConfig[] = [
  {
    routeDir: 'ar',
    lang: 'ar',
    dir: 'rtl',
    locale: 'ar_AE',
    siteName: 'وكالة فيبيا | VIBIA Agency',
    imageAlt: 'فيبيا (VIBIA) | هندسة العلامات التجارية، تطوير البرمجيات والنمو الرقمي',
    canonicalUrl: 'https://vibia.ir/ar',
    alternates: {
      fa: 'https://vibia.ir/',
      ar: 'https://vibia.ir/ar',
      xDefault: 'https://vibia.ir/',
    },
    title: 'فيبيا (VIBIA) | هندسة العلامات التجارية، تطوير البرمجيات والنمو الرقمي',
    description:
      'في فيبيا، نوحّد تصميم المنتجات، تطوير البرمجيات المخصصة، العلاقات العامة الاستراتيجية، والتسويق القائم على الأداء ضمن شريك تنفيذي واحد—لتعظيم سرعة الإنجاز، اتساق العلامة التجارية، والعائد على الاستثمار (ROI).',
    keywords:
      'فيبيا, وكالة فيبيا, هندسة العلامات التجارية, الهوية البصرية, تصميم المنتجات, أنظمة التصميم, تطوير الويب, البرمجيات المخصصة, العلاقات العامة, الاتصال الاستراتيجي, التسويق الرقمي, SEO, منصة صالونات التجميل, VIBIA',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'فيبيا | VIBIA',
      alternateName: ['وكالة فيبيا', 'VIBIA Agency'],
      image: OG_IMAGE_URL,
      '@id': 'https://vibia.ir/ar',
      url: 'https://vibia.ir/ar',
      telephone: ARABIC_WHATSAPP_NUMBER,
      email: STUDIO_EMAIL,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: ARABIC_WHATSAPP_NUMBER,
        url: ARABIC_WHATSAPP_URL,
        availableLanguage: ['ar', 'en'],
      },
      description:
        'فيبيا شريكك الاستراتيجي في نقطة التقاء التصميم، التقنية ونمو الأعمال؛ نوحّد تصميم المنتجات، تطوير البرمجيات المخصصة، العلاقات العامة الاستراتيجية، والتسويق القائم على الأداء، إلى جانب منصة إدارة صالونات التجميل.',
      inLanguage: 'ar',
      knowsLanguage: ['ar', 'en', 'fa'],
      priceRange: '$$',
      areaServed: ['Oman', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'خدمات وكالة فيبيا',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'الهوية البصرية وتصميم المنتجات',
              description:
                'صناعة التميز في السوق وتصميم تجارب رقمية عالية الموثوقية تعزز اعتماد المنتج وولاء العملاء عبر أنظمة التصميم (Design Systems) وواجهات UI/UX.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'تطوير الويب والبرمجيات المخصصة',
              description:
                'بناء منصات قابلة للتوسع، تطبيقات ويب، وأنظمة تشغيلية مصممة خصيصاً وفق نموذج عملك.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'العلاقات العامة والاتصال الاستراتيجي',
              description:
                'توجيه الصورة الذهنية، تعزيز الحضور الإعلامي المؤثر، وحماية سمعة العلامة التجارية في مختلف الظروف.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'التسويق الرقمي والنمو القائم على البيانات',
              description:
                'بناء محركات استحواذ عملاء مدعومة بالبيانات عبر تحسين محركات البحث (SEO) والحملات الموجهة لتعظيم العائد.',
            },
          },
          {
            '@type': 'Offer',
            url: 'https://vibia.ir/ar/pricing',
            itemOffered: {
              '@type': 'Service',
              name: 'منصة إدارة صالونات التجميل',
              description:
                'نظام متكامل لصالونات التجميل يشمل الحجز الإلكتروني على مدار الساعة، والتذكير التلقائي، وإدارة الموظفات، وملفات العميلات (CRM)، وإدارة المخزون والفروع.',
            },
          },
        ],
      },
    },
    noscriptHtml: `<noscript>
      <article dir="rtl" lang="ar">
        <h1>فيبيا (VIBIA) | هندسة العلامات التجارية، تطوير البرمجيات والنمو الرقمي</h1>
        <p>الشركات الطموحة لا ينبغي أن تفقد زخمها في إدارة موردين متفرقين. في فيبيا، نوحّد تصميم المنتجات، تطوير البرمجيات المخصصة، العلاقات العامة الاستراتيجية، والتسويق القائم على الأداء ضمن شريك تنفيذي واحد—لتعظيم سرعة الإنجاز، اتساق العلامة التجارية، والعائد على الاستثمار (ROI).</p>
        <h2>خدماتنا</h2>
        <ul>
          <li>الهوية البصرية وتصميم المنتجات — صناعة التميز في السوق وتصميم تجارب رقمية عالية الموثوقية تعزز اعتماد المنتج وولاء العملاء.</li>
          <li>تطوير الويب والبرمجيات المخصصة — بناء منصات قابلة للتوسع، تطبيقات ويب، وأنظمة تشغيلية مصممة خصيصاً وفق نموذج عملك.</li>
          <li>العلاقات العامة والاتصال الاستراتيجي — توجيه الصورة الذهنية، تعزيز الحضور الإعلامي المؤثر، وحماية سمعة العلامة التجارية في مختلف الظروف.</li>
          <li>التسويق الرقمي والنمو القائم على البيانات — بناء محركات استحواذ عملاء مدعومة بالبيانات عبر تحسين محركات البحث (SEO) والحملات الموجهة لتعظيم العائد.</li>
          <li><a href="/ar/pricing">المنتجات الجاهزة: منصة إدارة صالونات التجميل (ابتداءً من 750 دولار للتأسيس)</a></li>
        </ul>
        <h2>احجز جلسة استشارية عبر واتساب</h2>
        <p>واتساب: <a href="${ARABIC_WHATSAPP_URL}">${ARABIC_WHATSAPP_NUMBER}</a> | البريد الإلكتروني: <a href="mailto:${STUDIO_EMAIL}">${STUDIO_EMAIL}</a></p>
      </article>
    </noscript>`,
  },
  {
    routeDir: 'ar/pricing',
    lang: 'ar',
    dir: 'rtl',
    locale: 'ar_AE',
    siteName: 'وكالة فيبيا | VIBIA Agency',
    imageAlt: 'منظومة فيبيا المتكاملة لإدارة وحجز مواعيد صالونات التجميل',
    canonicalUrl: 'https://vibia.ir/ar/pricing',
    alternates: {
      fa: 'https://vibia.ir/pricing',
      ar: 'https://vibia.ir/ar/pricing',
      xDefault: 'https://vibia.ir/pricing',
    },
    title: 'فيبيا — منظومة إدارة صالونات التجميل؛ الحجز الإلكتروني، CRM وباقات الأسعار',
    description:
      'استكشف منظومة فيبيا المتكاملة لصالونات التجميل ومراكز العناية: حجز المواعيد على مدار الساعة، الرسائل التلقائية، إدارة الموظفات، CRM والمخزون بباقات تبدأ من 750 دولار للتأسيس.',
    keywords:
      'نظام صالونات التجميل, برنامج إدارة صالون نسائي, نظام حجز مواعيد صالون, CRM صالونات التجميل, إدارة مراكز التجميل, أسعار نظام الصالونات, فيبيا',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'منظومة فيبيا المتكاملة لصالونات التجميل',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'ar',
          url: 'https://vibia.ir/ar/pricing',
          image: OG_IMAGE_URL,
          description:
            'نظام تشغيل رقمي متكامل لصالونات التجميل يشمل الحجز الإلكتروني على مدار الساعة، والتذكير التلقائي، وإدارة فريق العمل، وملفات العميلات (CRM)، ونادي الولاء، والمخزون وإدارة الفروع.',
          provider: {
            '@type': 'Organization',
            name: 'فيبيا | VIBIA',
            url: 'https://vibia.ir/ar',
            email: STUDIO_EMAIL,
            telephone: ARABIC_WHATSAPP_NUMBER,
          },
          offers: [
            {
              '@type': 'Offer',
              name: 'الباقة 1: التأسيسية (Starter) — رسوم التأسيس',
              price: '750',
              priceCurrency: 'USD',
              description:
                'رسوم تأسيس لمرة واحدة بقيمة 750 دولار + اشتراك شهري 80 دولار (أو 64 دولار شهرياً عند الدفع السنوي بخصم 20%).',
            },
            {
              '@type': 'Offer',
              name: 'الباقة 2: الاحترافية (Professional — الموصى بها) — رسوم التأسيس',
              price: '1000',
              priceCurrency: 'USD',
              description:
                'رسوم تأسيس لمرة واحدة بقيمة 1,000 دولار + اشتراك شهري 130 دولار (أو 104 دولار شهرياً عند الدفع السنوي بخصم 20%).',
            },
            {
              '@type': 'Offer',
              name: 'الباقة 3: الشاملة والمتقدمة (Premium / Total Solution) — رسوم التأسيس',
              price: '1400',
              priceCurrency: 'USD',
              description:
                'رسوم تأسيس لمرة واحدة بقيمة 1,400 دولار + اشتراك شهري 170 دولار (أو 136 دولار شهرياً عند الدفع السنوي بخصم 20%).',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: 'ar',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'لماذا يوجد اشتراك شهري إلى جانب رسوم التأسيس الأولية؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'تغطي رسوم التأسيس التصميم المخصص وإعداد الوحدات البرمجية وربط النطاق، بينما يغطي الاشتراك الشهري الاستضافة السحابية وباقات الرسائل الخدمية والمراقبة على مدار الساعة (24/7) والتحديثات الأمنية والدعم الفني المباشر.',
              },
            },
            {
              '@type': 'Question',
              name: 'هل يحتاج فريق الصالون إلى خبرة تقنية مسبقة لاستخدام النظام؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'إطلاقاً؛ يمكن لموظفات الاستقبال والفريق إتقان إدارة التقويم وتسجيل المواعيد وملفات العميلات في أقل من 30 دقيقة، مع توفر شروحات مصوّرة ودعم فني مستمر.',
              },
            },
            {
              '@type': 'Question',
              name: 'كم تستغرق عملية تأسيس النظام وإطلاقه للصالون؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'تستغرق الباقة التأسيسية من 3 إلى 5 أيام عمل، والباقة الاحترافية من 5 إلى 7 أيام عمل، والباقة الشاملة من 10 إلى 14 يوم عمل.',
              },
            },
          ],
        },
      ],
    },
    noscriptHtml: `<noscript>
      <article dir="rtl" lang="ar">
        <h1>الحل المتكامل لصالونات التجميل: حجز إلكتروني، CRM وإدارة ذكية — فيبيا</h1>
        <p>منظومة برمجية متكاملة تشمل حجز المواعيد على مدار الساعة، والرسائل التلقائية، وإدارة فريق العمل، وملفات العميلات (CRM)، والمحاسبة وإدارة الفروع.</p>
        <h2>الباقات والأسعار (بالدولار الأمريكي)</h2>
        <ul>
          <li><strong>الباقة 1: التأسيسية (Starter)</strong> — رسوم التأسيس: 750 دولار (لمرة واحدة) | الاشتراك الشهري: 80 دولار (64 دولار شهرياً بالدفع السنوي).</li>
          <li><strong>الباقة 2: الاحترافية (Professional — الأكثر طلباً)</strong> — رسوم التأسيس: 1,000 دولار (لمرة واحدة) | الاشتراك الشهري: 130 دولار (104 دولار شهرياً بالدفع السنوي).</li>
          <li><strong>الباقة 3: الشاملة والمتقدمة (Premium / Total Solution)</strong> — رسوم التأسيس: 1,400 دولار (لمرة واحدة) | الاشتراك الشهري: 170 دولار (136 دولار شهرياً بالدفع السنوي).</li>
        </ul>
        <h2>احجز استشارة مجانية عبر واتساب</h2>
        <p>واتساب: <a href="${ARABIC_WHATSAPP_URL}">${ARABIC_WHATSAPP_NUMBER}</a> | البريد الإلكتروني: <a href="mailto:${STUDIO_EMAIL}">${STUDIO_EMAIL}</a></p>
      </article>
    </noscript>`,
  },
  {
    routeDir: 'pricing',
    lang: 'fa',
    dir: 'rtl',
    locale: 'fa_IR',
    siteName: 'آژانس ویبیا | VIBIA Agency',
    imageAlt: 'راهکار جامع نرم‌افزاری مدیریت و نوبت‌دهی آنلاین سالن‌های زیبایی ویبیا',
    canonicalUrl: 'https://vibia.ir/pricing',
    alternates: {
      fa: 'https://vibia.ir/pricing',
      ar: 'https://vibia.ir/ar/pricing',
      xDefault: 'https://vibia.ir/pricing',
    },
    title: 'ویبیا — راهکار جامع نرم‌افزاری سالن زیبایی؛ نوبت‌دهی آنلاین، CRM و تعرفه پلن‌ها',
    description:
      'مشاهده پلن‌ها، تعرفه‌ها و مقایسه جامع امکانات سیستم مدیریت و نوبت‌دهی آنلاین سالن‌های زیبایی ویبیا: رزرو ۲۴ ساعته، پیامک خودکار یادآوری، مدیریت پرسنل، CRM و انبارداری.',
    keywords:
      'پلن سالن زیبایی, تعرفه نرم افزار آرایشگاه, سیستم نوبت دهی سالن زیبایی, رزرو آنلاین آرایشگاه, CRM سالن زیبایی, اتوماسیون سالن, نرم افزار سالن زیبایی, ویبیا',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'راهکار جامع دیجیتال سالن‌های زیبایی ویبیا',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: ['fa', 'en'],
          url: 'https://vibia.ir/pricing',
          image: OG_IMAGE_URL,
          description:
            'زیرساخت نرم‌افزاری کامل برای سالن‌های زیبایی شامل نوبت‌دهی آنلاین ۲۴ ساعته، اتوماسیون پیامکی، مدیریت پرسنل، CRM پرونده مشتریان، باشگاه وفاداری، انبارداری و حسابداری.',
          provider: {
            '@type': 'Organization',
            name: 'ویبیا | VIBIA',
            url: 'https://vibia.ir/',
            email: STUDIO_EMAIL,
            telephone: IRAN_PHONE_NUMBER,
          },
          offers: [
            {
              '@type': 'Offer',
              name: 'پلن ۱: استارتر (Starter) — هزینه راه‌اندازی',
              price: '450000000',
              priceCurrency: 'IRR',
              description:
                'نسخه فارسی: ۴۵,۰۰۰,۰۰۰ تومان هزینه راه‌اندازی + ۵,۰۰۰,۰۰۰ تومان اشتراک ماهانه (۴,۰۰۰,۰۰۰ تومان در پرداخت سالانه). نسخه انگلیسی: 750 USD setup + 80 USD/month.',
            },
            {
              '@type': 'Offer',
              name: 'پلن ۲: حرفه‌ای (Professional — پیشنهادی) — هزینه راه‌اندازی',
              price: '600000000',
              priceCurrency: 'IRR',
              description:
                'نسخه فارسی: ۶۰,۰۰۰,۰۰۰ تومان هزینه راه‌اندازی + ۸,۰۰۰,۰۰۰ تومان اشتراک ماهانه (۶,۴۰۰,۰۰۰ تومان در پرداخت سالانه). نسخه انگلیسی: 1,000 USD setup + 130 USD/month.',
            },
            {
              '@type': 'Offer',
              name: 'پلن ۳: جامع و پیشرفته (Premium / Total Solution) — هزینه راه‌اندازی',
              price: '850000000',
              priceCurrency: 'IRR',
              description:
                'نسخه فارسی: ۸۵,۰۰۰,۰۰۰ تومان هزینه راه‌اندازی + ۱۰,۰۰۰,۰۰۰ تومان اشتراک ماهانه (۸,۰۰۰,۰۰۰ تومان در پرداخت سالانه). نسخه انگلیسی: 1,400 USD setup + 170 USD/month.',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: 'fa',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'چرا علاوه بر هزینه راه‌اندازی، اشتراک ماهانه دریافت می‌شود؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'هزینه راه‌اندازی شامل طراحی اختصاصی، برنامه‌نویسی و شخصی‌سازی ماژول‌هاست و اشتراک ماهانه سرور ابری، شارژ پیامک خدماتی، مانیتورینگ ۲۴/۷، امنیت و پشتیبانی فنی مستقیم را پوشش می‌دهد.',
              },
            },
            {
              '@type': 'Question',
              name: 'آیا برای کار با این سیستم، پرسنل سالن نیاز به دانش فنی خاصی دارند؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'خیر؛ منشی و پرسنل شما ظرف کمتر از ۳۰ دقیقه کار با تقویم، ثبت نوبت و پرونده مشتریان را یاد می‌گیرند و آموزش و پشتیبانی همیشه در دسترس است.',
              },
            },
            {
              '@type': 'Question',
              name: 'فرآیند راه‌اندازی سیستم برای سالن چقدر زمان می‌برد؟',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'برای پلن استارتر ۳ تا ۵ روز کاری، پلن حرفه‌ای ۵ تا ۷ روز کاری و پلن جامع سازمانی ۱۰ تا ۱۴ روز کاری زمان نیاز است.',
              },
            },
          ],
        },
      ],
    },
    noscriptHtml: `<noscript>
      <article dir="rtl" lang="fa">
        <h1>راهکار کامل سالن زیبایی ویبیا — نوبت‌دهی آنلاین، CRM و تعرفه پلن‌ها</h1>
        <p>زیرساخت نرم‌افزاری کامل برای نوبت‌دهی ۲۴ ساعته، اتوماسیون پیامکی، مدیریت پرسنل، پرونده مشتریان (CRM)، انبارداری و حسابداری سالن زیبایی.</p>
        <h2>تعرفه پلن‌ها (نسخه فارسی به تومان / نسخه انگلیسی به دلار)</h2>
        <ul>
          <li><strong>پلن ۱: استارتر (Starter)</strong> — راه‌اندازی: ۴۵,۰۰۰,۰۰۰ تومان | اشتراک ماهانه: ۵,۰۰۰,۰۰۰ تومان (با ۲۰٪ تخفیف سالانه: ۴,۰۰۰,۰۰۰ تومان). نسخه انگلیسی: 750 USD setup + 80 USD/mo (64 USD annual).</li>
          <li><strong>پلن ۲: حرفه‌ای (Professional — پیشنهادی)</strong> — راه‌اندازی: ۶۰,۰۰۰,۰۰۰ تومان | اشتراک ماهانه: ۸,۰۰۰,۰۰۰ تومان (با ۲۰٪ تخفیف سالانه: ۶,۴۰۰,۰۰۰ تومان). نسخه انگلیسی: 1,000 USD setup + 130 USD/mo (104 USD annual).</li>
          <li><strong>پلن ۳: جامع و پیشرفته (Premium)</strong> — راه‌اندازی: ۸۵,۰۰۰,۰۰۰ تومان | اشتراک ماهانه: ۱۰,۰۰۰,۰۰۰ تومان (با ۲۰٪ تخفیف سالانه: ۸,۰۰۰,۰۰۰ تومان). نسخه انگلیسی: 1,400 USD setup + 170 USD/mo (136 USD annual).</li>
        </ul>
        <h2>مشاوره رایگان و دموی زنده</h2>
        <p>تماس: <a href="tel:${IRAN_PHONE_NUMBER}">${IRAN_PHONE_NUMBER}</a> | ایمیل: <a href="mailto:${STUDIO_EMAIL}">${STUDIO_EMAIL}</a></p>
      </article>
    </noscript>`,
  },
];

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Rewrites HTML language, title, description, keywords, canonical, hreflang,
 * Open Graph / Twitter cards, Schema.org JSON-LD, and <noscript> summary on a
 * built SPA index.html so each static route serves HTTP 200 with accurate,
 * AI-crawler-readable localized data.
 */
export function applyStaticRouteMeta(baseHtml: string, config: StaticRouteConfig): string {
  const safeTitle = escapeHtml(config.title);
  const safeTitleAttr = escapeAttr(config.title);
  const safeDescAttr = escapeAttr(config.description);
  const safeKeywordsAttr = escapeAttr(config.keywords);
  const safeSiteNameAttr = escapeAttr(config.siteName);
  const safeImageAltAttr = escapeAttr(config.imageAlt);
  const safeUrlAttr = escapeAttr(config.canonicalUrl);
  const jsonLdString = JSON.stringify(config.jsonLd, null, 2);

  let html = baseHtml
    .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${config.lang}" dir="${config.dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/(<meta\s+name="title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`)
    .replace(/(<meta\s+name="keywords"\s+content=")[^"]*(")/i, `$1${safeKeywordsAttr}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<link\s+rel="alternate"\s+hreflang="fa"\s+href=")[^"]*(")/i, `$1${escapeAttr(config.alternates.fa)}$2`)
    .replace(/(<link\s+rel="alternate"\s+hreflang="ar"\s+href=")[^"]*(")/i, `$1${escapeAttr(config.alternates.ar)}$2`)
    .replace(
      /(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")[^"]*(")/i,
      `$1${escapeAttr(config.alternates.xDefault)}$2`
    )
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<meta\s+property="og:site_name"\s+content=")[^"]*(")/i, `$1${safeSiteNameAttr}$2`)
    .replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/i, `$1${config.locale}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`)
    .replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/i, `$1${safeImageAltAttr}$2`)
    .replace(/(<meta\s+(?:name|property)="twitter:url"\s+content=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<meta\s+(?:name|property)="twitter:title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+(?:name|property)="twitter:description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`)
    .replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${jsonLdString}\n    </script>`
    );

  if (/<noscript>[\s\S]*?<\/noscript>/i.test(html)) {
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, config.noscriptHtml);
  } else {
    html = html.replace(/<\/body>/i, `    ${config.noscriptHtml}\n  </body>`);
  }

  return html;
}

/**
 * Produces all static HTML entry files (including 404.html SPA fallback)
 * to write into dist/ after Vite finishes bundling.
 */
export function buildStaticRouteFiles(baseHtml: string): Array<{ relativePath: string; html: string }> {
  const routeEntries = STATIC_ROUTE_CONFIGS.map((config) => ({
    relativePath: `${config.routeDir}/index.html`,
    html: applyStaticRouteMeta(baseHtml, config),
  }));

  return [
    ...routeEntries,
    {
      relativePath: '404.html',
      html: baseHtml,
    },
  ];
}
