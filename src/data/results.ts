import en from '../content/projects.json'; // редагується в адмінці
import uk from '../content/uk/projects.json';
import { image } from '../utils/image';
import type { Locale } from '../utils/i18n';
import t1Photo from '../assets/images/testimonials/t1-photo.jpg';
import t1Video from '../assets/images/testimonials/t1-video.jpg';
import t2Photo from '../assets/images/testimonials/t2-photo.jpg';
import t3Photo from '../assets/images/testimonials/t3-photo.jpg';
import drag from '../assets/icons/drag.svg';
import play from '../assets/icons/play.svg';
import smile from '../assets/icons/big-emoji-smile.svg';

const text = {
  en: {
    title: [{ text: 'Results', accent: true }, { text: 'you can see' }],
    text: 'Real client apartments: before and after photos, timeline, budget and scope of work.',
    labels: {
      before: 'Before',
      after: 'After',
      sliderLabel: 'Drag to compare before and after',
      type: 'Renovation type',
      timeline: 'Timeline',
      budget: 'Budget',
      scope: 'Scope',
      showMore: 'Show more',
      showLess: 'Show less',
    },
    testimonials: {
      title: 'See what our clients say',
      playLabel: 'Play video testimonial',
      authors: ['Michael Prokopenko, Kyiv, 1 bedroom — 30 m²', 'Andrew Morozov, 2-Bedroom Apartment — 64 m²', 'Elena & Dmytro Kravchenko, 1-Bedroom Apartment — 52 m²'],
      quotes: [
        'Full turnkey renovation with zero hidden fees—the final invoice matched the initial estimate down to the dollar. Weekly photo reports saved us dozens of trips to the site.',
        'The crew finished 4 days ahead of schedule and nailed every detail of our design project, from flush tile transitions to hidden lighting.',
      ],
      more: 'Curious about other testimonials? Check them by clicking on button below.',
    },
  },
  uk: {
    title: [{ text: 'Результати,', accent: true }, { text: 'які видно' }],
    text: 'Реальні квартири клієнтів: фото до та після, терміни, бюджет і обсяг робіт.',
    labels: {
      before: 'До',
      after: 'Після',
      sliderLabel: 'Потягніть, щоб порівняти до та після',
      type: 'Вид ремонту',
      timeline: 'Термін',
      budget: 'Бюджет',
      scope: 'Обсяг робіт',
      showMore: 'Показати більше',
      showLess: 'Згорнути',
    },
    testimonials: {
      title: 'Що клієнти говорять про нас',
      playLabel: 'Відтворити відеовідгук',
      authors: ['Михайло Прокопенко, Київ, однокімнатна — 30 м²', 'Андрій Морозов, двокімнатна квартира — 64 м²', 'Олена й Дмитро Кравченки, однокімнатна квартира — 52 м²'],
      quotes: [
        'Ремонт під ключ без жодних прихованих платежів — фінальний рахунок збігся з початковим кошторисом до долара. Щотижневі фотозвіти заощадили нам десятки поїздок на об’єкт.',
        'Бригада завершила на 4 дні раніше строку й бездоганно втілила кожну деталь дизайн-проєкту — від рівних стиків плитки до прихованого освітлення.',
      ],
      more: 'Цікавлять інші відгуки? Перегляньте їх, натиснувши кнопку нижче.',
    },
  },
};

export default (locale: Locale) => {
  const t = text[locale];
  const tt = t.testimonials;
  const projects = { en, uk }[locale].items.map((p) => ({
    type: p.type,
    timeline: p.timeline,
    budget: p.budget ?? '',
    title: p.title,
    scope: p.text,
    before: image(p.before),
    after: image(p.after),
  }));
  const video = { kind: 'video', photo: t1Photo, cover: t1Video, youtubeId: '', author: tt.authors[0] };
  const quote1 = { kind: 'text', photo: t2Photo, quote: tt.quotes[0], author: tt.authors[1] };
  const quote2 = { kind: 'text', photo: t3Photo, quote: tt.quotes[1], author: tt.authors[2] };

  return {
    title: t.title,
    text: t.text,
    labels: t.labels,
    dragIcon: drag,
    // Перші 4 — видимі, решта — по «Show more».
    // TODO: проєкти 5–8 у projects.json — тимчасові копії, замінити реальними.
    projects,
    testimonials: {
      title: tt.title,
      playIcon: play,
      playLabel: tt.playLabel,
      // extra: true — показуються по «Show more».
      // TODO: відгуки з extra — тимчасові копії, замінити реальними; youtubeId — вставити ID відео.
      items: [
        video,
        quote1,
        quote2,
        { ...quote1, extra: true },
        { ...video, extra: true },
        { ...quote2, extra: true },
        { ...quote1, extra: true },
      ],
      more: {
        icon: smile,
        text: tt.more,
      },
    },
  };
};
