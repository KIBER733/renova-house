import logo from '../assets/icons/logo.svg';
import instagram from '../assets/icons/instagram.svg';
import facebook from '../assets/icons/facebook.svg';
import youtube from '../assets/icons/youtube.svg';
import linkedin from '../assets/icons/linkedin.svg';

export default {
  logo: { src: logo, alt: 'Renova House', href: '/' },
  phone: { label: '+380 (97) 333-33-33', href: 'tel:+380973333333' },
  menuLabel: 'Open menu',
  closeLabel: 'Close menu',
  links: [
    { label: 'Services', href: '/#services' },
    { label: 'Projects', href: '/#results' },
    { label: 'Why we', href: '/#trust' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Contact us', href: '/#contact' },
  ],
  socialTitle: 'Follow us',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/nxffux/', icon: instagram },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: facebook },
    { label: 'YouTube', href: 'https://www.youtube.com/', icon: youtube },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nxffux/', icon: linkedin },
  ],
};
