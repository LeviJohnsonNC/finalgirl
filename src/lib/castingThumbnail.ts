import { getBoxArtThumbnail, getCharacterThumbnail } from '@/types/gameData';

// Resolve by the actual chosen asset, after official-art fallbacks and the
// dedicated killer portrait overrides. Importing a URL does not fetch the file.
const sources = import.meta.glob<string>(
  ['../assets/characters/**/*.png', '../assets/locations/**/*.png', '../assets/casting-killers/*.webp'],
  { eager: true, import: 'default' },
);
const previews = import.meta.glob<string>('../assets/casting-thumbnails/**/*.webp', { eager: true, import: 'default' });
const thumbnails = new Map<string, string>();
for (const [path, source] of Object.entries(sources)) {
  const preview = previews[path.replace('/assets/', '/assets/casting-thumbnails/').replace(/\.png$/, '.webp')];
  if (preview) thumbnails.set(source, preview);
}

export function castingThumbnail(source: string) {
  return thumbnails.get(source) ?? getCharacterThumbnail(getBoxArtThumbnail(source)) ?? source;
}
