import reasonImage from '../assets/images/trust-reason.png';
import ctaImage from '../assets/images/trust-cta.png';

export default {
  title: [{ text: 'Why clients' }, { text: 'trust us', accent: true }],
  // image — картка з темним фото-фоном
  reasons: [
    { title: 'Fixed estimate', text: "The price is written into the contract and doesn't grow during the project. Any changes are agreed in writing." },
    { title: 'Deadlines in the contract', text: 'For every day of delay caused by us, we pay a penalty.', image: reasonImage },
    { title: 'Personal site manager', text: 'One responsible person is in touch every day and sends photo reports at each stage.' },
    { title: 'Stage-by-stage payment', text: 'You pay only for accepted results, not everything upfront.' },
    { title: 'Up to 5 years warranty', text: 'We fix any defects for free, with written commitments in the contract.' },
    { title: 'In-house teams', text: "We don't outsource to subcontractors, so we're accountable for quality at every stage." },
    { title: 'Online monitoring', text: 'An app or chat with photos and videos from the site, so you can follow progress from anywhere.' },
  ],
  cta: {
    image: { src: ctaImage, alt: '' },
    title: 'Find out the price of your renovation',
    button: { label: 'Get estimate', formTopic: 'cost' },
  },
};
