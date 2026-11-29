import header from '@/assets/play/banners/pesadilla-verde.webp';
import type { ModuleArt } from './ModuleArtwork';
import type { ModuleState } from '../../../supabase/functions/_shared/play/modules';

const photos = import.meta.glob<string>('../../assets/play/photos/pesadilla/*.webp', {
  eager: true, import: 'default',
});

const focalPositions: Record<string, string> = {
  archeologist: '54% 16%',
  'archeologist-killed': '59% 23%',
  'archeologist-saved': '37% 22%',
  'cave-fallen': '49% 43%',
  'cave-intact': '53% 43%',
  'huey-away': '56% 49%',
  'huey-grounded': '56% 49%',
  idol: '46% 48%',
  'patrol-range': '28% 50%',
  'patrol-trained': '46% 50%',
  'piranhas-central': '50% 56%',
  'piranhas-upper': '63% 42%',
  rain: '54% 53%',
  rebel: '47% 17%',
  'rebel-killed': '64% 20%',
  'rebel-saved': '48% 17%',
  river: '56% 53%',
  rivermaster: '49% 66%',
  'temple-active': '48% 35%',
  'temple-clear': '48% 35%',
  weathers: '48% 14%',
  'weathers-killed': '50% 15%',
  'weathers-saved': '52% 14%',
};

export function pesadillaArt(name: string): ModuleArt {
  if (name === 'header') return { src: header, position: '50% 53%' };
  return {
    src: photos[`../../assets/play/photos/pesadilla/${name}.webp`] ?? header,
    position: focalPositions[name] ?? '50% 50%',
  };
}

const upgradeScenes = {
  moveExtra: 'patrol-move-extra',
  attackExtra: 'patrol-attack-extra',
  saving: 'patrol-saving',
  range: 'patrol-range',
  damage: 'patrol-damage',
  friendly: 'patrol-trained',
};

/** Keep order stable while upgrades are added, relocked, or replayed. */
export function pesadillaPatrolScenes(state: ModuleState): string[] {
  const scenes = Object.entries(upgradeScenes)
    .filter(([id]) => state['upgrade.' + id] === true)
    .map(([, scene]) => scene);
  return scenes.length ? scenes : ['patrol'];
}
