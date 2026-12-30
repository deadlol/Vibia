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
        title = 'VIBIA — Beauty Salon Digital Operating System & Pricing Plans';
        description =
          'Explore Vibia’s turnkey digital solution for beauty salons: 24/7 online booking, SMS automation, staff rosters, CRM, and transparent modular USD pricing starting at $750 setup.';
        keywords =
          'Beauty salon software, salon booking system, salon CRM, appointment scheduling, salon digital transformation, Vibia';
        imageAlt = 'VIBIA Beauty Salon Digital Operating System';
      }
    } else if (isAr) {
      title = 'فيبيا — الهوية البصرية وتصميم المنتجات، تطوير الويب، العلاقات العامة والتسويق الرقمي';
      description =
        'فيبيا (Vibia) وكالة متخصصة في الهوية البصرية وتصميم المنتجات، وتطوير الويب والبرمجيات المخصصة، وإدارة العلاقات العامة والتسويق الرقمي لنموّ العلامات التجارية.';
      keywords =
        'فيبيا, وكالة فيبيا, الهوية البصرية, تصميم المنتجات, تجربة المستخدم, تطوير الويب, البرمجيات المخصصة, إدارة العلاقات العامة, التسويق الرقمي, سئو, نظام صالونات التجميل, Vibia';
      imageAlt = 'وكالة فيبيا للإبداع والتقنية والحلول الرقمية';
    } else if (isFa) {
      title = 'ویبیا — هویت بصری و طراحی محصول، توسعه وب، روابط عمومی و دیجیتال مارکتینگ';
      description =
        'ویبیا (Vibia) آژانس تخصصی هویت بصری و طراحی محصول، توسعه وب و نرم‌افزار اختصاصی، مدیریت روابط عمومی و دیجیتال مارکتینگ برای رشد پایدار برندها است.';
      keywords =
        'ویبیا, آژانس ویبیا, هویت بصری, طراحی محصول, طراحی رابط کاربری, توسعه وب, نرم افزار اختصاصی, مدیریت روابط عمومی, دیجیتال مارکتینگ, سئو, برندینگ, Vibia, Vibia Studio';
      imageAlt = 'آژانس خلاقیت و فناوری ویبیا';
    } else {
      title = 'VIBIA — Brand & Product Design, Custom Software, PR & Digital Marketing';
      description =
        'Vibia is a multidisciplinary agency specializing in visual identity & product design, custom web and software development, public relations management, and digital marketing.';
      keywords =
        'Vibia Agency, Visual Identity, Product Design, Custom Software Development, Web Development, Public Relations Management, Digital Marketing, Branding, UI UX, SEO';
      imageAlt = 'VIBIA Creative & Technology Agency';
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
