import en from '../content/contacts.json'; // редагується в адмінці
import uk from '../content/uk/contacts.json';
import { mapHref, telHref } from '../utils/contacts';
import type { Locale } from '../utils/i18n';
import banner from '../assets/images/cta-image.jpg';

const text = {
  en: {
    bannerAlt: 'Finished apartment interior',
    title: [{ text: "Let's talk about" }, { text: 'your renovation', accent: true }],
    text: "Leave a request and we'll call you back within 15 minutes during working hours. Our engineer will visit for free measurements and prepare an estimate in 1-2 days.",
    labels: { phone: 'Phone', email: 'Email', address: 'Office address', hours: 'Working hours', messengers: 'Messengers' },
    hours: 'Mon-Sat, 9:00-19:00',
  },
  uk: {
    bannerAlt: 'Інтер’єр квартири після ремонту',
    title: [{ text: 'Поговорімо про' }, { text: 'ваш ремонт', accent: true }],
    text: 'Залиште заявку, і ми передзвонимо протягом 15 хвилин у робочий час. Інженер безкоштовно приїде на заміри й підготує кошторис за 1–2 дні.',
    labels: { phone: 'Телефон', email: 'Email', address: 'Адреса офісу', hours: 'Графік роботи', messengers: 'Месенджери' },
    hours: 'Пн–Сб, 9:00–19:00',
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  const contacts = { en, uk }[locale];
  return {
    banner: { src: banner, alt: t.bannerAlt },
    title: t.title,
    text: t.text,
    // href — посилання (тел., пошта, карта); без href — звичайний текст
    contacts: [
      { label: t.labels.phone, value: contacts.phone, href: telHref(contacts.phone) },
      { label: t.labels.email, value: contacts.email, href: `mailto:${contacts.email}` },
      { label: t.labels.address, value: contacts.address, href: mapHref(contacts.address), external: true },
      { label: t.labels.hours, value: t.hours },
      { label: t.labels.messengers, value: 'Telegram, WhatsApp, Viber' },
    ],
  };
};
