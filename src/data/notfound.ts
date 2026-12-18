import { localePath, type Locale } from '../utils/i18n';

const text = {
  en: {
    meta: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist. Go back to the Renova House home page.',
    },
    text: 'Page doesn’t exist',
    button: 'Back home',
  },
  uk: {
    meta: {
      title: 'Сторінку не знайдено',
      description: 'Сторінки, яку ви шукаєте, не існує. Поверніться на головну сторінку Renova House.',
    },
    text: 'Такої сторінки не існує',
    button: 'На головну',
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    meta: t.meta,
    code: '404',
    text: t.text,
    button: { label: t.button, href: localePath(locale, '/') },
  };
};
