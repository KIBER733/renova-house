import { withBase } from '../utils/url';
export default {
  text: 'We use cookies to enhance your experience, analyze site traffic and deliver personalized content. Read our',
  link: { label: 'Privacy Policy', href: withBase('/privacy') },
  accept: 'Accept',
  decline: 'Decline',
  storageKey: 'renova-cookies', // localStorage: 'accepted' | 'declined'
};
