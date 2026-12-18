import { localePath, type Locale } from '../utils/i18n';

const text = {
  en: {
    label: 'Cookie consent', // назва вікна для читалок екрана
    text: 'We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our',
    link: 'Privacy Policy',
    accept: 'Accept',
    decline: 'Decline',
  },
  uk: {
    label: 'Згода на cookies',
    text: 'Ми використовуємо cookies, щоб покращити роботу сайту, аналізувати відвідуваність і показувати персоналізований контент. Детальніше — у',
    link: 'Політиці конфіденційності',
    accept: 'Прийняти',
    decline: 'Відхилити',
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    label: t.label,
    text: t.text,
    link: { label: t.link, href: localePath(locale, '/privacy') },
    accept: t.accept,
    decline: t.decline,
    storageKey: 'renova-cookies', // localStorage: 'accepted' | 'declined'
  };
};
