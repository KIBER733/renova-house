import photo1 from '../assets/images/xp-1.jpg';
import photo2 from '../assets/images/xp-2.jpg';
import photo3 from '../assets/images/xp-3.jpg';

// Комірки сітки 4×2 зліва направо, зверху вниз.
export default {
  title: [
    { text: 'Experience', accent: true },
    { text: 'you can verify' },
  ],
  text: 'We work under a contract, with stage-by-stage payments and an acceptance act for every stage.',
  cells: [
    { type: 'figure', value: '12 years', label: 'In the renovation market' },
    { type: 'image', src: photo3, alt: 'Dining area with chandelier and marble table' },
    { type: 'figure', value: '5 years', label: 'Warranty on work' },
    { type: 'image', src: photo1, alt: 'Bright kitchen with wooden island' },
    { type: 'figure', value: '850+', label: 'Apartments delivered' },
    { type: 'figure', value: '98%', label: 'Projects completed on time' },
    { type: 'image', src: photo2, alt: 'Modern kitchen with dark cabinets' },
    { type: 'figure', value: '40+', label: 'In-house specialists' },
  ],
} as const;
