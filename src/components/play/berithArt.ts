import type { ModuleArt } from './ModuleArtwork';
const photos = import.meta.glob<string>('../../assets/play/photos/berith/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});
const positions: Record<string, string> = {
  banner: '74% 38%',
  possessed: '60% 10%',
  heavenly: '63% 26%',
  hellish: '63% 26%',
  restored: '63% 0%',
  lost: '25% 48%',
  expelled: '78% 70%',
  alive: '50% 0%',
  wants: '50% 17%',
  satanic: '46% 20%',
  earth: '50% 23%',
  spiritual: '55% 24%',
};
export function berithArt(id: string, small = false): ModuleArt {
  return {
    src: photos['../../assets/play/photos/berith/' + (small ? 'thumbs/' : '') + id + '.webp'],
    position: positions[id] ?? '60% 40%',
    fit: 'slice',
  };
}
