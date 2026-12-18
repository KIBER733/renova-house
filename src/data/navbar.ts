import header from '../content/header.json'; // редагується в адмінці
import { telHref } from '../utils/contacts';
import { localePath, locales, type Locale } from '../utils/i18n';
import logo from '../assets/icons/logo.svg';
import instagram from '../assets/icons/instagram.svg';
import facebook from '../assets/icons/facebook.svg';
import youtube from '../assets/icons/youtube.svg';
import linkedin from '../assets/icons/linkedin.svg';

const text = {
  en: {
    menuLabel: 'Open menu',
    closeLabel: 'Close menu',
    links: ['Services', 'Projects', 'Why we', 'FAQ', 'Contact us'],
    socialTitle: 'Follow us',
    localeLabel: 'Site language',
  },
  uk: {
    menuLabel: 'Відкрити меню',
    closeLabel: 'Закрити меню',
    links: ['Послуги', 'Проєкти', 'Чому ми', 'Часті запитання', 'Контакти'],
    socialTitle: 'Ми в соцмережах',
    localeLabel: 'Мова сайту',
  },
};

// Перемикач мови: підпис у навбарі й назва для читалок екрана
const localeNames: Record<Locale, { label: string; name: string }> = {
  uk: { label: 'UA', name: 'Українська' },
  en: { label: 'EN', name: 'English' },
};

const anchors = ['#services', '#results', '#trust', '#faq', '#contact'];

export default (locale: Locale) => {
  const t = text[locale];
  return {
    logo: { src: logo, alt: 'Renova House', href: localePath(locale, '/') },
    phone: { label: header.phone, href: telHref(header.phone) },
    menuLabel: t.menuLabel,
    closeLabel: t.closeLabel,
    links: t.links.map((label, i) => ({ label, href: localePath(locale, '/' + anchors[i]) })),
    socialTitle: t.socialTitle,
    social: [
      { label: 'Instagram', href: 'https://www.instagram.com/nxffux/', icon: instagram },
      { label: 'Facebook', href: 'https://www.facebook.com/', icon: facebook },
      { label: 'YouTube', href: 'https://www.youtube.com/', icon: youtube },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nxffux/', icon: linkedin },
    ],
    locale: { label: t.localeLabel, items: locales.map((l) => ({ code: l, ...localeNames[l] })) },
  };
};
