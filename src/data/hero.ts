import image from '../assets/images/hero.jpg';

export default {
  image: { src: image, alt: 'Renovated living room with open kitchen' },
  title: ['Turnkey', 'apartment renovation', 'with a fixed price', 'and deadline'],
  text: 'We take care of everything, from measurements and design to post-construction cleaning. You pay under the contract and get your apartment on the promised date.',
  options: [
    'Up to 5 years warranty on all work',
    'Transparent estimate with no hidden extra costs',
    'Personal site manager on every project',
  ],
  buttons: {
    primary: { label: 'Calculate the cost', formTopic: 'cost' },
    ghost: { label: 'View our work', href: '#results' },
  },
};
