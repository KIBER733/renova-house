import p1b from '../assets/images/results/p1-before.jpg';
import p1a from '../assets/images/results/p1-after.png';
import p2b from '../assets/images/results/p2-before.jpg';
import p2a from '../assets/images/results/p2-after.png';
import p3b from '../assets/images/results/p3-before.jpg';
import p3a from '../assets/images/results/p3-after.png';
import p4b from '../assets/images/results/p4-before.jpg';
import p4a from '../assets/images/results/p4-after.png';
import t1Photo from '../assets/images/testimonials/t1-photo.jpg';
import t1Video from '../assets/images/testimonials/t1-video.jpg';
import t2Photo from '../assets/images/testimonials/t2-photo.jpg';
import t3Photo from '../assets/images/testimonials/t3-photo.jpg';
import drag from '../assets/icons/drag.svg';
import play from '../assets/icons/play.svg';
import smile from '../assets/icons/big-emoji-smile.svg';

const projects = [
  {
    type: 'Full renovation',
    timeline: '9 weeks',
    budget: 'from $20,000',
    title: 'Two-bedroom apartment — 58 m², Renova House',
    scope: 'Completed a full turnkey renovation featuring black aluminum-framed panoramic windows and smooth matte-painted walls. Built a custom microcement fireplace surround with concealed TV wiring and recessed ceiling spotlights. Finished the flooring with wide-plank natural oak engineered hardwood.',
    before: p1b,
    after: p1a,
  },
  {
    type: 'Designer renovation',
    timeline: '6 weeks',
    budget: 'from $10,000',
    title: 'Compact Industrial Kitchen Studio — 16 m²',
    scope: 'Executed a full renovation zoning the prep area and dining island in a minimalist industrial aesthetic. Finished the backsplash wall in moisture-resistant concrete-effect plaster and poured seamless microcement flooring. Installed dark wood-veneer cabinetry topped with dark terrazzo countertops and integrated glass-cabinet lighting.',
    before: p2b,
    after: p2a,
  },
  {
    type: 'Full renovation',
    timeline: '2 months',
    budget: 'from $30,000',
    title: 'Scandinavian Open-Plan Kitchen & Living Area — 28 m²',
    scope: 'Reconfigured the layout to merge the dining and lounge zones alongside a complete upgrade of mechanical and electrical systems. Clad the ceiling and floor in natural oak veneer and parquet with integrated black track lighting and recessed fixtures. Installed a custom floor-to-ceiling veneer kitchen with handless cabinetry.',
    before: p3b,
    after: p3a,
  },
  {
    type: 'Full renovation',
    timeline: '3 months',
    budget: 'from $15,000',
    title: 'Lounge & Library with Accent Niche — 22 m²',
    scope: 'Applied textured decorative plaster across the walls, highlighting a deep architectural niche and structural ceiling beams. Laid classic oak herringbone parquet and fitted custom full-height doors and trim in a matching wood tone. Designed a layered lighting scheme with concealed warm LED strips along the floating shelf and built-in bookcases.',
    before: p4b,
    after: p4a,
  },
];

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
  // TODO: проєкти 5–8 — тимчасові копії, замінити реальними.
  projects: [...projects, ...projects],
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
