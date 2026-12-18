import { localePath, type Locale } from '../utils/i18n';
import badge from '../assets/icons/badge.svg';

const text = {
  en: {
    meta: {
      title: 'Thank you',
      description: 'Your request has been received. Our manager will contact you shortly.',
    },
    title: 'Thanks!',
    text: 'Our manager will contact you shortly. Have a great day!',
    button: 'Back home',
  },
  uk: {
    meta: {
      title: 'Дякуємо',
      description: 'Вашу заявку отримано. Наш менеджер незабаром з вами зв’яжеться.',
    },
    title: 'Дякуємо!',
    text: 'Наш менеджер незабаром з вами зв’яжеться. Гарного дня!',
    button: 'На головну',
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    meta: t.meta,
    icon: badge,
    title: t.title,
    text: t.text,
    button: { label: t.button, href: localePath(locale, '/') },
  };
};
