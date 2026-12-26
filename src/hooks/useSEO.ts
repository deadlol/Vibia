import { useEffect } from 'react';
import { Lang } from '../types';
import { AppRoute, buildRoutePath, isRtlLang } from '../utils/routing';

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

    if (route === 'pricing') {
      if (isAr) {
        title = 'فيبيا — منظومة إدارة صالونات التجميل؛ الحجز الإلكتروني، CRM وباقات الأسعار';
        description =
          'استكشف منظومة فيبيا المتكاملة لصالونات التجميل ومراكز العناية: حجز المواعيد على مدار الساعة، الرسائل التلقائية، إدارة الموظفات، ملفات العميلات (CRM)، إدارة المخزون والباقات.';
        keywords =
          'نظام صالونات التجميل, برنامج إدارة صالون نسائي, نظام حجز مواعيد صالون, CRM صالونات التجميل, إدارة مراكز التجميل, أسعار نظام الصالونات, فيبيا';
      } else if (isFa) {
        title = 'ویبیا — راهکار جامع سالن زیبایی؛ نوبت‌دهی آنلاین، CRM و تعرفه پلن‌ها';
        description =
          'راهکار کامل سالن‌های زیبایی ویبیا؛ سیستم نوبت‌دهی آنلاین، اتوماسیون پیامک، مدیریت پرسنل، CRM و پرونده مشتریان، انبارداری و مقایسه پلن‌های استارتر، حرفه‌ای و پیشرفته.';
        keywords =
          'پلن سالن زیبایی, تعرفه نرم افزار آرایشگاه, سیستم نوبت دهی سالن زیبایی, رزرو آنلاین آرایشگاه, CRM سالن زیبایی, اتوماسیون سالن, نرم افزار سالن زیبایی, ویبیا';
      } else {
        title = 'VIBIA — Beauty Salon Digital Operating System & Pricing Plans';
        description =
          'Explore Vibia’s turnkey digital solution for beauty salons: 24/7 online booking, SMS automation, staff rosters, CRM, and transparent modular pricing.';
        keywords =
          'Beauty salon software, salon booking system, salon CRM, appointment scheduling, salon digital transformation, Vibia';
      }
    } else if (isAr) {
      title = 'فيبيا — الهوية البصرية وتصميم المنتجات، تطوير الويب، العلاقات العامة والتسويق الرقمي';
      description =
        'فيبيا (Vibia) وكالة متخصصة في الهوية البصرية وتصميم المنتجات، وتطوير الويب والبرمجيات المخصصة، وإدارة العلاقات العامة والتسويق الرقمي لنموّ العلامات التجارية.';
      keywords =
        'فيبيا, وكالة فيبيا, الهوية البصرية, تصميم المنتجات, تجربة المستخدم, تطوير الويب, البرمجيات المخصصة, إدارة العلاقات العامة, التسويق الرقمي, سئو, Vibia';
    } else if (isFa) {
      title = 'ویبیا — هویت بصری و طراحی محصول، توسعه وب، روابط عمومی و دیجیتال مارکتینگ';
      description =
        'ویبیا (Vibia) آژانس تخصصی هویت بصری و طراحی محصول، توسعه وب و نرم‌افزار اختصاصی، مدیریت روابط عمومی و دیجیتال مارکتینگ برای رشد پایدار برندها است.';
      keywords =
        'ویبیا, آژانس ویبیا, هویت بصری, طراحی محصول, طراحی رابط کاربری, توسعه وب, نرم افزار اختصاصی, مدیریت روابط عمومی, دیجیتال مارکتینگ, سئو, برندینگ, Vibia, Vibia Studio';
    } else {
      title = 'VIBIA — Brand & Product Design, Custom Software, PR & Digital Marketing';
      description =
        'Vibia is a multidisciplinary agency specializing in visual identity & product design, custom web and software development, public relations management, and digital marketing.';
      keywords =
        'Vibia Agency, Visual Identity, Product Design, Custom Software Development, Web Development, Public Relations Management, Digital Marketing, Branding, UI UX, SEO';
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

    updateMeta('name', 'title', title);
    updateMeta('name', 'description', description);
    updateMeta('name', 'keywords', keywords);

    updateMeta('property', 'og:title', title);
    updateMeta('property', 'og:description', description);
    updateMeta(
      'property',
      'og:site_name',
      isAr ? 'وكالة فيبيا | VIBIA Agency' : isFa ? 'آژانس ویبیا | VIBIA Agency' : 'VIBIA Agency'
    );
    updateMeta('property', 'og:locale', isAr ? 'ar_AE' : isFa ? 'fa_IR' : 'en_US');

    updateMeta('property', 'twitter:title', title);
    updateMeta('property', 'twitter:description', description);

    const canonicalPath = buildRoutePath(route, isAr);
    const canonicalHref = `https://vibia.ir${canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalHref);
  }, [lang, route]);
}
