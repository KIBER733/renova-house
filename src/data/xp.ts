import en from '../content/figures.json'; // редагується в адмінці
import uk from '../content/uk/figures.json';
import type { Locale } from '../utils/i18n';
import photo1 from '../assets/images/xp-1.jpg';
import photo2 from '../assets/images/xp-2.jpg';
import photo3 from '../assets/images/xp-3.jpg';

const text = {
  en: {
    title: [{ text: 'Experience', accent: true }, { text: 'you can verify' }],
    text: 'We work under a contract, with stage-by-stage payments and an acceptance act for every stage.',
    alts: ['Dining area with chandelier and marble table', 'Bright kitchen with wooden island', 'Modern kitchen with dark cabinets'],
  },
  uk: {
    title: [{ text: 'Досвід, ', accent: true, inline: true }, { text: 'який', inline: true }, { text: 'можна перевірити' }],
    text: 'Працюємо за договором, з поетапною оплатою та актом приймання на кожному етапі.',
    alts: ['Обідня зона з люстрою та мармуровим столом', 'Світла кухня з дерев’яним островом', 'Сучасна кухня з темними фасадами'],
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  // «12» + «years» → «12 years», «850» + «+» → «850+»
  const figures = { en, uk }[locale].items.map(({ number, unit = '', description }) => ({
    type: 'figure' as const,
    value: number + (/^\p{L}/u.test(unit) ? ' ' : '') + unit,
    label: description,
  }));

  // Комірки сітки 4×2 зліва направо, зверху вниз.
  return {
    title: t.title,
    text: t.text,
    cells: [
      figures[0],
      { type: 'image' as const, src: photo3, alt: t.alts[0] },
      figures[1],
      { type: 'image' as const, src: photo1, alt: t.alts[1] },
      figures[2],
      figures[3],
      { type: 'image' as const, src: photo2, alt: t.alts[2] },
      figures[4],
    ],
  };
};
