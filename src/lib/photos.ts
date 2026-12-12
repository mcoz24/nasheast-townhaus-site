import type { ImageMetadata } from 'astro';
import gallery from '../data/gallery.json';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

// Content files may store "rooftop.jpg" or a full path from the CMS; match on the file name.
const byName = new Map(Object.entries(files).map(([k, v]) => [k.split('/').pop()!.toLowerCase(), v.default]));

export function photo(name: string): ImageMetadata {
  const key = (name || '').split('/').pop()!.toLowerCase();
  const img = byName.get(key);
  if (!img) throw new Error(`Photo not found: ${name}. Upload it to src/assets/photos.`);
  return img;
}

export function altFor(name: string): string {
  const key = (name || '').split('/').pop()!.toLowerCase();
  return gallery.photos.find((p) => p.image.split('/').pop()!.toLowerCase() === key)?.alt ?? 'Nash East Townhaus';
}

export function milesBetween(a: [number, number], b: [number, number]) {
  const R = 3958.8, r = Math.PI / 180;
  const dLat = (b[0] - a[0]) * r, dLng = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
