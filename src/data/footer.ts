import getNav from './navbar';
import en from '../content/contacts.json'; // редагується в адмінці
import uk from '../content/uk/contacts.json';
import { localePath, type Locale } from '../utils/i18n';

const text = {
  en: { privacy: 'Privacy Policy', developer: 'Developed by NXFFUX DESIGN' },
  uk: { privacy: 'Політика конфіденційності', developer: 'Розробка — NXFFUX DESIGN' },
};

// Меню й соцмережі — спільні з навбаром (src/data/navbar.ts)
export default (locale: Locale) => {
  const nav = getNav(locale);
  const contacts = { en, uk }[locale];
  const t = text[locale];
  return {
    links: nav.links,
    social: nav.social,
    phone: nav.phone,
    email: { label: contacts.email, href: `mailto:${contacts.email}` },
    copyright: '© 2026 Renova House',
    privacy: { label: t.privacy, href: localePath(locale, '/privacy') },
    developer: { label: t.developer, href: 'https://nxffux.framer.website/' },
    brand: 'Renova House',
  };
};
