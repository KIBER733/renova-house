import banner from '../assets/images/cta-image.jpg';

export default {
  banner: { src: banner, alt: 'Finished apartment interior' },
  title: [{ text: "Let's talk about" }, { text: 'your renovation', accent: true }],
  text: "Leave a request and we'll call you back within 15 minutes during working hours. Our engineer will visit for free measurements and prepare an estimate in 1-2 days.",
  // href — посилання (тел., пошта, карта); без href — звичайний текст
  contacts: [
    { label: 'Phone', value: '+380 (97) 333-33-33', href: 'tel:+380973333333' },
    { label: 'Email', value: 'info@renova-house.ua', href: 'mailto:info@renova-house.ua' },
    { label: 'Office address', value: 'Kyiv, Oksamytova st. 10', href: 'https://www.google.com/maps/search/?api=1&query=Kyiv%2C%20Oksamytova%20st.%2010', external: true },
    { label: 'Working hours', value: 'Mon-Sat, 9:00-19:00' },
    { label: 'Messengers', value: 'Telegram, WhatsApp, Viber' },
  ],
};
