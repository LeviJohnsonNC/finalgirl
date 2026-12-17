export const ABBEY = "L'Armes Abbey";
export const ABBEY_MODULE = 'larmes-abbey';
export const ABBEY_SOURCE = 'A Demon in the Shadows · L’Armes Abbey board, booklet and cards';
export const ABBEY_LORE =
  'Local historian Amelie Rosier traces the abandoned town’s name to stockpiles of weapons, or perhaps to tears for souls lost in war. The Ursulines built an abbey to win converts. What happened inside only deepened the fear that the land was cursed.';
export const ABBEY_SPACES = [
  'Sanctuary',
  'Sacristy',
  'Chapter Room',
  'Abbess’ Office',
  'Dormitory',
  'Cemetery',
  'Scriptorium',
  'Library',
  'Cloister',
  'Refectory',
  'Kitchen',
  'Museum',
  'Hospitium',
  'Entry Hall',
  'Southwest Exit',
  'Left church wing',
  'Right church wing',
  'Church pews',
  'Lower courtyard',
];
export const ABBEY_SETUPS = [
  {
    name: 'Sunday Mass',
    killer: 'Southwest Exit',
    girl: 'Sanctuary',
    victims:
      'Cemetery 1, left church wing 2, church pews 2, right church wing 2, lower courtyard 1, Chapter Room 1, Kitchen 2, Dormitory 1',
  },
  {
    name: 'Reflection & Meditation',
    killer: 'Museum',
    girl: 'Hospitium',
    victims:
      'Southwest Exit 1, left church wing 1, church pews 1, right church wing 1, Sanctuary 1, lower courtyard 1, Cloister 1, Scriptorium 1, Chapter Room 1, Library 1, Refectory 1, Dormitory 1',
  },
  {
    name: 'Supper Time',
    killer: 'Chapter Room',
    girl: 'Southwest Exit',
    victims:
      'Cemetery 1, church pews 1, Sanctuary 1, Sacristy 1, Cloister 1, Scriptorium 1, Refectory 4, Abbess’ Office 1, Kitchen 1',
  },
  {
    name: 'Daily Chores',
    killer: 'Cemetery',
    girl: 'Chapter Room',
    victims:
      'Southwest Exit 1, left church wing 1, right church wing 1, Museum 1, Hospitium 1, lower courtyard 1, Cloister 1, Scriptorium 1, Library 1, Refectory 1, Kitchen 1, Dormitory 1',
  },
  {
    name: 'Tourism Bus',
    killer: 'Long church space with pews',
    girl: 'Abbess’ Office',
    victims: 'Cemetery 1, Sanctuary 2, Museum 2, Hospitium 2, Cloister 2, Library 2, Kitchen 1',
  },
];
export const ABBEY_EVENTS = [
  {
    id: 'damian',
    name: 'Father Damian',
    effect:
      'White Victim in the Sacristy. Follows into the Killer’s space. Can be attacked only with no other Victims there. In your space he grants a Blessed icon for all Horror Rolls and may remove Malice there once per Action phase. If killed in your space, +3 Horror. Discard when he leaves play.',
  },
  {
    id: 'quebecer',
    name: 'The Quebecer',
    effect:
      'Blue Victim in the Dormitory. Normal Victims with him will follow only if he also comes. When he follows, one additional Victim may follow you. During Upkeep, if with you, lose 1 Time per Victim in your space. Discard when he leaves.',
  },
  {
    id: 'abbess',
    name: 'The Abbess',
    effect:
      'Orange Victim in the Abbess’ Office. During Upkeep move one space toward the closest normal Victim outside the Dormitory. Normal Victims at her start and end move two spaces toward the Dormitory. Discard when she leaves.',
  },
  {
    id: 'crocodile',
    name: 'Demonic Crocodile',
    effect:
      'Museum. Enemies cannot target or kill it. You can. Movement, attack and Health are each 1. At the end of the Killer phase target the Final Girl or a Victim, move, attack, then panic all Victims there. Discard on death.',
  },
  {
    id: 'mass',
    name: 'Black Mass',
    effect: 'During Upkeep resolve one Malice if none was added this turn.',
  },
  {
    id: 'sins',
    name: 'Sins of the Past',
    effect:
      'Roll three dice. Three stars mean immediate loss. This printed three-die check is separate from Horror Roll substitutions. Otherwise place Repentance at the Sanctuary and ignore all Blessed die icons until removed there for 3 Time. Discard on removal.',
  },
  {
    id: 'breaking',
    name: 'Breaking the Curse',
    effect: 'Take a Benediction from the tableau. If both are in hand, lower Horror by one. Discard.',
  },
  {
    id: 'pilgrimage',
    name: 'Pilgrimage',
    effect: 'Place two Victims each in the Hospitium, Refectory and Sanctuary. Discard.',
  },
  {
    id: 'rhyme',
    name: 'Maddening Nursery Rhyme',
    effect: 'In the space with the most Victims, kill one and panic the others. Discard.',
  },
  { id: 'leap', name: 'Leap of Faith', effect: 'Look through unused Items and take one. Discard.' },
] as const;
export const ABBEY_PEOPLE = {
  damian: ABBEY_EVENTS[0].name,
  quebecer: ABBEY_EVENTS[1].name,
  abbess: ABBEY_EVENTS[2].name,
};
export const SIN_OPENING =
  'Kill the closest Victim to you among those in spaces with Malice. If your space has Malice, take 2 damage. You may defend as normal.';
export const ABBEY_TERRORS = [
  {
    name: 'Pride',
    effect:
      'With more than one Item discard one at random. Draw an Event, raise Horror one, add one Malice.',
  },
  {
    name: 'Gluttony',
    effect:
      'With at least seven Action cards in hand discard two at random. Draw an Event, raise Horror one, add one Malice.',
  },
  {
    name: 'Lust',
    effect: 'Kill a Victim in your space. Draw an Event, raise Horror one, add one Malice.',
  },
  {
    name: 'Greed',
    effect:
      'Apply a Cursed icon to Item-taking Actions until the next Killer phase. Target Final Girl or Victim, move, attack, add two Malice.',
  },
  {
    name: 'Sloth',
    effect:
      'Apply a Cursed icon to movement Actions until the next Killer phase. Target Final Girl or Victim, move, attack, add two Malice.',
  },
  {
    name: 'Envy',
    effect:
      'Apply a Cursed icon to attack Actions until the next Killer phase. Draw an Event, add two Malice.',
  },
  {
    name: 'Wrath',
    effect:
      'Apply a Cursed icon to Reactions until the next Terror draw. Target Final Girl, move, attack, add two Malice.',
  },
  {
    name: 'Witch’s Totem',
    effect:
      'Place two Victims at Entry Hall, target a Victim, move twice, attack twice, add two Malice.',
  },
].map((card) => ({
  ...card,
  effect: card.name === 'Witch’s Totem' ? card.effect : SIN_OPENING + ' ' + card.effect,
}));
export const ABBEY_ITEMS = [
  {
    name: 'Holy Chalice',
    quantity: 1,
    effect:
      'Discard during the Action phase to recover 3 Health, or on revealing your own blank black Final Health token to return with 1. Keep this separate from Ursula’s check.',
  },
  {
    name: 'Holy Water',
    quantity: 2,
    effect:
      'One hand, three uses each. Bless a Horror Roll or remove Malice in your space. With Aspergillum in the other hand also remove an adjacent Malice when cleansing.',
  },
  {
    name: 'Rosary',
    quantity: 2,
    effect: 'Two uses each. Spend 2 Time in the Killer phase to ignore a Horror increase.',
  },
  {
    name: 'Crucifix',
    quantity: 1,
    effect: 'One hand. Discard to ignore a Horror increase or end an Enemy’s movement when adjacent.',
  },
  {
    name: 'Thurible',
    quantity: 1,
    effect: 'One hand, range 0–1, one damage. Discard when used at range 1.',
  },
  {
    name: 'St. Paul’s Chains',
    quantity: 1,
    effect:
      'One hand, range 0, one damage. Bless attack Actions. May discard on damaging an Enemy to place the Chain in their space. Ignore that Enemy’s next attack and discard the token.',
  },
  {
    name: 'St. Lucy’s Eyes',
    quantity: 1,
    effect: 'Bless Item-taking Actions. Draw and keep one extra Item.',
  },
  {
    name: 'St. Longinus’ Spear',
    quantity: 1,
    effect:
      'One hand, range 0, one damage. Bless attack Actions. May move an Enemy damaged with it one space.',
  },
  {
    name: 'St. Peter’s Sword',
    quantity: 1,
    effect: 'Two hands, range 0, two damage. Bless attack Actions. Cannot modify Reactions.',
  },
  { name: 'St. Joan’s Armor', quantity: 1, effect: 'Bless Reactions.' },
  {
    name: 'St Constantine’s Shield',
    quantity: 1,
    effect: 'One hand, three uses. Ignore up to two damage.',
  },
  { name: 'Holy Bible', quantity: 1, effect: 'One hand. Bless Benediction and Expel Demon.' },
  {
    name: 'Padlock Key',
    quantity: 1,
    effect:
      'Donkey may move with you. Roll 1–3 for one fewer space, minimum one, or 4–6 for one extra. Once per Action phase with the Donkey and an Enemy, roll 5–6 to deal two damage to that Enemy.',
  },
  { name: 'Knife', quantity: 1, effect: 'One hand, range 0, one damage.' },
  { name: 'St. Martin’s Cloak', quantity: 1, effect: 'Bless movement Actions.' },
  {
    name: 'Aspergillum',
    quantity: 1,
    effect:
      'One hand, range 0, one damage. Spend a Holy Water use from the other hand for one additional damage.',
  },
];
