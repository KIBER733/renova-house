import type { ImageMetadata } from 'astro';

// Зображення з адмінки (Pages CMS) лежать у public/images. Беремо їх через збірку:
// Astro сам оптимізує розмір і підставляє base у шлях (GitHub Pages)
const files = import.meta.glob<{ default: ImageMetadata }>('/public/images/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true });

/** Шлях з адмінки ('/images/hero.jpg') → зображення для <Image> */
export function image(path: string): ImageMetadata {
  const file = files[`/public${path}`];
  if (!file) throw new Error(`Немає зображення "${path}" у public/images`);
  return file.default;
}

/** Те саме для необов'язкового зображення */
export const optionalImage = (path?: string) => (path ? image(path) : undefined);
