import content from '../content/figures.json'; // редагується в адмінці
import photo1 from '../assets/images/xp-1.jpg';
import photo2 from '../assets/images/xp-2.jpg';
import photo3 from '../assets/images/xp-3.jpg';

// «12» + «years» → «12 years», «850» + «+» → «850+»
const figures = content.items.map(({ number, unit = '', description }) => ({
  type: 'figure' as const,
  value: number + (/^\p{L}/u.test(unit) ? ' ' : '') + unit,
  label: description,
}));

// Комірки сітки 4×2 зліва направо, зверху вниз.
export default {
  title: [
    { text: 'Experience', accent: true },
    { text: 'you can verify' },
  ],
  text: 'We work under a contract, with stage-by-stage payments and an acceptance act for every stage.',
  cells: [
    figures[0],
    { type: 'image' as const, src: photo3, alt: 'Dining area with chandelier and marble table' },
    figures[1],
    { type: 'image' as const, src: photo1, alt: 'Bright kitchen with wooden island' },
    figures[2],
    figures[3],
    { type: 'image' as const, src: photo2, alt: 'Modern kitchen with dark cabinets' },
    figures[4],
  ],
};
