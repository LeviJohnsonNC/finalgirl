import banner from '@/assets/play/banners/larmes-abbey.webp';

const photos = import.meta.glob<string>('../../assets/play/photos/abbey/*.webp', {
  eager: true,
  import: 'default',
});
export const abbeyArt = (name: string) => ({
  position: '50% center',
  src: name === 'header' ? banner : photos['../../assets/play/photos/abbey/' + name + '.webp'],
});
