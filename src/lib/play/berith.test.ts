import { describe, expect, it } from 'vitest';
import {
  BERITH_ACTION,
  BERITH_BOARD,
  BERITH_TERRORS,
  BERITH_MINORS,
  BERITH_FINALES,
  BERITH_POWERS,
  BLESSINGS,
  berithFinish,
  validBerithChange,
} from './berith';
import { deathFacts, deathSignature } from './death';
import { suggestedDeathCards } from './catalog';
import { moduleState, moduleStoryBeats, type ModuleObservation } from './modules';
import { newPlayEvent as event, playStoryBeats, summarizePlay, validPlayLog } from './events';
import { playStartingValues } from './defaults';
import { FEATURE_FILMS, getOwnedContent } from '@/types/gameData';
import { getFinalGirlReference } from '@/data/finalGirlReferences';
import { getLegacyFinalGirlHealth } from '@/data/finalGirlHealth';
import { getEntityPromptContext } from '@/data/rules/moduleRules';
const selection = { killer: 'Berith', location: 'Camp Happy Trails', finalGirl: 'Rita' };
const entry = (changes: ModuleObservation['changes']) =>
  event({ kind: 'module', moduleData: { module: 'berith', changes } });
const start = event({ kind: 'start', round: 1, killed: 0, saved: 0 });
const sheet = entry({ side: 'Heavenly', count: 3 });
const pair = entry({ from: 3, count: 5 });
const expelled = entry({ fate: 'expelled' });
const restored = entry({ fate: 'restored' });
const lost = entry({ fate: 'lost' });

describe('A Demon in the Shadows', () => {
  it('adds a feature film with its location without changing legacy Health', () => {
    const id = 's4-demon-shadows';
    expect(getOwnedContent([id])).toEqual({
      killers: ['Berith'],
      locations: ["L'Armes Abbey"],
      finalGirls: ['Lindi', 'Rita'],
    });
    expect(getOwnedContent([id, 's4-buddyland']).locations).toEqual(expect.arrayContaining(['Buddyland', "L'Armes Abbey"]));
    const film = FEATURE_FILMS.find((f) => f.id === id)!;
    expect(film.boxArt).toMatch(/a-demon-in-the-shadows.png$/);
    expect(film.boxArtAi).toBeUndefined();
    expect(getLegacyFinalGirlHealth('Lindi')).toBe(6);
    for (const [name, count] of [
      ['Lindi', 4],
      ['Rita', 6],
    ] as const) {
      expect(getFinalGirlReference(name)).toMatchObject({
        startingHealth: 5,
        ultimateHealth: 5,
        dossierRescues: count,
      });
      expect(playStartingValues('Berith', name)).toEqual({
        bloodlust: 0,
        finalHorrorLevel: 3,
        finalGirlHealth: 5,
        killerHealth: 7,
      });
      expect(playStartingValues('Hans', name).finalGirlHealth).toBe(5);
    }
  });
  it('matches the standard board, pre-Finale action and printed inventory', () => {
    expect(BERITH_ACTION).toContain('Final Girl or Victim and attack once. Ursula does not move');
    expect(getEntityPromptContext('Berith')?.rulesSummary).toContain(BERITH_ACTION);
    expect(BERITH_BOARD.map((r) => r[1] + r[2])).toEqual([
      '11',
      '11',
      '22',
      '22',
      '32',
      '33',
      '33',
      '43',
      '44',
      '54',
    ]);
    expect(BERITH_BOARD[4][3]).toBe('Dark Power');
    expect(BLESSINGS.map((r) => r[0])).toEqual([
      'Wisdom',
      'Understanding',
      'Counsel',
      'Fortitude',
      'Knowledge',
      'Piety',
      'Fear of the Lord',
    ]);
    expect(BERITH_TERRORS.reduce((n, c) => n + c.quantity, 0) + BERITH_MINORS.length).toBe(16);
    expect(BERITH_TERRORS).toHaveLength(10);
    for (const deck of [BERITH_POWERS, BERITH_FINALES]) {
      expect(deck).toHaveLength(4);
      expect(deck.filter((c) => c.epic)).toHaveLength(1);
    }
    const cards = suggestedDeathCards(selection, 'terror');
    expect(
      cards
        .filter((c) => c.killer === 'Berith')
        .map((c) => c.name)
        .sort(),
    ).toEqual(
      [
        'This Is Hell!',
        "You Don't Belong Here.",
        'What a Fantastic Day for an Exorcism!',
        "You're Going to Die.",
        'Your Mother Is in Hell.',
        "The Demon Is a Liar. Don't Listen.",
      ].sort(),
    );
    expect(cards.some((c) => c.location === selection.location)).toBe(true);
  });
  it('undoes a pair atomically and rejects a stale restore or contradictory sheet', () => {
    const undo = event({ kind: 'undo', target: pair.id }),
      restore = event({ kind: 'restore', target: pair.id });
    const location = event({ kind: 'state', field: 'finalHorrorLevel', value: 6 });
    const log = [start, sheet, pair, location, undo];
    expect(validPlayLog(log)).toBe(true);
    const summary = summarizePlay(log);
    expect(summary).toMatchObject({ saved: 0, killed: 0, finalHorrorLevel: 6 });
    expect(moduleState(summary.entries, 'berith').count).toBe(3);
    expect(moduleState(summarizePlay([...log, restore]).entries, 'berith').count).toBe(5);
    expect(validPlayLog([...log, entry({ from: 3, count: 4 }), restore])).toBe(false);
    expect(validPlayLog([start, sheet, pair, event({ kind: 'undo', target: sheet.id })])).toBe(false);
    for (const changes of [
      { side: 'Heavenly', count: 8 },
      { side: 'Other', count: 4 },
      { from: 0, count: 3 },
      { curse: 2 },
      { blasphemy: -1 },
      { fate: 'lost', revived: 3 },
      { revived: 1 },
    ])
      expect(validBerithChange(changes)).toBe(false);
  });
  it('distinguishes black-token revival, white replacement and expulsion', () => {
    const revived = entry({ revived: 3 });
    const log = [start, sheet, revived];
    expect(summarizePlay(log).killerHealth).toBe(3);
    expect(validPlayLog([...log, entry({ revived: 2 })])).toBe(false);
    expect(validPlayLog([...log, expelled, restored])).toBe(true);
    expect(summarizePlay([...log, expelled, restored]).killerHealth).toBe(0);
    expect(validPlayLog([...log, expelled, restored, lost])).toBe(false);
    expect(validPlayLog([start, entry({ side: 'Heavenly', count: 7 }), revived])).toBe(false);
    expect(
      validPlayLog([
        start,
        entry({ side: 'Hellish', count: 7 }),
        event({ kind: 'moment', momentType: 'girl-revived', text: 'Revived' }),
      ]),
    ).toBe(false);
    expect(validPlayLog([start, entry({ side: 'Hellish', count: 7 }), revived])).toBe(true);
    expect(
      validPlayLog([start, expelled, event({ kind: 'state', field: 'killerHealth', value: 4 })]),
    ).toBe(false);
  });
  it('does not infer a token value or a death from a sparse game', () => {
    expect(berithFinish({}, 'won')).toBe('restored');
    expect(berithFinish({}, 'lost')).toBeUndefined();
    expect(berithFinish({ count: 0 }, 'won')).toBe('empty');
    expect(berithFinish({ fate: 'expelled' }, 'lost')).toBe('lost');
    expect(validPlayLog([restored])).toBe(true);
    expect(summarizePlay([restored])).toMatchObject({
      tracked: false,
      saved: null,
      killed: null,
      killerHealth: 0,
    });
    expect(playStoryBeats([restored], selection)).toContain('Ursula came back');
    expect(validPlayLog([start, entry({ side: 'Heavenly', count: 0 }), restored])).toBe(false);
    expect(validPlayLog([start, entry({ side: 'Hellish', count: 1 }), restored])).toBe(true);
  });
  it('keeps earlier death facts and signatures stable and rejects a different killer', async () => {
    const killed = event({ kind: 'killed', quantity: 1 });
    const log = [start, sheet, pair, killed];
    const earlier = deathFacts(selection, log, killed.id)!;
    const later = [...log, event({ kind: 'undo', target: pair.id }), expelled, restored];
    expect(earlier.moduleContext?.berith?.facts).toContain('5');
    expect(await deathSignature(deathFacts(selection, later, killed.id)!)).toBe(
      await deathSignature(earlier),
    );
    expect(deathFacts({ ...selection, killer: 'Hans' }, log, killed.id)).toBeNull();
    for (const film of FEATURE_FILMS.filter((f) => f.location)) {
      expect(
        moduleStoryBeats({ ...selection, location: film.location }, summarizePlay(later).entries),
        film.name,
      ).toContain('Ursula came back');
    }
  });
});
