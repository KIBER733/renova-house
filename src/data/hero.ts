import content from '../content/hero.json'; // редагується в адмінці
import { image } from '../utils/image';
import { withBase } from '../utils/url';

export default {
  image: { src: image(content.image), alt: content.imageAlt ?? '' }, // показується, поки вантажиться відео
  video: withBase('/videos/hero.mp4'), // фонове відео, public/videos
  title: content.title.split('\n').map((line) => line.trim()).filter(Boolean), // рядок поля = рядок заголовка
  text: content.text,
  options: [
    'Up to 5 years warranty on all work',
    'Transparent estimate with no hidden extra costs',
    'Personal site manager on every project',
  ],
  buttons: {
    primary: { label: content.button, formTopic: 'cost' },
    ghost: { label: content.buttonSecondary, href: '#results' },
  },
};
