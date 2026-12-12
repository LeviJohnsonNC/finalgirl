import { describe, expect, it } from 'vitest';
import { CHARACTER_IMAGES, CHARACTER_IMAGES_AI, FEATURE_FILMS, LOCATION_IMAGES, LOCATION_IMAGES_AI } from '@/types/gameData';
import { castingKillerArt } from './castingKillerArt';
import { castingThumbnail } from './castingThumbnail';

describe('casting previews', () => {
  for (const [preference, characters, locations] of [
    ['official', CHARACTER_IMAGES, LOCATION_IMAGES],
    ['photographic', CHARACTER_IMAGES_AI, LOCATION_IMAGES_AI],
  ] as const) {
    it(`keeps ${preference} identities and selected killer compositions on the shelf`, () => {
      const sources = new Set<string>();
      for (const film of FEATURE_FILMS) {
        if (film.killer === 'TBD') continue;
        const killer = characters[film.killer];
        if (killer) sources.add(castingKillerArt(film.killer, killer, 'picker').src);
        for (const girl of film.finalGirls) if (characters[girl]) sources.add(characters[girl]);
        if (film.location && locations[film.location]) sources.add(locations[film.location]);
      }
      expect(sources.size).toBeGreaterThan(80);
      for (const source of sources) {
        expect(castingThumbnail(source), source).toBe(
          source.replace('/assets/', '/assets/casting-thumbnails/').replace(/\.png$/, '.webp'),
        );
      }
    });
  }
});
