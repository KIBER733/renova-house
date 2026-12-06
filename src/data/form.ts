import { withBase } from '../utils/url';
import phone from '../assets/icons/phone.svg';
import telegram from '../assets/icons/telegram.svg';
import viber from '../assets/icons/viber.svg';
import arrow from '../assets/icons/arrow-up.svg';

export default {
  // Google Apps Script: таблиця «Заявки» + Telegram
  endpoint: 'https://script.google.com/macros/s/AKfycbznGCC5mfEeC-cZx4QGq4oXYpkWuFN0vlDmJnY5qsAZ6p7Xf_a3k0w8eOcblh-qZgqk/exec',
  thanksHref: withBase('/thanks/'),
  sources: { popup: 'Попап', contacts: 'Контакти' }, // назви для таблиці
  closeLabel: 'Close form',
  title: 'Get your estimate',
  fields: {
    name: { placeholder: 'Name' },
    phone: { placeholder: 'Phone' },
  },
  topic: {
    placeholder: 'Select variant',
    icon: arrow,
    options: [
      { value: 'cost', label: 'Calculate the cost' },
      { value: 'engineer', label: 'Ask our engineer' },
      { value: 'custom', label: 'Custom request' },
    ],
  },
  contactLabel: 'Please choose a convenient way of communication',
  contacts: [
    { value: 'call', label: 'Call me', icon: phone },
    { value: 'telegram', label: 'Telegram', icon: telegram },
    { value: 'viber', label: 'Viber', icon: viber },
  ],
  submit: 'Get estimate',
  sending: 'Sending…',
  error: 'Something went wrong. Please try again or call us.',
  privacy: { text: 'By clicking the button, you agree to the', link: 'Privacy Policy', href: withBase('/privacy') },
};
