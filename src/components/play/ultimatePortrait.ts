import { berithArt } from './berithArt';
import dakotaUltimate from '@/assets/characters/dakota-ultimate.png';
import aloisUltimate from '@/assets/characters/alois-ultimate.png';
import { volkarArt } from './volkarArt';
export function ultimatePortrait(name: string, photographic: boolean) {
  if (name === 'Lindi' || name === 'Rita') return berithArt(name.toLowerCase() + '-ultimate').src;
  if (name !== 'Dakota' && name !== 'Alois') return undefined;
  return photographic
    ? volkarArt(name.toLowerCase() + '-ultimate').src
    : name === 'Dakota'
      ? dakotaUltimate
      : aloisUltimate;
}
