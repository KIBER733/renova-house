import { localePath, type Locale } from '../utils/i18n';
import phone from '../assets/icons/phone.svg';
import telegram from '../assets/icons/telegram.svg';
import viber from '../assets/icons/viber.svg';
import arrow from '../assets/icons/arrow-up.svg';

const text = {
  en: {
    closeLabel: 'Close form',
    title: 'Get your estimate',
    name: 'Name',
    phone: 'Phone',
    topic: 'Select variant',
    topics: { cost: 'Calculate the cost', engineer: 'Ask our engineer', custom: 'Custom request' },
    contactLabel: 'Please choose a convenient way of communication',
    call: 'Call me',
    submit: 'Get estimate',
    sending: 'Sending…',
    error: 'Something went wrong. Please try again or call us.',
    privacy: { text: 'By clicking the button, you agree to the', link: 'Privacy Policy' },
  },
  uk: {
    closeLabel: 'Закрити форму',
    title: 'Отримайте кошторис',
    name: 'Ім’я',
    phone: 'Телефон',
    topic: 'Оберіть варіант',
    topics: { cost: 'Розрахувати вартість', engineer: 'Запитати інженера', custom: 'Інший запит' },
    contactLabel: 'Оберіть зручний спосіб зв’язку',
    call: 'Зателефонуйте',
    submit: 'Отримати кошторис',
    sending: 'Надсилаємо…',
    error: 'Щось пішло не так. Спробуйте ще раз або зателефонуйте нам.',
    privacy: { text: 'Натискаючи кнопку, ви погоджуєтеся з', link: 'Політикою конфіденційності' },
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  return {
    // Google Apps Script: таблиця «Заявки» + Telegram
    endpoint: 'https://script.google.com/macros/s/AKfycbxTFc0TYAQTWtboqgmYA1dS7Qo-AEnObZMaA-B7esP35-eIXlAdTr-V4tyJP3SGtH86/exec',
    thanksHref: localePath(locale, '/thanks/'),
    sources: { popup: 'Попап', contacts: 'Контакти' }, // назви для таблиці
    closeLabel: t.closeLabel,
    title: t.title,
    fields: {
      name: { placeholder: t.name },
      phone: { placeholder: t.phone },
    },
    topic: {
      placeholder: t.topic,
      icon: arrow,
      options: [
        { value: 'cost', label: t.topics.cost },
        { value: 'engineer', label: t.topics.engineer },
        { value: 'custom', label: t.topics.custom },
      ],
    },
    contactLabel: t.contactLabel,
    contacts: [
      { value: 'call', label: t.call, icon: phone },
      { value: 'telegram', label: 'Telegram', icon: telegram },
      { value: 'viber', label: 'Viber', icon: viber },
    ],
    submit: t.submit,
    sending: t.sending,
    error: t.error,
    privacy: { text: t.privacy.text, link: t.privacy.link, href: localePath(locale, '/privacy') },
  };
};
