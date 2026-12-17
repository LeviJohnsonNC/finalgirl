import { ABBEY, ABBEY_EVENTS, ABBEY_MODULE, ABBEY_PEOPLE } from './abbeyCatalog.ts';
import type { ModuleState } from './modules.ts';
import type { PlayEvent } from './events.ts';
export const effects = {
  mass: 'Black Mass',
  crocodile: 'Demonic Crocodile',
  chain: 'Chain',
  greed: 'Greed',
  sloth: 'Sloth',
  envy: 'Envy',
  wrath: 'Wrath',
};
export const abbeyLossNames = { overflow: 'Malice overflow', sins: 'Sins of the Past' };
export type AbbeyLoss = keyof typeof abbeyLossNames;
export type AbbeyPerson = keyof typeof ABBEY_PEOPLE;
export const statuses = ['present', 'saved', 'killed', 'left'] as const;
export type AbbeyStatus = (typeof statuses)[number];
export type AbbeyCommand =
  | { command: 'place' | 'remove' | 'count'; count: number }
  | { command: 'effect'; id: keyof typeof effects; active: boolean }
  | { command: 'repentance'; active: boolean }
  | { command: 'person'; id: AbbeyPerson; status: AbbeyStatus; fromHorror?: number }
  | { command: 'review'; loss: AbbeyLoss | null };
export type AbbeyAction = AbbeyCommand & { parent: string };
export const abbeyLoss = (state: ModuleState): AbbeyLoss | null =>
  state.loss === 'overflow' || state.loss === 'sins' ? state.loss : null;
export const allowsAbbeyPeople = (killer?: string | null) =>
  killer !== 'Birds' && killer !== 'The Podarchs';
export function freshAbbey(killer?: string | null, event?: string | null): ModuleState {
  const state: ModuleState = { initialized: true, malice: 4, repentance: 'absent' };
  for (const key of Object.keys(effects)) state[key] = false;
  const id = ABBEY_EVENTS.find((e) => e.name === event)?.id;
  if (id === 'mass' || id === 'crocodile') state[id] = true;
  if (id === 'sins') state.repentance = 'pending';
  if (id && Object.prototype.hasOwnProperty.call(ABBEY_PEOPLE, id) && allowsAbbeyPeople(killer))
    state[id] = 'present';
  return state;
}
export const abbeyParent = (entries: readonly PlayEvent[]) =>
  [...entries].reverse().find((e) => e.moduleData?.module === ABBEY_MODULE)?.id ?? 'root';
const integer = (n: unknown, max: number) =>
  typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max;
export function validAbbeyField(key: string, v: unknown) {
  if (key === 'initialized') return v === true;
  if (key === 'loss') return v === null || v === 'overflow' || v === 'sins';
  if (key === 'malice') return integer(v, 14);
  if (key === 'repentance') return v === 'pending' || v === 'active' || v === 'absent';
  if (Object.prototype.hasOwnProperty.call(effects, key)) return typeof v === 'boolean';
  return Object.prototype.hasOwnProperty.call(ABBEY_PEOPLE, key) && statuses.some((s) => v === s);
}
export function validAbbeyAction(input: unknown): input is AbbeyAction {
  if (!input || typeof input !== 'object') return false;
  const a = input as AbbeyAction;
  if (typeof a.parent !== 'string' || !a.parent) return false;
  const only = (...keys: string[]) =>
    Object.keys(a).every((k) => ['parent', 'command', ...keys].includes(k));
  switch (a.command) {
    case 'count':
    case 'remove':
    case 'place':
      return (
        only('count') &&
        integer(a.count, a.command === 'place' ? 2 : 14) &&
        (a.command === 'count' || a.count > 0)
      );
    case 'effect':
      return (
        only('id', 'active') &&
        typeof a.id === 'string' &&
        Object.prototype.hasOwnProperty.call(effects, a.id) &&
        typeof a.active === 'boolean'
      );
    case 'repentance':
      return only('active') && typeof a.active === 'boolean';
    case 'person':
      return (
        only('id', 'status', 'fromHorror') &&
        typeof a.id === 'string' &&
        Object.prototype.hasOwnProperty.call(ABBEY_PEOPLE, a.id) &&
        statuses.includes(a.status) &&
        (a.fromHorror === undefined ||
          (a.id === 'damian' && a.status === 'killed' && integer(a.fromHorror, 4)))
      );
    case 'review':
      return only('loss') && validAbbeyField('loss', a.loss);
    default:
      return false;
  }
}
export function resolveAbbey(a: AbbeyCommand, s: ModuleState, horror?: number): ModuleState | null {
  if (!validAbbeyAction({ ...a, parent: 'check' })) return null;
  if (a.command === 'review') {
    if (abbeyLoss(s) === a.loss) return null;
    return {
      loss: a.loss,
      ...(a.loss === 'overflow' ? { malice: 14 } : a.loss === 'sins' ? { repentance: 'absent' } : {}),
    };
  }
  if (abbeyLoss(s)) return null;
  const n = s.malice;
  switch (a.command) {
    case 'count':
      return a.count === n ? null : { malice: a.count };
    case 'place':
      return typeof n !== 'number'
        ? null
        : n + a.count > 14
          ? { malice: 14, loss: 'overflow' }
          : { malice: n + a.count };
    case 'remove':
      return typeof n === 'number' && n >= a.count ? { malice: n - a.count } : null;
    case 'effect':
      return s[a.id] === a.active ? null : { [a.id]: a.active };
    case 'repentance':
      return (!a.active && s.repentance !== 'active') || (a.active && s.repentance === 'active')
        ? null
        : { repentance: a.active ? 'active' : 'absent' };
    case 'person': {
      const prior = s[a.id];
      if (prior === a.status || ((!prior || prior === 'left') && a.status !== 'present')) return null;
      if (a.fromHorror !== undefined && (prior !== 'present' || horror !== a.fromHorror)) return null;
      return { [a.id]: a.status };
    }
  }
}
export function sameAbbeyFields(a: ModuleState, b: ModuleState) {
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((k) => Object.prototype.hasOwnProperty.call(b, k) && b[k] === a[k])
  );
}
export function abbeyOwnsLog(
  selection: { location?: string | null; killer?: string | null; startingEvent?: string | null },
  events: readonly PlayEvent[],
) {
  if (
    selection.location === ABBEY &&
    !allowsAbbeyPeople(selection.killer) &&
    Object.values(ABBEY_PEOPLE).some((n) => n === selection.startingEvent)
  )
    return false;
  return events.every((e) => {
    if (
      e?.birdsAction?.command === 'review' &&
      e.birdsAction.review?.reason === 'abbey-loss' &&
      selection.location !== ABBEY
    )
      return false;
    if (e?.moduleData?.module !== ABBEY_MODULE) return true;
    if (!e.moduleData.changes || typeof e.moduleData.changes !== 'object') return false;
    if (selection.location !== ABBEY) return false;
    if (
      !allowsAbbeyPeople(selection.killer) &&
      Object.keys(ABBEY_PEOPLE).some((k) => k in e.moduleData!.changes)
    )
      return false;
    return (
      !!e.abbeyAction ||
      !('startingEvent' in selection) ||
      sameAbbeyFields(freshAbbey(selection.killer, selection.startingEvent), e.moduleData.changes)
    );
  });
}
export function abbeyFacts(s: ModuleState) {
  const loss = abbeyLoss(s);
  return [
    loss && 'Abbey loss — ' + abbeyLossNames[loss] + '. This alone establishes no death.',
    typeof s.malice === 'number' && 'Malice ' + s.malice + '/14',
    s.repentance === 'active' && 'Repentance in the Sanctuary',
    ...Object.entries(ABBEY_PEOPLE).map(([id, name]) => s[id] && name + ' ' + s[id]),
    ...Object.entries(effects).map(([id, name]) => s[id] && name + ' active'),
  ]
    .filter(Boolean)
    .join(' · ');
}
export function describeAbbey(a: AbbeyAction, c: ModuleState) {
  switch (a.command) {
    case 'effect':
      return effects[a.id] + (a.active ? ' active' : a.id === 'crocodile' ? ' killed' : ' ended');
    case 'person':
      return ABBEY_PEOPLE[a.id] + ' · ' + a.status + (a.fromHorror !== undefined ? ' · +3 Horror' : '');
    case 'review':
      return a.loss ? abbeyLossNames[a.loss] + ' · lost' : 'Abbey loss cleared';
    case 'repentance':
      return a.active ? 'Repentance placed' : 'Repentance removed';
    default:
      return abbeyFacts(c);
  }
}
