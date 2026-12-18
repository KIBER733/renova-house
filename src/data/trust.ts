import en from '../content/trust.json'; // редагується в адмінці
import uk from '../content/uk/trust.json';
import { image, optionalImage } from '../utils/image';
import type { Locale } from '../utils/i18n';

const titles = {
  en: [{ text: 'Why clients' }, { text: 'trust us', accent: true }],
  uk: [{ text: 'Чому клієнти' }, { text: 'нам довіряють', accent: true }],
};

export default (locale: Locale) => {
  const content = { en, uk }[locale];
  return {
    title: titles[locale],
    // image — картка з темним фото-фоном
    reasons: content.items.map((item) => ({ title: item.title, text: item.text, image: optionalImage(item.image) })),
    cta: {
      image: { src: image(content.cta.image), alt: '' },
      title: content.cta.title,
      button: { label: content.cta.button, formTopic: 'cost' },
    },
  };
};
