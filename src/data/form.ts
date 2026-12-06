import { withBase } from '../utils/url';
import phone from '../assets/icons/phone.svg';
import telegram from '../assets/icons/telegram.svg';
import viber from '../assets/icons/viber.svg';
import arrow from '../assets/icons/arrow-up.svg';
import badge from '../assets/icons/badge.svg';

export default {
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
  privacy: { text: 'By clicking the button, you agree to the', link: 'Privacy Policy', href: withBase('/privacy') },
  success: {
    title: 'Thanks!',
    icon: badge,
    text: 'Our manager will contact you shortly. Have a great day!',
    button: 'OK',
  },
};
