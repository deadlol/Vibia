import { Lang } from '../types';
import { buildWhatsAppUrl } from './preloader';

export interface InquiryFormDraft {
  name: string;
  contact: string;
  selectedServices: string[];
  overview: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: {
    name?: boolean;
    contact?: boolean;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Accepts either a valid email address or a phone/WhatsApp number with at least 7 digits
 * (supports Latin, Persian, and Arabic-Indic numerals).
 */
export function isValidContactChannel(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (EMAIL_PATTERN.test(trimmed)) return true;

  const normalizedDigits = trimmed
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, '');

  return normalizedDigits.length >= 7 && normalizedDigits.length <= 15;
}

export function validateInquiryForm(draft: InquiryFormDraft): InquiryValidationResult {
  const errors: InquiryValidationResult['errors'] = {};
  if (draft.name.trim().length < 2) {
    errors.name = true;
  }
  if (!isValidContactChannel(draft.contact)) {
    errors.contact = true;
  }
  return {
    valid: !errors.name && !errors.contact,
    errors,
  };
}

export function toggleServiceSelection(selected: string[], chipId: string): string[] {
  return selected.includes(chipId)
    ? selected.filter((id) => id !== chipId)
    : [...selected, chipId];
}

export function formatInquiryBrief(
  draft: InquiryFormDraft,
  serviceLabels: string[],
  lang: Lang
): string {
  const servicesText = serviceLabels.length > 0 ? serviceLabels.join(' · ') : '—';
  const overviewText = draft.overview.trim();

  if (lang === 'ar') {
    const lines = [
      'مرحباً فريق فيبيا، أرغب في مناقشة مشروع جديد:',
      `الاسم / الشركة: ${draft.name.trim()}`,
      `التواصل: ${draft.contact.trim()}`,
      `الخدمات المطلوبة: ${servicesText}`,
    ];
    if (overviewText) lines.push(`نبذة عن المشروع: ${overviewText}`);
    return lines.join('\n');
  }

  if (lang === 'en') {
    const lines = [
      'Hello VIBIA team, I would like to discuss a new project:',
      `Name & Company: ${draft.name.trim()}`,
      `Contact: ${draft.contact.trim()}`,
      `Area of Interest: ${serviceLabels.length > 0 ? serviceLabels.join(', ') : 'General Inquiry'}`,
    ];
    if (overviewText) lines.push(`Project Overview: ${overviewText}`);
    return lines.join('\n');
  }

  const lines = [
    'سلام تیم ویبیا، درخواست مشاوره برای پروژه جدید دارم:',
    `نام و شرکت: ${draft.name.trim()}`,
    `ایمیل / واتساپ: ${draft.contact.trim()}`,
    `خدمات مورد نظر: ${servicesText}`,
  ];
  if (overviewText) lines.push(`شرح پروژه: ${overviewText}`);
  return lines.join('\n');
}

export function buildInquiryWhatsAppUrl(
  phone: string,
  draft: InquiryFormDraft,
  serviceLabels: string[],
  lang: Lang
): string {
  const brief = formatInquiryBrief(draft, serviceLabels, lang);
  return buildWhatsAppUrl(phone, brief);
}

export function buildInquiryMailtoUrl(
  email: string,
  draft: InquiryFormDraft,
  serviceLabels: string[],
  lang: Lang
): string {
  const subjectPrefix =
    lang === 'ar'
      ? 'طلب مشروع جديد'
      : lang === 'en'
        ? 'New Project Inquiry'
        : 'درخواست پروژه جدید';
  const separator = lang === 'en' ? ', ' : ' — ';
  const subjectTopic = serviceLabels.length > 0 ? serviceLabels[0] : draft.name.trim();
  const subject = encodeURIComponent(`${subjectPrefix}${separator}${subjectTopic}`);
  const body = encodeURIComponent(formatInquiryBrief(draft, serviceLabels, lang));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
