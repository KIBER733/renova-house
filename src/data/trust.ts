import content from '../content/trust.json'; // редагується в адмінці
import { image, optionalImage } from '../utils/image';

export default {
  title: [{ text: 'Why clients' }, { text: 'trust us', accent: true }],
  // image — картка з темним фото-фоном
  reasons: content.items.map((item) => ({ title: item.title, text: item.text, image: optionalImage(item.image) })),
  cta: {
    image: { src: image(content.cta.image), alt: '' },
    title: content.cta.title,
    button: { label: content.cta.button, formTopic: 'cost' },
  },
};
