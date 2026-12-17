import { describe, expect, it } from 'vitest';
import {
  ABBEY,
  ABBEY_MODULE,
  ABBEY_SETUPS,
  ABBEY_EVENTS,
  ABBEY_TERRORS,
  ABBEY_ITEMS,
  ABBEY_SPACES,
} from '../../../supabase/functions/_shared/play/abbeyCatalog';
import {
  abbeyLoss,
  abbeyOwnsLog,
  freshAbbey,
  resolveAbbey,
  type AbbeyAction,
} from '../../../supabase/functions/_shared/play/abbey';
import { newPlayEvent as event, summarizePlay, validPlayLog, playStoryBeats } from './events';
import { moduleState } from './modules';
import { suggestedDeathCards, applicablePlayCards, playVictims } from './catalog';
import { deathFacts, deathSignature } from './death';
import { FEATURE_FILMS, getOwnedContent } from '@/types/gameData';
import { openingFilmStills } from '@/components/loaders/openingFilm';
import { abbeyArt } from '@/components/play/abbeyArt';
import { abbeyRules } from '@/data/rules/abbeyRules';

const selection = { location: ABBEY, killer: 'Berith', finalGirl: 'Rita' };
const start = event({ kind: 'start', saved: 1, killed: 0, round: 1 });
const setup = event({
  kind: 'module',
  moduleData: { module: ABBEY_MODULE, changes: freshAbbey('Berith', 'Father Damian') },
});
function action(abbeyAction: AbbeyAction, changes: Record<string, string | number | boolean>) {
  return event({ kind: 'module', abbeyAction, moduleData: { module: ABBEY_MODULE, changes } });
}
describe('L’Armes Abbey', () => {
  it('maps the owner, artwork and the physical decks', () => {
    expect(getOwnedContent(['s4-demon-shadows']).locations).toEqual([ABBEY]);
    expect(openingFilmStills(ABBEY).filter(Boolean)).toHaveLength(3);
    const ids = [
      'header',
      'mass',
      'sins',
      'chain',
      'greed',
      'envy',
      'wrath',
      'sloth',
      'crocodile',
      ...Array.from({ length: 5 }, (_, i) => 'malice-' + i),
      ...['damian', 'quebecer', 'abbess'].flatMap((id) => [id, id + '-saved', id + '-killed']),
    ];
    expect(new Set(ids.map((id) => abbeyArt(id).src).filter(Boolean)).size).toBe(23);
    expect(ABBEY_SPACES).toHaveLength(19);
    expect(ABBEY_EVENTS).toHaveLength(10);
    expect(ABBEY_TERRORS).toHaveLength(8);
    expect(ABBEY_ITEMS).toHaveLength(16);
    expect(ABBEY_ITEMS.reduce((n, c) => n + c.quantity, 0)).toBe(18);
    expect(ABBEY_ITEMS.filter((c) => c.quantity === 2).map((c) => c.name)).toEqual([
      'Holy Water',
      'Rosary',
    ]);
    expect(JSON.stringify(abbeyRules)).toContain('Cursed 5');
  });
  it('matches the close-up in board order, including empty rooms', () => {
    // A7 read by columns from the title edge of the Setup cards.
    const order = [
      'Southwest Exit',
      'Cemetery',
      'Left church wing',
      'Church pews',
      'Right church wing',
      'Sanctuary',
      'Museum',
      'Hospitium',
      'Lower courtyard',
      'Cloister',
      'Sacristy',
      'Chapter Room',
      'Scriptorium',
      'Library',
      'Abbess’ Office',
      'Refectory',
      'Kitchen',
      'Dormitory',
      'Entry Hall',
    ];
    expect(
      ABBEY_SETUPS.map((s) => {
        const rooms = new Map(
          s.victims.split(', ').map((v) => [v.slice(0, -2).toLowerCase(), Number(v.slice(-1))]),
        );
        expect([...rooms.values()].reduce((x, y) => x + y, 0)).toBe(12);
        return [s.name, s.killer, s.girl, order.map((k) => rooms.get(k.toLowerCase()) ?? 0).join('')];
      }),
    ).toEqual([
      ['Sunday Mass', 'Southwest Exit', 'Sanctuary', '0122200010010000210'],
      ['Reflection & Meditation', 'Museum', 'Hospitium', '1011110011011101010'],
      ['Supper Time', 'Chapter Room', 'Southwest Exit', '0101010001101014100'],
      ['Daily Chores', 'Cemetery', 'Chapter Room', '1010101111001101110'],
      ['Tourism Bus', 'Long church space with pews', 'Abbess’ Office', '0100022202000200100'],
    ]);
  });
  it('scopes the people and actual death causes across all killers', () => {
    for (const { killer } of FEATURE_FILMS.filter((f) => f.killer)) {
      const cast = { ...selection, killer };
      const exclude = killer === 'Birds' || killer === 'The Podarchs';
      const events = applicablePlayCards(cast, 'event').filter((c) => c.location === ABBEY);
      expect(events).toHaveLength(exclude ? 7 : 10);
      expect(playVictims(ABBEY, killer)).toHaveLength(exclude ? 0 : 3);
      expect(
        suggestedDeathCards(cast, 'event')
          .filter((c) => c.location === ABBEY)
          .map((c) => c.name),
      ).toEqual(['Demonic Crocodile', 'Maddening Nursery Rhyme']);
      expect(suggestedDeathCards(cast, 'terror').filter((c) => c.location === ABBEY)).toHaveLength(8);
      expect(abbeyOwnsLog(cast, [setup])).toBe(!exclude);
      for (const e of events) expect(freshAbbey(killer, e.name).malice).toBe(4);
    }
  });
  it('separates legal 14, correction, actual overflow, repentance and unknown state', () => {
    expect(resolveAbbey({ command: 'place', count: 1 }, {})).toBeNull();
    for (const count of [-1, 1.5, 15]) expect(resolveAbbey({ command: 'count', count }, {})).toBeNull();
    expect(resolveAbbey({ command: 'remove', count: 5 }, { malice: 4 })).toBeNull();
    expect(resolveAbbey({ command: 'count', count: 14 }, {})).toEqual({ malice: 14 });
    expect(resolveAbbey({ command: 'place', count: 2 }, { malice: 12 })).toEqual({ malice: 14 });
    expect(abbeyLoss({ malice: 14 })).toBeNull();
    expect(resolveAbbey({ command: 'place', count: 1 }, { malice: 14 })).toEqual({
      malice: 14,
      loss: 'overflow',
    });
    expect(resolveAbbey({ command: 'place', count: 2 }, { malice: 13 })).toEqual({
      malice: 14,
      loss: 'overflow',
    });
    expect(resolveAbbey({ command: 'place', count: 1 }, { loss: 'sins', malice: 4 })).toBeNull();
    const pending = freshAbbey('Hans', 'Sins of the Past');
    expect(pending.repentance).toBe('pending');
    expect(resolveAbbey({ command: 'repentance', active: true }, pending)).toEqual({
      repentance: 'active',
    });
    expect(resolveAbbey({ command: 'review', loss: 'sins' }, pending)).toEqual({
      repentance: 'absent',
      loss: 'sins',
    });
  });
  it('keeps a tabletop review without inventing tracker values', () => {
    const loss = action(
      { command: 'review', loss: 'overflow', parent: 'root' },
      { malice: 14, loss: 'overflow' },
    );
    expect(validPlayLog([loss])).toBe(true);
    const summary = summarizePlay([loss]);
    expect(summary.tracked).toBe(false);
    expect(summary.finalGirlHealth).toBeUndefined();
    expect(abbeyLoss(moduleState(summary.entries, ABBEY_MODULE))).toBe('overflow');
    expect(validPlayLog([loss, loss])).toBe(false);
    expect(validPlayLog([setup])).toBe(false);
  });
  it('links Damian only once, protects overflow and keeps other edits', () => {
    const person = { command: 'person', id: 'damian', status: 'killed', parent: setup.id } as const;
    const state = setup.moduleData!.changes;
    for (const fromHorror of [5, 7, undefined]) {
      const c = resolveAbbey({ ...person, fromHorror }, state, fromHorror);
      if (fromHorror === undefined) expect(c).toEqual({ damian: 'killed' });
      else expect(c).toBeNull();
    }
    const death = action({ ...person, fromHorror: 4 }, { damian: 'killed' });
    const log = [
      start,
      setup,
      event({ kind: 'state', field: 'finalHorrorLevel', value: 4 }),
      death,
      event({ kind: 'state', field: 'finalGirlHealth', value: 2 }),
    ];
    expect(validPlayLog(log)).toBe(true);
    expect(summarizePlay(log)).toMatchObject({ finalHorrorLevel: 7, saved: 1, killed: 0 });
    log.push(event({ kind: 'undo', target: death.id }));
    expect(summarizePlay(log)).toMatchObject({ finalHorrorLevel: 4, finalGirlHealth: 2 });
    log.push(event({ kind: 'restore', target: death.id }));
    expect(validPlayLog(log)).toBe(true);
    expect(summarizePlay(log).finalHorrorLevel).toBe(7);
    expect(validPlayLog([...log, action({ ...person, fromHorror: 4 }, { damian: 'killed' })])).toBe(
      false,
    );
  });
  it('freezes a death, rejects altered counts and preserves mixed ownership', async () => {
    const placed = action({ command: 'place', count: 2, parent: setup.id }, { malice: 6 });
    const kill = event({ kind: 'killed', quantity: 1 });
    const entries = [start, setup, placed, kill];
    expect(validPlayLog(entries)).toBe(true);
    const before = deathFacts(selection, entries, kill.id)!;
    expect(JSON.stringify(before)).toContain('Malice 6/14');
    expect(deathFacts({ ...selection, location: 'Creech Manor' }, entries, kill.id)).toBeNull();
    expect(
      validPlayLog([
        start,
        setup,
        action({ command: 'place', count: 2, parent: setup.id }, { malice: 14 }),
      ]),
    ).toBe(false);
    entries.push(event({ kind: 'undo', target: placed.id }));
    expect(moduleState(summarizePlay(entries).entries, ABBEY_MODULE).malice).toBe(4);
    expect(await deathSignature(deathFacts(selection, entries, kill.id)!)).toBe(
      await deathSignature(before),
    );
    expect(playStoryBeats(entries, selection)).toContain('Malice 4/14');
  });
});
