import { useEffect } from 'react';
import { Lang } from '../types';
import { AppRoute, buildRoutePath, isRtlLang } from '../utils/routing';
import { STATIC_ROUTE_CONFIGS } from '../utils/staticRoutes';

export function useSEO(lang: Lang, route: AppRoute = 'home') {
  useEffect(() => {
    const isFa = lang === 'fa';
    const isAr = lang === 'ar';
    const isRtl = isRtlLang(lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    let title = '';
    let description = '';
    let keywords = '';
    let imageAlt = '';

    if (route === 'pricing') {
      if (isAr) {
        title = 'فيبيا — منظومة إدارة صالونات التجميل؛ الحجز الإلكتروني، CRM وباقات الأسعار';
        description =
          'استكشف منظومة فيبيا المتكاملة لصالونات التجميل ومراكز العناية: حجز المواعيد على مدار الساعة، الرسائل التلقائية، إدارة الموظفات، CRM والمخزون بباقات تبدأ من 750 دولار للتأسيس.';
        keywords =
          'نظام صالونات التجميل, برنامج إدارة صالون نسائي, نظام حجز مواعيد صالون, CRM صالونات التجميل, إدارة مراكز التجميل, أسعار نظام الصالونات, فيبيا';
        imageAlt = 'منظومة فيبيا المتكاملة لإدارة وحجز مواعيد صالونات التجميل';
      } else if (isFa) {
        title = 'ویبیا — راهکار جامع نرم‌افزاری سالن زیبایی؛ نوبت‌دهی آنلاین، CRM و تعرفه پلن‌ها';
        description =
          'مشاهده پلن‌ها، تعرفه‌ها و مقایسه جامع امکانات سیستم مدیریت و نوبت‌دهی آنلاین سالن‌های زیبایی ویبیا: رزرو ۲۴ ساعته، پیامک خودکار یادآوری، مدیریت پرسنل، CRM و انبارداری.';
        keywords =
          'پلن سالن زیبایی, تعرفه نرم افزار آرایشگاه, سیستم نوبت دهی سالن زیبایی, رزرو آنلاین آرایشگاه, CRM سالن زیبایی, اتوماسیون سالن, نرم افزار سالن زیبایی, ویبیا';
        imageAlt = 'راهکار جامع نرم‌افزاری مدیریت و نوبت‌دهی آنلاین سالن‌های زیبایی ویبیا';
      } else {
        title = 'VIBIA, Beauty Salon Digital Operating System & Pricing Plans';
        description =
          'Explore Vibia’s turnkey digital solution for beauty salons: 24/7 online booking, SMS automation, staff rosters, CRM, and transparent modular USD pricing starting at $750 setup.';
        keywords =
          'Beauty salon software, salon booking system, salon CRM, appointment scheduling, salon digital transformation, Vibia';
        imageAlt = 'VIBIA Beauty Salon Digital Operating System';
      }
    } else if (isAr) {
      title = 'فيبيا (VIBIA) | هندسة العلامات التجارية، تطوير البرمجيات والنمو الرقمي';
      description =
        'في فيبيا، نوحّد تصميم المنتجات، تطوير البرمجيات المخصصة، العلاقات العامة الاستراتيجية، والتسويق القائم على الأداء ضمن شريك تنفيذي واحد—لتعظيم سرعة الإنجاز، اتساق العلامة التجارية، والعائد على الاستثمار (ROI).';
      keywords =
        'فيبيا, وكالة فيبيا, هندسة العلامات التجارية, الهوية البصرية, تصميم المنتجات, أنظمة التصميم, تطوير الويب, البرمجيات المخصصة, العلاقات العامة, الاتصال الاستراتيجي, التسويق الرقمي, SEO, منصة صالونات التجميل, VIBIA';
      imageAlt = 'فيبيا (VIBIA) | هندسة العلامات التجارية، تطوير البرمجيات والنمو الرقمي';
    } else if (isFa) {
      title = 'ویبیا | آژانس معماری برند، مهندسی نرم‌افزار و رشد دیجیتال';
      description =
        'معماری برند، مهندسی نرم‌افزار اختصاصی، روابط عمومی استراتژیک و دیجیتال مارکتینگ داده‌محور زیر یک سقف؛ شریک استراتژیک کسب‌وکارها برای رشد تجاری و بازگشت سرمایه.';
      keywords =
        'ویبیا, آژانس ویبیا, معماری برند, هویت بصری, طراحی محصول, سیستم طراحی, مهندسی نرم افزار, توسعه وب, روابط عمومی استراتژیک, دیجیتال مارکتینگ, سئو فنی, رشد داده‌محور, Vibia, Vibia Agency';
      imageAlt = 'آژانس ویبیا — معماری برند، مهندسی نرم‌افزار و رشد دیجیتال';
    } else {
      title = 'VIBIA | Brand Architecture, Software Engineering & Digital Growth';
      description =
        'VIBIA unifies product design, custom software engineering, strategic PR, and performance marketing into one cohesive execution partner, maximizing speed, brand consistency, and ROI.';
      keywords =
        'VIBIA, Brand Architecture, Visual Identity, Design Systems, Custom Software Engineering, Full-Stack Web Apps, Public Relations, Strategic Communications, Digital Marketing, Performance Growth, Technical SEO, CRO';
      imageAlt = 'VIBIA | Brand Architecture, Software Engineering & Digital Growth';
    }

    document.title = title;

    const updateMeta = (nameOrProperty: string, value: string, content: string) => {
      let element = document.querySelector(`meta[${nameOrProperty}="${value}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameOrProperty, value);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const canonicalPath = buildRoutePath(route, isAr);
    const canonicalHref = `https://vibia.ir${canonicalPath}`;

    updateMeta('name', 'title', title);
    updateMeta('name', 'description', description);
    updateMeta('name', 'keywords', keywords);

    updateMeta('property', 'og:url', canonicalHref);
    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta('property', 'og:image:alt', imageAlt);
    updateMeta(
      'property',
      'og:site_name',
      isAr ? 'وكالة فيبيا | VIBIA Agency' : isFa ? 'آژانس ویبیا | VIBIA Agency' : 'VIBIA Agency'
    );
    updateMeta('property', 'og:locale', isAr ? 'ar_AE' : isFa ? 'fa_IR' : 'en_US');

    updateMeta('name', 'twitter:url', canonicalHref);
    updateMeta('name', 'twitter:title', title);
    updateMeta('name', 'twitter:description', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);

    // Sync hreflang alternates for current route pair (/ <-> /ar or /pricing <-> /ar/pricing)
    const alternates: Array<[string, string]> =
      route === 'pricing'
        ? [
            ['fa', 'https://vibia.ir/pricing'],
            ['ar', 'https://vibia.ir/ar/pricing'],
            ['x-default', 'https://vibia.ir/pricing'],
          ]
        : [
            ['fa', 'https://vibia.ir/'],
            ['ar', 'https://vibia.ir/ar'],
            ['x-default', 'https://vibia.ir/'],
          ];

    for (const [hreflang, href] of alternates) {
      let altLink = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!altLink) {
        altLink = document.createElement('link');
        altLink.setAttribute('rel', 'alternate');
        altLink.setAttribute('hreflang', hreflang);
        document.head.appendChild(altLink);
      }
      altLink.setAttribute('href', href);
    }

    // Keep JSON-LD synchronized on SPA route changes (/ar, /ar/pricing, /pricing)
    const routeDir = isAr ? (route === 'pricing' ? 'ar/pricing' : 'ar') : route === 'pricing' ? 'pricing' : null;
    const matchedConfig = routeDir
      ? STATIC_ROUTE_CONFIGS.find((c) => c.routeDir === routeDir)
      : null;
    if (matchedConfig) {
      const ldScript = document.querySelector('script[type="application/ld+json"]');
      if (ldScript) {
        ldScript.textContent = JSON.stringify(matchedConfig.jsonLd, null, 2);
      }
    }
  }, [lang, route]);
}
