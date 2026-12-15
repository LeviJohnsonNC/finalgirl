import type { ModuleArt } from './ModuleArtwork';

const photos = import.meta.glob<string>('../../assets/play/photos/destiny/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function destinyArt(id: string, thumb = false): ModuleArt {
  const key = '../../assets/play/photos/destiny/' + id;
  return {
    src: photos[key + (thumb ? '-thumb.webp' : '.webp')],
    fit: 'slice',
    position: id === 'banner' ? '72% 55%' : id === 'coaster' ? '50% 19%' : '50% 44%',
  };
}
