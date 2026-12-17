export const BERITH = 'Berith';
export const BERITH_SOURCE =
  'A Demon in the Shadows, standard board, booklet and card faces B1–B5. Opening action confirmed by the owner.';
export const BERITH_START = { killerHealth: 7, finalHorrorLevel: 3, bloodlust: 0 };
export const BERITH_ACTION =
  'Before the Finale, target the closest Final Girl or Victim and attack once. Ursula does not move. The attack requires a target in her space.';
export const BERITH_STORY =
  'Berith possesses Ursula, a nun. Defeating her body expels the demon. Only a confirmed restoration saves Ursula. This is separate from a combat revival and from the Final Girl’s own fate.';
export const BERITH_VISUAL =
  'Possessed Ursula wears a torn black veil over a white wimple, a pleated white collar and a belted black habit. Her eyes burn orange. Keep the selected location and cast.';
export const BERITH_BOARD = [
  ['0', '1', '1', 'Start'],
  ['1', '1', '1', 'Horror +1'],
  ['2', '2', '2', '—'],
  ['3', '2', '2', 'Horror +1'],
  ['4', '3', '2', 'Dark Power'],
  ['5', '3', '3', 'Recover 1 Health'],
  ['6', '3', '3', 'Horror +1'],
  ['7', '4', '3', 'Recover 2 Health'],
  ['8', '4', '4', 'Horror +1'],
  ['9', '5', '4', 'Recover 2 Health. Further increases discard the next Terror card.'],
];
export const BLESSINGS = [
  ['Wisdom', 'Take an Action costing up to 3 Time', 'Discard an Action from hand if able'],
  ['Understanding', 'Reveal the top Terror and put it on top or bottom', 'Discard the next Terror'],
  ['Counsel', 'Take any top Item', 'Discard an Item if able'],
  ['Fortitude', 'Lower Horror by 1', 'Raise Horror by 1'],
  ['Knowledge', 'Peek at one token on the sheet', 'Peek at one in the general pool'],
  ['Piety', 'Recover 2 Health', 'Lose 2 Health'],
  [
    'Fear of the Lord',
    "Replace the killer's black Final Health token with white",
    "Replace the Final Girl's black Final Health token with white",
  ],
];
export const BERITH_POWERS = [
  {
    id: 'lamb',
    name: 'Lamb to the Slaughter',
    effect: "In Upkeep place the most distant Victim in Ursula's space.",
  },
  {
    id: 'alive',
    name: 'Keeping Ursula Alive',
    effect: 'In Upkeep Ursula recovers 1 Health. If already full, raise Horror by 1 instead.',
  },
  {
    id: 'rejecting',
    name: 'Rejecting God',
    effect: 'Lose 2 Time for each dove resolved, including each of two on one Action.',
  },
  {
    id: 'satanic',
    name: 'Satanic Influence',
    effect: 'In Upkeep take damage equal to the normal Victims in your space.',
    epic: true,
  },
];
export const BERITH_FINALES = [
  {
    id: 'spiritual',
    name: 'Spiritual Attack',
    effect:
      'Target nearest Victim or Final Girl, move, attack. If Ursula attacks you, lose 1 Health after the attack.',
  },
  {
    id: 'earth',
    name: 'Hell on Earth',
    effect: 'Maximize Bloodlust on reveal. Target nearest Victim or Final Girl, move, attack.',
  },
  { id: 'wants', name: 'It Wants You!', effect: 'Target the Final Girl, move, attack twice.' },
  {
    id: 'legions',
    name: 'Legions of Hell',
    effect: 'Two successive nearest-target, move, attack sequences. Raise Horror on each Victim kill.',
    epic: true,
  },
];
export const BERITH_MINORS = [
  { id: 'curse', name: 'Demonic Curse', effect: 'Hand limit 6, discard down immediately.', health: 1 },
  {
    id: 'blasphemy',
    name: 'Blasphemy',
    effect: 'Prevents resolving Expel Demon. Other dove sources remain possible.',
    health: 2,
  },
];
export const BERITH_TERRORS = [
  {
    id: 'leave',
    name: 'Leave Her! Take Me!',
    effect: 'Place Ursula with you. At 3 or more Health you may drop to 1 for a dove.',
    quantity: 1,
    death: false,
  },
  {
    id: 'hell',
    name: 'This Is Hell!',
    effect: 'Resolve two nearest-target, move, attack sequences, retargeting each time.',
    quantity: 2,
    death: true,
  },
  {
    id: 'belong',
    name: "You Don't Belong Here.",
    effect:
      'Redraw if no Victims. Otherwise target a Victim, move and attack. Raise Bloodlust if none died.',
    quantity: 2,
    death: true,
  },
  {
    id: 'exorcism',
    name: 'What a Fantastic Day for an Exorcism!',
    effect:
      'Nearest-target move and attack, Victim-target move and attack, then move toward the Final Girl.',
    quantity: 1,
    death: true,
  },
  {
    id: 'die',
    name: "You're Going to Die.",
    effect:
      'Nearest-target move and attack. Stop if no Victims remain. Otherwise place Ursula with the furthest Victim and target and attack a Victim.',
    quantity: 1,
    death: true,
  },
  {
    id: 'mother',
    name: 'Your Mother Is in Hell.',
    effect: 'Increase Horror then nearest-target move and attack.',
    quantity: 2,
    death: true,
  },
  {
    id: 'liar',
    name: "The Demon Is a Liar. Don't Listen.",
    effect:
      'Redraw without Victims. Otherwise move each Victim one space toward Ursula, then target a Victim, move and attack twice.',
    quantity: 2,
    death: true,
  },
  {
    id: 'serpents',
    name: 'Serpents Are a Symbol of Satan.',
    effect:
      "Temporary 1-Health Serpent. Permit damaging Actions. If alive it deals Ursula's Attack minus 1, minimum 1, with normal defense. Raise Bloodlust for damage taken. Serpent disappears.",
    quantity: 1,
    death: false,
  },
  {
    id: 'god',
    name: 'God Exists, and So Does Satan.',
    effect:
      'Bring Ursula to you. Hand limit may be exceeded through the next Action phase. Take Expel Demon and choose Guard, Furious Strike or lower Horror. Then attack the Final Girl.',
    quantity: 1,
    death: false,
  },
  {
    id: 'name',
    name: 'I Know Your Name, Demon!',
    effect:
      'Bring Ursula to you and make a Horror Roll. Two stars give a dove, one does nothing, failure attacks you. Raise Bloodlust if you were not attacked.',
    quantity: 1,
    death: false,
  },
];

export const BERITH_MAX = BERITH_BOARD.length - 1;
export const sides = ['Heavenly', 'Hellish'] as const;
export const fates = { expelled: 'Berith expelled', restored: 'Ursula restored', lost: 'Ursula lost' };
type Fields = Record<string, unknown>;
type Entry = {
  id?: string;
  field?: string;
  kind?: string;
  target?: string;
  momentType?: string;
  moduleData?: { module: string; changes: Fields };
};

export function berithLabel(s: Fields) {
  if (s.fate === 'expelled' || s.fate === 'restored' || s.fate === 'lost') return fates[s.fate];
  return typeof s.count === 'number' ? s.side + ' · ' + s.count + '/7' : 'Divine Blessings';
}
export function berithFacts(s: Fields) {
  return [
    s.fate === 'restored'
      ? 'Berith was expelled and Ursula came back to life.'
      : s.fate === 'lost'
        ? 'Berith was expelled but Ursula could not be restored.'
        : s.fate === 'expelled'
          ? 'Berith was expelled. Ursula’s fate is unconfirmed.'
          : s.revived
            ? 'Possessed Ursula returned to the fight.'
            : '',
    typeof s.count === 'number' ? s.side + ' blessings recorded: ' + s.count + '.' : '',
    ...BERITH_MINORS.filter((m) => typeof s[m.id] === 'number').map(
      (m) => m.name + ' ' + s[m.id] + '/' + m.health + ' Health.',
    ),
  ]
    .filter(Boolean)
    .join(' ');
}

export function validBerithChange(c: Fields) {
  const n = Object.keys(c).length;
  if (n === 2 && Number.isInteger(c.count) && Number(c.count) >= 0 && Number(c.count) <= 7) {
    if (sides.some((side) => c.side === side)) return true;
    return (
      Number.isInteger(c.from) &&
      Number(c.from) >= 0 &&
      [1, 2].includes(Number(c.count) - Number(c.from))
    );
  }
  if (n !== 1) return false;
  if (c.fate === 'expelled' || c.fate === 'restored' || c.fate === 'lost') return true;
  if (typeof c.revived === 'number') return [2, 3, 4].includes(c.revived);
  return BERITH_MINORS.some(
    ({ id, health }) =>
      c[id] === null || (Number.isInteger(c[id]) && Number(c[id]) >= 0 && Number(c[id]) <= health),
  );
}
export function berithOwnsLog(killer: string | undefined, log: readonly Entry[]) {
  return killer === BERITH || !log.some((e) => e?.moduleData?.module === 'berith');
}

// The tabletop supplies hidden values. Validate only observations and their prerequisites.
function replay(entries: readonly Entry[]) {
  let count: number | undefined,
    side: unknown,
    fate: unknown,
    revived = false;
  for (const e of entries) {
    if (e.kind === 'state' && e.field === 'killerHealth' && fate) return false;
    if (e.kind === 'moment' && e.momentType === 'killer-revived') {
      if (revived || fate || (count === 7 && side === 'Heavenly')) return false;
      revived = true;
    }
    if (e.kind === 'moment' && e.momentType === 'girl-revived' && count === 7 && side === 'Hellish')
      return false;
    if (e.moduleData?.module !== 'berith') continue;
    const c = e.moduleData.changes;
    if (c.curse !== undefined || c.blasphemy !== undefined) continue;
    if (typeof c.count === 'number') {
      if (fate || ('from' in c && (count === undefined || c.from !== count))) return false;
      count = c.count;
      if (c.side) side = c.side;
    } else if (c.revived) {
      if (fate || revived || (count === 7 && side === 'Heavenly')) return false;
      revived = true;
    } else {
      if (fate && (fate !== 'expelled' || c.fate === 'expelled')) return false;
      if (c.fate === 'restored' && count === 0) return false;
      fate = c.fate;
    }
  }
  return true;
}
export function validBerithHistory(log: readonly Entry[]) {
  if (!log.some((e) => e.moduleData?.module === 'berith')) return true;
  const relevant: Entry[] = [];
  const inactive = new Set<string>();
  for (const e of log) {
    if (
      e.moduleData?.module === 'berith' ||
      (e.kind === 'moment' && (e.momentType === 'girl-revived' || e.momentType === 'killer-revived')) ||
      (e.kind === 'state' && e.field === 'killerHealth')
    ) {
      relevant.push(e);
    } else if (
      (e.kind === 'undo' || e.kind === 'restore') &&
      e.target &&
      relevant.some((a) => a.id === e.target)
    ) {
      if (e.kind === 'undo') inactive.add(e.target);
      else inactive.delete(e.target);
    } else continue;
    if (!replay(relevant.filter((a) => !inactive.has(a.id!)))) return false;
  }
  return true;
}

// A sparse win requires the physical result. An early loss says nothing about Ursula.
export function berithFinish(s: Fields, outcome: 'won' | 'lost') {
  if (s.fate === 'restored' || s.fate === 'lost') return;
  if (outcome === 'won') return s.count === 0 ? 'empty' : 'restored';
  if (s.fate === 'expelled') return 'lost';
}
