import type { Locale } from '../utils/i18n';

const text = {
  en: { closeLabel: 'Close video', title: 'Video testimonial' },
  uk: { closeLabel: 'Закрити відео', title: 'Відеовідгук' },
};

export default (locale: Locale) => text[locale];
