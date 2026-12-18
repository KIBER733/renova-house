import en from '../content/hero.json'; // редагується в адмінці
import uk from '../content/uk/hero.json';
import { image } from '../utils/image';
import { withBase } from '../utils/url';
import type { Locale } from '../utils/i18n';

const options = {
  en: [
    'Up to 5 years warranty on all work',
    'Transparent estimate with no hidden extra costs',
    'Personal site manager on every project',
  ],
  uk: [
    'Гарантія до 5 років на всі роботи',
    'Прозорий кошторис без прихованих доплат',
    'Особистий менеджер на кожному об’єкті',
  ],
};

export default (locale: Locale) => {
  const content = { en, uk }[locale];
  return {
    image: { src: image(content.image), alt: content.imageAlt ?? '' }, // показується, поки вантажиться відео
    video: withBase('/videos/hero.mp4'), // фонове відео, public/videos
    title: content.title.split('\n').map((line) => line.trim()).filter(Boolean), // рядок поля = рядок заголовка
    text: content.text,
    options: options[locale],
    buttons: {
      primary: { label: content.button, formTopic: 'cost' },
      ghost: { label: content.buttonSecondary, href: '#results' },
    },
  };
};
