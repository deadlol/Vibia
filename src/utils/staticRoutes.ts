export interface StaticRouteConfig {
  /** Output directory path relative to dist/, e.g. 'ar', 'ar/pricing', 'pricing' */
  routeDir: string;
  lang: 'fa' | 'ar';
  dir: 'rtl' | 'ltr';
  locale: string;
  canonicalUrl: string;
  title: string;
  description: string;
}

export const STATIC_ROUTE_CONFIGS: StaticRouteConfig[] = [
  {
    routeDir: 'ar',
    lang: 'ar',
    dir: 'rtl',
    locale: 'ar_AE',
    canonicalUrl: 'https://vibia.ir/ar',
    title: 'فيبيا — الهوية البصرية وتصميم المنتجات، تطوير الويب، العلاقات العامة والتسويق الرقمي',
    description:
      'فيبيا (Vibia) وكالة متخصصة في الهوية البصرية وتصميم المنتجات، وتطوير الويب والبرمجيات المخصصة، وإدارة العلاقات العامة والتسويق الرقمي لنموّ العلامات التجارية.',
  },
  {
    routeDir: 'ar/pricing',
    lang: 'ar',
    dir: 'rtl',
    locale: 'ar_AE',
    canonicalUrl: 'https://vibia.ir/ar/pricing',
    title: 'فيبيا — منظومة إدارة صالونات التجميل؛ الحجز الإلكتروني، CRM وباقات الأسعار',
    description:
      'استكشف منظومة فيبيا المتكاملة لصالونات التجميل ومراكز العناية: حجز المواعيد على مدار الساعة، الرسائل التلقائية، إدارة الموظفات، ملفات العميلات (CRM)، إدارة المخزون والباقات.',
  },
  {
    routeDir: 'pricing',
    lang: 'fa',
    dir: 'rtl',
    locale: 'fa_IR',
    canonicalUrl: 'https://vibia.ir/pricing',
    title: 'ویبیا — راهکار جامع نرم‌افزاری سالن زیبایی؛ نوبت‌دهی آنلاین، CRM و تعرفه پلن‌ها',
    description:
      'مشاهده پلن‌ها، تعرفه‌ها و مقایسه جامع امکانات سیستم مدیریت و نوبت‌دهی آنلاین سالن‌های زیبایی ویبیا: رزرو ۲۴ ساعته، پیامک خودکار یادآوری، مدیریت پرسنل، CRM و انبارداری.',
  },
];

function escapeAttr(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Rewrites HTML language, title, description, canonical, and Open Graph tags
 * on a built SPA index.html so each static route serves HTTP 200 with accurate
 * localized metadata for crawlers and social previews.
 */
export function applyStaticRouteMeta(baseHtml: string, config: StaticRouteConfig): string {
  const safeTitle = escapeHtml(config.title);
  const safeTitleAttr = escapeAttr(config.title);
  const safeDescAttr = escapeAttr(config.description);
  const safeUrlAttr = escapeAttr(config.canonicalUrl);

  return baseHtml
    .replace(/<html\s+lang="[^"]*"\s+dir="[^"]*"\s*>/i, `<html lang="${config.lang}" dir="${config.dir}">`)
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/(<meta\s+name="title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<meta\s+property="og:locale"\s+content=")[^"]*(")/i, `$1${config.locale}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`)
    .replace(/(<meta\s+property="twitter:url"\s+content=")[^"]*(")/i, `$1${safeUrlAttr}$2`)
    .replace(/(<meta\s+property="twitter:title"\s+content=")[^"]*(")/i, `$1${safeTitleAttr}$2`)
    .replace(/(<meta\s+property="twitter:description"\s+content=")[^"]*(")/i, `$1${safeDescAttr}$2`);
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
