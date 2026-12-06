import nav from './navbar';
import { withBase } from '../utils/url';

// Меню й соцмережі — спільні з навбаром (src/data/navbar.ts)
export default {
  links: nav.links,
  social: nav.social,
  phone: nav.phone,
  email: { label: 'info@renova-house.ua', href: 'mailto:info@renova-house.ua' },
  copyright: '© 2026 Renova House',
  privacy: { label: 'Privacy Policy', href: withBase('/privacy') },
  developer: { label: 'Developed by NXFFUX DESIGN', href: 'https://nxffux.framer.website/' },
  brand: 'Renova House',
};
