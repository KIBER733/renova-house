import type { ImageMetadata } from 'astro';
import cosmetics from '../assets/icons/big-cosmetics.svg';
import fullRenovation from '../assets/icons/big-full-renovation.svg';
import design from '../assets/icons/big-design.svg';
import drawing from '../assets/icons/big-drawing.svg';
import badge from '../assets/icons/big-badge.svg';
import cog from '../assets/icons/big-cog.svg';
import question from '../assets/icons/big-question.svg';
import en from '../content/services.json'; // редагується в адмінці
import uk from '../content/uk/services.json';
import { image, optionalImage } from '../utils/image';
import type { Locale } from '../utils/i18n';

// Назви іконок — як у полі «Іконка» в .pages.yml
const icons: Record<string, ImageMetadata> = { cosmetics, renovation: fullRenovation, design, drawing, badge, cog };

const text = {
  en: {
    title: [{ text: 'What' }, { text: 'we do', accent: true }],
    text: 'Choose the renovation format that fits you, from a light interior refresh to a full redesign of the layout.',
  },
  uk: {
    title: [{ text: 'Що' }, { text: 'ми робимо', accent: true }],
    text: 'Оберіть формат ремонту, який підходить саме вам: від легкого оновлення інтер’єру до повного перепланування.',
  },
};

export default (locale: Locale) => {
  const content = { en, uk }[locale];
  return {
    ...text[locale],
    items: content.items.map((item) => ({
      icon: icons[item.icon] ?? cog,
      title: item.title,
      text: item.text,
      tag: item.tag,
      image: optionalImage(item.image), // фото-фон картки, необов'язкове
    })),
    cta: {
      icon: question,
      image: { src: image(content.cta.image), alt: '' },
      title: content.cta.title,
      button: { label: content.cta.button, formTopic: 'engineer' },
    },
  };
};
