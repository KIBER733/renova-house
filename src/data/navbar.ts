import { withBase } from '../utils/url';
import header from '../content/header.json'; // редагується в адмінці
import { telHref } from '../utils/contacts';
import logo from '../assets/icons/logo.svg';
import instagram from '../assets/icons/instagram.svg';
import facebook from '../assets/icons/facebook.svg';
import youtube from '../assets/icons/youtube.svg';
import linkedin from '../assets/icons/linkedin.svg';

export default {
  logo: { src: logo, alt: 'Renova House', href: withBase('/') },
  phone: { label: header.phone, href: telHref(header.phone) },
  menuLabel: 'Open menu',
  closeLabel: 'Close menu',
  links: [
    { label: 'Services', href: withBase('/#services') },
    { label: 'Projects', href: withBase('/#results') },
    { label: 'Why we', href: withBase('/#trust') },
    { label: 'FAQ', href: withBase('/#faq') },
    { label: 'Contact us', href: withBase('/#contact') },
  ],
  socialTitle: 'Follow us',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/nxffux/', icon: instagram },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: facebook },
    { label: 'YouTube', href: 'https://www.youtube.com/', icon: youtube },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nxffux/', icon: linkedin },
  ],
};
