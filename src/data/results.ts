import content from '../content/projects.json'; // редагується в адмінці
import { image } from '../utils/image';
import t1Photo from '../assets/images/testimonials/t1-photo.jpg';
import t1Video from '../assets/images/testimonials/t1-video.jpg';
import t2Photo from '../assets/images/testimonials/t2-photo.jpg';
import t3Photo from '../assets/images/testimonials/t3-photo.jpg';
import drag from '../assets/icons/drag.svg';
import play from '../assets/icons/play.svg';
import smile from '../assets/icons/big-emoji-smile.svg';

const projects = content.items.map((p) => ({
  type: p.type,
  timeline: p.timeline,
  budget: p.budget ?? '',
  title: p.title,
  scope: p.text,
  before: image(p.before),
  after: image(p.after),
}));

export default {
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
  dragIcon: drag,
  // Перші 4 — видимі, решта — по «Show more».
  // TODO: проєкти 5–8 у projects.json — тимчасові копії, замінити реальними.
  projects,
  testimonials: {
    title: 'See what our clients say',
    playIcon: play,
    playLabel: 'Play video testimonial',
    // extra: true — показуються по «Show more».
    // TODO: відгуки з extra — тимчасові копії, замінити реальними; youtubeId — вставити ID відео.
    items: [
      { kind: 'video', photo: t1Photo, cover: t1Video, youtubeId: '', author: 'Michael Prokopenko, Kyiv, 1 bedroom — 30 m²' },
      { kind: 'text', photo: t2Photo, quote: 'Full turnkey renovation with zero hidden fees—the final invoice matched the initial estimate down to the dollar. Weekly photo reports saved us dozens of trips to the site.', author: 'Andrew Morozov, 2-Bedroom Apartment — 64 m²' },
      { kind: 'text', photo: t3Photo, quote: 'The crew finished 4 days ahead of schedule and nailed every detail of our design project, from flush tile transitions to hidden lighting.', author: 'Elena & Dmytro Kravchenko, 1-Bedroom Apartment — 52 m²' },
      { kind: 'text', extra: true, photo: t2Photo, quote: 'Full turnkey renovation with zero hidden fees—the final invoice matched the initial estimate down to the dollar. Weekly photo reports saved us dozens of trips to the site.', author: 'Andrew Morozov, 2-Bedroom Apartment — 64 m²' },
      { kind: 'video', extra: true, photo: t1Photo, cover: t1Video, youtubeId: '', author: 'Michael Prokopenko, Kyiv, 1 bedroom — 30 m²' },
      { kind: 'text', extra: true, photo: t3Photo, quote: 'The crew finished 4 days ahead of schedule and nailed every detail of our design project, from flush tile transitions to hidden lighting.', author: 'Elena & Dmytro Kravchenko, 1-Bedroom Apartment — 52 m²' },
      { kind: 'text', extra: true, photo: t2Photo, quote: 'Full turnkey renovation with zero hidden fees—the final invoice matched the initial estimate down to the dollar. Weekly photo reports saved us dozens of trips to the site.', author: 'Andrew Morozov, 2-Bedroom Apartment — 64 m²' },
    ],
    more: {
      icon: smile,
      text: 'Curious about other testimonials? Check them by clicking on button below.',
    },
  },
};
