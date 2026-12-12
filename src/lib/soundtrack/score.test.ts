import { describe, expect, it, vi } from 'vitest';
import { FEATURE_FILMS } from '@/types/gameData';
import { newPlayEvent, summarizePlay } from '@/lib/play/events';
import { claimNarrator, narrationActive, setNarratorPaused, subscribeToNarration } from '@/lib/play/narrationCoordinator';
import { activeRescue, arrangement, scoreMix } from './score';

const quiet = { darkPower: false, finale: false };

describe('living score', () => {
  it('keeps location and killer motifs independent across the catalog', () => {
    const fallback = arrangement('', '');
    const named = FEATURE_FILMS.filter(film => film.killer !== 'TBD');
    for (const { killer, location } of named) {
      const { scene, theme } = arrangement(killer, location);
      expect(theme, killer).not.toEqual(fallback.theme);
      if (location) expect(scene, location).not.toEqual(fallback.scene);
      expect(arrangement(killer, 'USS Konrad').theme).toEqual(theme);
      expect(arrangement('Destiny', location).scene).toEqual(scene);
    }
    expect(arrangement('Destiny', 'Camp Happy Trails')).toMatchObject({
      theme: { voice: 'clock' }, scene: { texture: 'lake' },
    });
    expect(arrangement('Hans', 'USS Konrad')).toMatchObject({
      theme: { voice: 'steps' }, scene: { texture: 'ship' },
    });
  });

  it('only adds pressure for observed values, including zero health', () => {
    expect(scoreMix(quiet)).toMatchObject({ heart: 0, shadow: 0, pulse: 0 });
    const levels = Array.from({ length: 8 }, (_, horror) => scoreMix({ ...quiet, horror }).pulse);
    expect(levels.every((level, i) => !i || level > levels[i - 1])).toBe(true);
    const urgent = scoreMix({ ...quiet, health: 1 });
    const low = scoreMix({ ...quiet, health: 2 });
    expect(urgent.heart).toBeGreaterThan(low.heart);
    expect(urgent.clock).toBeLessThan(low.clock);
    expect(scoreMix({ ...quiet, health: 0 })).toEqual(urgent);
    expect(scoreMix({ ...quiet, darkPower: true }).shadow).toBeGreaterThan(0);
    expect(scoreMix({ ...quiet, finale: true }).shadow).toBeGreaterThan(0);
    expect(scoreMix({ darkPower: true, finale: true, health: 1, horror: 7 }).pulse).toBe(1);
  });

  it('requires a matching local save and follows accepted reductions and Undo', () => {
    const start = newPlayEvent({ kind: 'start', killed: 0, round: null, saved: 2 });
    const save = newPlayEvent({ kind: 'saved', quantity: 1 });
    const adjust = newPlayEvent({ kind: 'adjust', killed: 0, round: null, saved: 5 });
    expect(activeRescue(summarizePlay([start, save]))).toBeUndefined();
    expect(activeRescue(summarizePlay([start, adjust]), adjust.id)).toBeUndefined();
    expect(activeRescue(summarizePlay([start, save]), save.id)).toBe(save.id);
    for (const kind of ['undo', 'reduce'] as const) {
      const log = [start, save, newPlayEvent({ kind, target: save.id })];
      expect(activeRescue(summarizePlay(log), save.id)).toBeUndefined();
    }
  });

  it('follows only the current narrator across pause, handoff and late cleanup', () => {
    const changes: boolean[] = [];
    const unsubscribe = subscribeToNarration(() => changes.push(narrationActive()));
    const first = vi.fn(), second = vi.fn();
    const release = claimNarrator(first);
    setNarratorPaused(first, true);
    const finish = claimNarrator(second);
    release();
    setNarratorPaused(first, true);
    expect(first).toHaveBeenCalledOnce();
    expect(narrationActive()).toBe(true);
    finish();
    unsubscribe();
    expect(changes).toEqual([true, false, true, false]);
  });
});
