import { withBase } from '../utils/url';
export default {
  label: 'Cookie consent', // назва вікна для читалок екрана
  text: 'We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our',
  link: { label: 'Privacy Policy', href: withBase('/privacy') },
  accept: 'Accept',
  decline: 'Decline',
  storageKey: 'renova-cookies', // localStorage: 'accepted' | 'declined'
};
