import type { PlayEvent } from './events.ts';
import type { ModuleState, ModuleValue } from './modules.ts';

export const DESTINY = 'Destiny';
export const DESTINY_MODULE = 'destiny';
export const DESTINY_MAX = 8;
// The role is the immutable victim key in existing logs and saved story hashes.
export const FRIENDS = [
  { id: 'rebel', name: 'Rebel', firstName: 'Dylan' },
  { id: 'bangs', name: 'Black choker', firstName: 'Raven' },
  { id: 'glasses', name: 'Glasses', firstName: 'June' },
  { id: 'cheerleader', name: 'Cheerleader', firstName: 'Tasha' },
  { id: 'varsity', name: 'Varsity jacket', firstName: 'Marcus' },
];
export const DESTINY_POWERS = [
  {
    id: 'hourglass',
    name: 'Hourglass of Despair',
    effect: 'Spend 3 Time for each Fated Victim who leaves through an exit.',
  },
  {
    id: 'paralysis',
    name: 'Existential Paralysis',
    effect: 'Discard an Action card of your choice during Upkeep.',
  },
  {
    id: 'double',
    name: 'Double Trouble',
    effect:
      'Draw a second Death Order for its effect only. Resolve both effects for each Destiny symbol. Keep the original sequence.',
  },
];
export const DESTINY_MINORS = [
  { id: 'maw', name: 'Maw of Fate', effect: 'For every Victim who dies, add 1 Bloodlust.' },
  {
    id: 'paranoia',
    name: 'Extra Paranoia',
    effect:
      'In Upkeep, make one Horror roll per Fated Victim on the board. On two or more stars nothing happens. On one star panic them once. On zero stars panic them twice.',
  },
];
export const DESTINY_GUIDANCE =
  'Destiny is an unseen chain of accidents at the chosen Location. No attacker, physical opponent or boss fight. Only reported outcomes are certain. Limbo alone confirms neither death nor escape. Surviving the final reckoning wins subject to the Location objective.';
export const DESTINY_VISUAL =
  'Frame the selected Final Girl in the selected Location. Suggest imminent danger through ordinary objects, reflections and coincidences. Never give Destiny a body or show game pieces.';
export const fateLabels = { saved: 'Saved', killed: 'Killed', limbo: 'In Limbo' } as const;
const isFriend = (id: string) => FRIENDS.some((p) => p.id === id);
const minor = (id: string) => DESTINY_MINORS.find((p) => p.id === id);
export function validDestinyField(id: string, value: unknown) {
  if (isFriend(id)) return value === null || value === 'saved' || value === 'killed' || value === 'limbo';
  return Boolean(minor(id)) && (value === null || value === 'active' || value === 'inactive');
}
export function destinySummary(state: ModuleState) {
  const values = FRIENDS.map((p) => state[p.id]);
  if (!values.some(Boolean)) return 'Fated Victims';
  return ['saved', 'killed', 'limbo', undefined]
    .map((key) => {
      const n = values.filter((value) => value === key).length;
      return n ? n + ' ' + (key === 'limbo' ? 'in Limbo' : (key ?? 'unrecorded')) : '';
    })
    .filter(Boolean)
    .join(' · ');
}
export function destinyFacts(state: ModuleState) {
  return [...FRIENDS, ...DESTINY_MINORS]
    .filter((p) => Object.prototype.hasOwnProperty.call(state, p.id))
    .map((p) => ('firstName' in p ? friendLabel(p) : p.name) + ' — ' + (state[p.id] ?? 'unrecorded'))
    .join(' · ');
}

export type DestinyChoice =
  | { op: 'saved' | 'killed' | 'limbo' | 'challenge'; subject: string }
  | { op: 'wrong'; subject: string; other: string }
  | { op: 'correct' | 'minor'; subject: string; value: string | null };
export type DestinyAction = DestinyChoice & { parent: string };
type Entry = Pick<PlayEvent, 'id' | 'moduleData'>;

// Anchor only the affected portraits. Unrelated observations may be undone independently.
export function destinyParent(entries: readonly Entry[], a: DestinyChoice) {
  const touched = a.op === 'wrong' ? [a.subject, a.other] : [a.subject];
  return touched
    .map((id) => {
      for (let i = entries.length - 1; i >= 0; i--) {
        const data = entries[i].moduleData;
        if (data?.module === DESTINY_MODULE && Object.prototype.hasOwnProperty.call(data.changes, id))
          return entries[i].id;
      }
      return 'root';
    })
    .join('/');
}

export function destinyObservation(
  a: DestinyAction,
): Pick<PlayEvent, 'kind' | 'quantity' | 'victim' | 'moduleData' | 'destinyAction'> | null {
  if (!a || typeof a !== 'object' || typeof a.parent !== 'string' || a.parent.length > 73) return null;
  const { op, subject } = a;
  const changes: Record<string, ModuleValue> = {};
  const person = FRIENDS.find((p) => p.id === subject);
  if (op === 'minor' || op === 'correct') {
    if (
      Object.keys(a).length !== 4 ||
      !validDestinyField(subject, a.value) ||
      (op === 'correct') !== !!person
    )
      return null;
    changes[subject] = a.value;
  } else {
    if (
      !person ||
      !['saved', 'killed', 'limbo', 'wrong', 'challenge'].includes(op) ||
      Object.keys(a).length !== (op === 'wrong' ? 4 : 3)
    )
      return null;
    changes[subject] = op === 'saved' || op === 'limbo' ? op : 'killed';
    if (op === 'wrong') {
      if (!isFriend(a.other) || a.other === subject) return null;
      changes[a.other] = 'limbo';
    }
  }
  const kind =
    op === 'saved' ? 'saved' : op === 'wrong' || op === 'killed' || op === 'challenge' ? 'killed' : 'module';
  return {
    kind,
    destinyAction: a,
    moduleData: { module: DESTINY_MODULE, changes },
    ...(kind !== 'module' && { quantity: 1 }),
    ...(kind === 'killed' && { victim: person!.name }),
  };
}

export function validDestinyEvent(e: PlayEvent) {
  const expected = e.destinyAction && destinyObservation(e.destinyAction);
  if (
    !expected ||
    e.kind !== expected.kind ||
    e.quantity !== expected.quantity ||
    e.victim !== expected.victim ||
    e.moduleData?.module !== DESTINY_MODULE ||
    e.linkedModule
  )
    return false;
  const actual = e.moduleData.changes;
  const changes = expected.moduleData!.changes;
  return (
    Object.keys(actual).length === Object.keys(changes).length &&
    Object.keys(changes).every((k) => changes[k] === actual[k])
  );
}

export function canRecordDestiny(a: DestinyAction, state: ModuleState, entries: readonly Entry[]) {
  if (a.parent !== destinyParent(entries, a)) return false;
  const before = state[a.subject];
  switch (a.op) {
    case 'minor':
    case 'correct':
      return (before ?? null) !== a.value;
    case 'saved':
    case 'limbo':
      return before === undefined;
    case 'challenge':
      return before === 'saved';
    case 'wrong':
      return !state[a.other] && (!before || before === 'limbo');
    case 'killed':
      return !before || before === 'limbo';
  }
}

// D3–D6. Paths use the printed card orientation. They never locate anyone on the board.
export const DESTINY_SOURCE = 'Terror From Destiny · vignette booklet and cards';
export const ORDERS = [
  {
    id: 'coaster',
    vision: 'the safety bar rattling loose just before a roller coaster derails',
    name: 'Deathcoaster',
    path: 'Left → bottom → lower right → upper middle → upper right',
    effect: 'Raise Horror by 1.',
  },
  {
    id: 'airplane',
    vision: 'the seatbelt chime just before an airliner breaks apart in flight',
    name: 'Death at 30,000 Ft.',
    path: 'Upper right → lower right → lower left → center → upper left',
    effect: 'Lose 2 Time.',
  },
  {
    id: 'highway',
    vision: 'a chain of red brake lights just before a highway pileup',
    name: 'Highway to Hell',
    path: 'Lower left → lower right → upper right → upper left → center',
    effect: 'Discard a random Action card from your hand.',
  },
];
export function friendLabel(person: typeof FRIENDS[number]) {
  return person.firstName + ' · ' + person.name;
}
export function destinyOrder(id: unknown) {
  return ORDERS.find(order => order.id === id);
}
export function destinyStory(id: unknown) {
  const order = destinyOrder(id);
  return [
    order && `The five friends escaped a disaster (${order.name}) after a premonition of ${order.vision}. Echo that sensory detail at the chosen location. This is backstory, not the cause of any recorded death.`,
    'Fated friends: ' + FRIENDS.map(p => p.firstName + ' (' + p.name + ')').join(', ') + '. Use their names naturally when relevant, without listing the cast.',
  ].filter(Boolean).join(' ');
}
export const CONSEQUENCES = [
  'Discard 3 Items.',
  'Discard 4 Items.',
  'Discard Items requiring at least 3 Hands combined.',
  'Discard Action cards from hand worth 10 Time.',
  'Discard Action cards from hand worth 12 Time.',
  'Assign 5 saved non-Fated Victims to this card.',
  'Assign 6 saved non-Fated Victims to this card.',
  'Have at least 3 Fated Victims saved.',
  'Have Horror at 1 or lower.',
  'Be at full Health.',
];
export const PUNISHMENTS = [0, 1, 2, 2, 3, 3, 3, 4, 4, 4];
export const FATED_DEATHS = [
  { id: 'time', label: 'Time', saved: 'Gain 4 Time.', limbo: 'Lose 4 Time.' },
  { id: 'health', label: 'Health', saved: 'Recover 2 Health.', limbo: 'Lose 2 Health.' },
  { id: 'horror', label: 'Horror', saved: 'Reduce Horror by 2.', limbo: 'Raise Horror by 2.' },
  {
    id: 'item',
    label: 'Item',
    saved: 'Take the top card from any Item deck.',
    limbo: 'Lose one random Item. If you have none, resolve a Destiny symbol.',
  },
  {
    id: 'action',
    label: 'Action',
    saved: 'Take any Action costing up to 4 Time into hand.',
    limbo: 'Discard two random Action cards.',
  },
];
export const FATED_DEATH_EFFECT =
  'Resolve the next Death token even if this Terror would be discarded. A match saves the person. Otherwise the depicted person dies. Apply the Limbo penalty only if they were already there.';
const redraw = 'Otherwise discard this card and draw the next Terror.';
const rearrange = (row: string) =>
  'If any ' +
  row +
  ' is faceup, shuffle the whole ' +
  row +
  ' row and redeal it facedown, keeping Victims in their positions. Otherwise resolve a Destiny symbol.';
export const DESTINY_TERRORS = [
  {
    id: 'mocking',
    name: 'Destiny Is Mocking Us!',
    quantity: 2,
    effect: 'Resolve two separate Destiny symbols.',
  },
  {
    id: 'violent',
    name: 'Violent Paranoia',
    death: true,
    effect:
      'Redraw unless both a Fated and a non-Fated Victim are on the board. Move the Fated Victim closest to you one space toward the nearest non-Fated Victim. If they share a space, kill the non-Fated Victim. Otherwise roll. On 1–4 repeat this card. On 5–6 stop.',
  },
  { id: 'ruthless', name: 'The Ruthlessness of Destiny', effect: rearrange('Punishment') },
  {
    id: 'challenge',
    name: 'Challenge Fate',
    death: true,
    effect:
      'Redraw if you have no saved Fated Victims. You may roll once for each saved Fated Victim. On 1–2 replace them with an ordinary saved Victim, kill the Fated Victim and place them on the first unoccupied Consequence. On 3 take any Action into hand. On 4 gain 6 Time. On 5 reveal 3 Unknowns. On 6 use the printed card.',
  },
  {
    id: 'buffet',
    name: 'Buffet of Existential Dread',
    effect: 'Raise Horror by 1, increase Bloodlust by 1 and resolve one Destiny symbol.',
  },
  {
    id: 'coming',
    name: 'Death Is Coming for Us All!',
    effect:
      'If there are Fated Victims on the board, move each one space farther from their nearest exit, then resolve a Destiny symbol. ' +
      redraw,
  },
  {
    id: 'escaping',
    name: 'No Escaping Fate',
    death: true,
    effect:
      'If there are Victims on the board, kill one Victim at each exit, prioritizing Fated Victims. Then resolve one Destiny symbol. ' +
      redraw,
  },
  { id: 'cruelty', name: 'The Cruelty of Destiny', effect: rearrange('Consequence') },
  {
    id: 'hysteria',
    name: 'Mass Hysteria',
    effect: 'If there are Victims on the board, panic them all, then raise Horror by 2. ' + redraw,
  },
  {
    id: 'roulette',
    name: 'Destiny Roulette',
    death: true,
    effect:
      'If there are Victims on the board, roll once for each. A 1 kills that Victim. Then resolve one Destiny symbol. ' +
      redraw,
  },
  {
    id: 'nothing',
    name: 'Nothing Is Safe',
    death: true,
    effect:
      'Defend normally against an attack for 2. If you take damage, kill one Victim in your space if possible, prioritizing a Fated Victim.',
  },
  {
    id: 'nowhere',
    name: 'Nowhere Is Safe',
    effect: 'Defend normally against an attack for 3. If you take damage, resolve a Destiny symbol.',
  },
  {
    id: 'blood',
    name: 'Death Craves Our Blood',
    effect:
      'Put a facedown Final Health token on every Punishment. Each is an Unknown. Reveal it with its Punishment and add one Health loss per heart. These are separate from your own Final Health token.',
  },
  {
    id: 'accident',
    name: 'Tragic Accident',
    death: true,
    effect:
      'If there are non-Fated Victims on the board, roll for each lone non-Fated Victim. A 1–3 kills them. On 4–6 nothing happens. ' +
      redraw,
  },
  ...DESTINY_MINORS,
].map((card) => ({ quantity: 1, death: false, ...card }));

export const DESTINY_CARDS = [
  ...DESTINY_TERRORS,
  ...FATED_DEATHS.map((c) => ({
    id: 'fated-' + c.id,
    name: 'Fated Death · ' + c.label,
    death: true,
    effect: FATED_DEATH_EFFECT + ' Saved — ' + c.saved + ' Limbo — ' + c.limbo,
  })),
].map((c) => ({ ...c, killer: DESTINY, source: DESTINY_SOURCE, kind: 'terror' as const }));
