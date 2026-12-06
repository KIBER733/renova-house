import { withBase } from '../utils/url';
import badge from '../assets/icons/badge.svg';

export default {
  meta: {
    title: 'Thank you',
    description: 'Your request has been received. Our manager will contact you shortly.',
  },
  icon: badge,
  title: 'Thanks!',
  text: 'Our manager will contact you shortly. Have a great day!',
  button: { label: 'Back home', href: withBase('/') },
};
