import contacts from '../content/contacts.json'; // редагується в адмінці
import { mapHref, telHref } from '../utils/contacts';
import banner from '../assets/images/cta-image.jpg';

export default {
  banner: { src: banner, alt: 'Finished apartment interior' },
  title: [{ text: "Let's talk about" }, { text: 'your renovation', accent: true }],
  text: "Leave a request and we'll call you back within 15 minutes during working hours. Our engineer will visit for free measurements and prepare an estimate in 1-2 days.",
  // href — посилання (тел., пошта, карта); без href — звичайний текст
  contacts: [
    { label: 'Phone', value: contacts.phone, href: telHref(contacts.phone) },
    { label: 'Email', value: contacts.email, href: `mailto:${contacts.email}` },
    { label: 'Office address', value: contacts.address, href: mapHref(contacts.address), external: true },
    { label: 'Working hours', value: 'Mon-Sat, 9:00-19:00' },
    { label: 'Messengers', value: 'Telegram, WhatsApp, Viber' },
  ],
};
