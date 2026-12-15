import { describe, expect, it } from 'vitest';
import { endingFacts } from '../../../supabase/functions/_shared/storyFacts';
import {
  canConDamageKiller,
  conFinaleRevealed,
  conTrackerChanges,
  type ConAction,
} from '../../../supabase/functions/_shared/play/megabgcon';
import { moduleDefinitions } from '@/components/play/moduleDefinitions';
import { bloodlustBackground } from '@/components/play/bloodlustPresentation';
import { destinyArt } from '@/components/play/destinyArt';
import { getFinalGirlReference } from '@/data/finalGirlReferences';
import { destinyRules } from '@/data/rules/destinyRules';
import { findPlayCard, suggestedDeathCards } from './catalog';
import { deathPrompt } from '../../../supabase/functions/_shared/deathPrompt';
import { getStoryRequestRules } from '../storyRequestContext';
import { deathFacts, deathSignature, deathSignatures } from './death';
import { playStartingValues } from './defaults';
import {
  CONSEQUENCES,
  DESTINY_CARDS,
  DESTINY_TERRORS,
  FRIENDS,
  ORDERS,
  PUNISHMENTS,
  destinyObservation,
  destinyParent,
  destinySummary,
  type DestinyChoice,
} from './destiny';
import {
  canChangeDeathCount,
  canUndoDestiny,
  decrementPlay,
  newPlayEvent,
  playStoryBeats,
  summarizePlay,
  validPlayLog,
  type PlayEvent,
} from './events';
import { moduleState } from './modules';

const cast = { killer: 'Destiny', finalGirl: 'Gabrielle', location: 'Camp Happy Trails' };
const start = () => [newPlayEvent({ kind: 'start', saved: 0, killed: 0, round: 1 })];
const state = (log: PlayEvent[]) => moduleState(summarizePlay(log).entries, 'destiny');
function make(log: PlayEvent[], choice: DestinyChoice) {
  const parent = destinyParent(summarizePlay(log).entries, choice);
  return newPlayEvent(destinyObservation({ ...choice, parent })!);
}
const wrong = { op: 'wrong', subject: 'rebel', other: 'cheerleader' } as const;

describe('Terror From Destiny', () => {
  it('keeps the selected premonition and cast in the story without overwriting roles', () => {
    const log = start();
    const e = make(log, wrong);
    const facts = deathFacts(cast, [...log, e], e.id)!;
    expect(facts.victim).toBe('Rebel');
    for (const order of ORDERS) {
      const rules = getStoryRequestRules(cast.killer, cast.location, order.id).killerRules!;
      expect(rules.length).toBeLessThanOrEqual(3000);
      expect(rules).toContain(order.vision);
      expect(deathPrompt(facts, [], order.id).user).toContain(order.vision);
      for (const p of FRIENDS) expect(rules).toContain(p.firstName);
      expect(getStoryRequestRules('Hans', cast.location, order.id).killerRules ?? '').not.toContain(order.vision);
    }
  });

  it('accepts only the exact older Fated death, including its location facts', async () => {
    const log = start();
    const e = make(log, wrong);
    const facts = deathFacts(cast, [...log, e], e.id)!;
    const camp = { darkWaters: true };
    const current = { ...facts, moduleContext: { ...facts.moduleContext, camp } };
    const old = { ...facts, moduleContext: { camp } };
    const valid = await deathSignatures(current);
    expect(valid).toEqual([await deathSignature(current), await deathSignature(old)]);
    for (const change of [{ victim: 'Glasses' }, { room: 'Cabin' }, { moduleContext: undefined }]) {
      expect(valid).not.toContain(await deathSignature({ ...old, ...change }));
    }
  });

  it('reconciles the booklet, double copies, card labels and printed timing', () => {
    expect(DESTINY_TERRORS.reduce((sum, t) => sum + t.quantity, 0)).toBe(17);
    expect(DESTINY_TERRORS.filter((t) => t.quantity === 2).map((t) => t.id)).toEqual(['mocking']);
    expect(new Set(DESTINY_CARDS.map((c) => c.id)).size).toBe(21);
    expect(ORDERS.map((c) => c.path.split(' → ').length)).toEqual([5, 5, 5]);
    expect(PUNISHMENTS).toEqual([0, 1, 2, 2, 3, 3, 3, 4, 4, 4]);
    expect(CONSEQUENCES).toHaveLength(10);
    expect(CONSEQUENCES[2]).toContain('3 Hands combined');
    const text = JSON.stringify(destinyRules);
    for (const phrase of [
      '13 cards',
      'two Terrors',
      'at most once per phase',
      'each symbol separately',
      'ignore any excess loss',
      'left to right',
      'On 6 use the printed card',
    ])
      expect(text).toContain(phrase);
    const variants = suggestedDeathCards(cast, 'terror').filter((c) => c.name.startsWith('Fated Death'));
    expect(variants).toHaveLength(5);
    for (const [i, fragment] of [
      'Lose 4 Time',
      'Lose 2 Health',
      'Raise Horror by 2',
      'random Item',
      'two random Action cards',
    ].entries()) {
      const label = ['Time', 'Health', 'Horror', 'Item', 'Action'][i];
      expect(findPlayCard(cast, 'terror', 'Fated Death · ' + label)?.effect).toContain(fragment);
    }
    expect(findPlayCard(cast, 'terror', 'Fated Death')?.effect).not.toContain('4 Time');
    expect(findPlayCard({ ...cast, killer: 'Hans' }, 'terror', 'Fated Death')).toBeUndefined();
    const mixed = { ...cast, location: 'MegaBGCon' };
    expect(findPlayCard(mixed, 'terror', 'Tragic Accident')?.killer).toBe('Destiny');
    expect(findPlayCard(mixed, 'event', 'Tragic Accident')?.location).toBe('MegaBGCon');
  });

  it('supports independent casting, starting values and unique art for every outcome', () => {
    expect(playStartingValues(cast.killer, cast.finalGirl)).toEqual({
      finalGirlHealth: 5,
      finalHorrorLevel: 5,
      bloodlust: 0,
    });
    expect(Array.from({ length: 9 }, (_, i) => bloodlustBackground('Destiny', i).stage)).toEqual([
      0, 1, 3, 4, 5, 6, 8, 9, 10,
    ]);
    expect(getFinalGirlReference('Gabrielle')).toMatchObject({
      startingHealth: 5,
      ultimateHealth: 5,
      dossierRescues: 4,
      rescueRewards: ['Move 1 space', 'Recover 1 health', 'Take a Search card', 'Reduce Horror by 1'],
      additionalReward: 'Gain 1 Time',
      personalItem: false,
    });
    const images = FRIENDS.flatMap((p) =>
      ['base', 'killed', 'saved', 'limbo'].flatMap((s) =>
        [false, true].map((small) => destinyArt(p.id + '-' + s, small).src),
      ),
    );
    expect(images.every(Boolean)).toBe(true);
    expect(new Set(images).size).toBe(40);
    const locations = moduleDefinitions.filter((m) => m.owner === 'location').map((m) => m.match);
    for (const match of new Set([...locations, 'Utopia', 'Falconwood'])) {
      const log = start();
      log.push(make(log, wrong));
      expect(deathFacts({ ...cast, location: match }, log, log[1].id)?.victim, match).toBe('Rebel');
      expect(playStoryBeats(log, { ...cast, location: match }), match).toContain('Cheerleader');
    }
  });

  it('records a two-person mismatch atomically and leaves unrelated observations in place', () => {
    const log = start();
    const event = make(log, wrong);
    log.push(event, newPlayEvent({ kind: 'state', field: 'bloodlust', value: 3 }));
    log.push(make(log, { op: 'saved', subject: 'glasses' }));
    expect(validPlayLog(log)).toBe(true);
    expect(destinySummary(state(log))).toBe('1 saved · 1 killed · 1 in Limbo · 2 unrecorded');
    expect(summarizePlay(log)).toMatchObject({ saved: 1, killed: 1, bloodlust: 3 });
    expect(decrementPlay(log, 'killed')).toEqual({ kind: 'undo', target: event.id });
    log.push(newPlayEvent({ kind: 'undo', target: event.id }));
    expect(state(log)).toEqual({ glasses: 'saved' });
    expect(summarizePlay(log)).toMatchObject({ saved: 1, killed: 0, bloodlust: 3 });
    log.push(newPlayEvent({ kind: 'restore', target: event.id }));
    expect(validPlayLog(log)).toBe(true);
    expect(state(log)).toMatchObject({ rebel: 'killed', cheerleader: 'limbo' });
    expect(validPlayLog([...log, make(log, { op: 'saved', subject: 'cheerleader' })])).toBe(false);
    log.push(make(log, { op: 'killed', subject: 'cheerleader' }));
    expect(validPlayLog(log)).toBe(true);
    expect(canUndoDestiny(log, event.id)).toBe(false);
    expect(validPlayLog([...log, newPlayEvent({ kind: 'undo', target: event.id })])).toBe(false);
    expect(summarizePlay(log).killed).toBe(2);
  });

  it('rejects stale and malformed actions, conflicting death edits, and foreign casts', () => {
    const log = start();
    const e = make(log, wrong);
    expect(destinyObservation({ ...wrong, other: 'rebel', parent: 'root' })).toBeNull();
    expect(destinyObservation({ op: 'minor', subject: 'maw', value: 'removed', parent: 'root' })).toBeNull();
    for (const bad of [
      { quantity: 2 },
      { kind: 'saved' },
      { victim: 'Glasses' },
      { moduleData: { module: 'destiny', changes: { rebel: 'killed' } } },
      { destinyAction: undefined },
    ]) {
      expect(validPlayLog([...log, { ...e, ...bad }])).toBe(false);
    }
    log.push(e);
    expect(validPlayLog([...log, newPlayEvent(e)])).toBe(false);
    const delta = newPlayEvent({ kind: 'death-count', target: e.id, delta: 1 });
    expect(canChangeDeathCount(log, delta)).toBe(false);
    expect(validPlayLog([...log, delta])).toBe(false);
    expect(validPlayLog([...log, newPlayEvent({ kind: 'details', target: e.id, victim: 'Glasses' })])).toBe(
      false,
    );
    expect(deathFacts({ ...cast, killer: 'Hans' }, log, e.id)).toBeNull();
  });

  it('keeps status-only corrections and Challenge Fate separate from physical totals', () => {
    const log = start();
    log.push(make(log, { op: 'limbo', subject: 'bangs' }));
    expect(summarizePlay(log)).toMatchObject({ saved: 0, killed: 0 });
    log.push(make(log, { op: 'saved', subject: 'varsity' }));
    log.push(make(log, { op: 'challenge', subject: 'varsity' }));
    log.push(make(log, { op: 'correct', subject: 'bangs', value: 'killed' }));
    log.push(make(log, { op: 'correct', subject: 'bangs', value: null }));
    expect(validPlayLog(log)).toBe(true);
    expect(state(log)).toEqual({ varsity: 'killed' });
    expect(summarizePlay(log)).toMatchObject({ saved: 1, killed: 1 });
    expect(summarizePlay(log).bloodlust).toBeUndefined();
    expect(playStoryBeats(log, cast)).not.toContain('Black choker');
  });

  it('freezes death context at the event and respects survival over stale Health', () => {
    const log = start();
    log.push(
      newPlayEvent({ kind: 'moment', text: 'Finale revealed', momentType: 'finale', permanent: true }),
    );
    log.push(make(log, { op: 'minor', subject: 'maw', value: 'active' }));
    const e = make(log, wrong);
    log.push(e);
    const before = deathFacts(cast, log, e.id);
    expect(before?.moduleContext?.destiny).toEqual({ maw: 'active', rebel: 'killed', cheerleader: 'limbo' });
    log.push(make(log, { op: 'minor', subject: 'paranoia', value: 'active' }));
    log.push(make(log, { op: 'minor', subject: 'maw', value: 'inactive' }));
    log.push(make(log, { op: 'correct', subject: 'cheerleader', value: null }));
    expect(validPlayLog(log)).toBe(true);
    expect(deathFacts(cast, log, e.id)).toEqual(before);
    expect(playStoryBeats(log, cast)).not.toMatch(/Finale revealed|Cheerleader/);
    expect(
      endingFacts({ killer: 'Destiny', outcome: 'won', finalGirlHealth: 0, killerHealth: 10 }),
    ).toContain('Final Girl fate: survived');
    const progress = { ...summarizePlay(log), killerHealth: 10, bloodlust: 7 };
    expect(canConDamageKiller('Destiny', progress)).toBe(false);
    expect(conFinaleRevealed('Destiny', progress.entries)).toBe(false);
    const old: ConAction = {
      kind: 'upkeep',
      booth: 'Soxley',
      result: 'accident',
      accident: 'bloodlust',
      previous: 'root',
      killer: 'Destiny',
    };
    expect(conTrackerChanges(old, progress).changes.bloodlust).toBeUndefined();
    expect(conTrackerChanges({ ...old, destinyTrack: true }, progress).changes.bloodlust).toBe(8);
    expect(
      conTrackerChanges({ ...old, destinyTrack: true }, { ...progress, bloodlust: 8 }).changes.bloodlust,
    ).toBeUndefined();
  });
});
