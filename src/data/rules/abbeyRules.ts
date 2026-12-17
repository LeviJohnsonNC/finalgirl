import {
  ABBEY,
  ABBEY_SOURCE,
  ABBEY_EVENTS,
  ABBEY_LORE,
  ABBEY_SETUPS,
  ABBEY_TERRORS,
  ABBEY_ITEMS,
} from '../../../supabase/functions/_shared/play/abbeyCatalog';
import type { EntityRuleModule, ModulePromptContext } from './moduleRules';
export const abbeyRules: EntityRuleModule = {
  entity: ABBEY,
  kind: 'location',
  filmId: 's4-demon-shadows',
  source: ABBEY_SOURCE,
  credits: { design: 'Mike Martins', art: 'Lars Krause' },
  tags: [
    'L’Armes Abbey',
    'Larmes Abbey',
    'malice',
    'cursed 5',
    'blessed',
    'benediction',
    'donkey',
    'improvise',
    'repentance',
    'expel demon',
    ...ABBEY_SETUPS.map((s) => s.name),
    ...[...ABBEY_EVENTS, ...ABBEY_TERRORS, ...ABBEY_ITEMS].map((c) => c.name),
  ],
  setup: [
    { type: 'paragraph', text: ABBEY_LORE },
    { type: 'abbey-donkey' },
    {
      type: 'list',
      items: [
        'With the title at the top, the church wings flank the pews. The lower courtyard is between the Cloister and the Museum. The unnamed southwest Exit is below the Cemetery. Other Exits are the Abbess’ Office and Entry Hall. Search the Sacristy, Museum and Kitchen.',
        'Place four Malice tokens. Put one at the Killer start and one in each of three adjacent spaces. With only two adjacent spaces, choose the last space from the next closest.',
        'Put the Donkey in the Cloister. Add both Benediction cards to the Action Tableau.',
      ],
    },
    { type: 'heading', level: 3, text: 'Setup cards · 12 Victims each' },
    ...ABBEY_SETUPS.flatMap((s) => [
      { type: 'heading' as const, level: 3 as const, text: s.name },
      {
        type: 'paragraph' as const,
        text: `Killer — ${s.killer}. Final Girl — ${s.girl}. Victims — ${s.victims}.`,
      },
    ]),
  ],
  rules: [
    { type: 'heading', level: 3, text: 'Malice' },
    {
      type: 'paragraph',
      text: 'For each Malice icon, place one token in the active Killer’s space. If occupied by Malice, choose the nearest space without it. With multiple active Killers use the one closest to you. With none on the board, reveal a random Setup and use its K space for this placement only. Return removed tokens to the pool.',
    },
    {
      type: 'callout',
      variant: 'critical',
      text: 'All 14 tokens may be on the board. You immediately lose if you then have to place another.',
    },
    { type: 'heading', level: 3, text: 'Blessed and Cursed dice' },
    {
      type: 'paragraph',
      text: 'Malice in your space contributes a Cursed icon to Horror Rolls. Cancel opposing icons in pairs. A tie uses normal dice. Otherwise replace exactly one normal die with the majority type. Never roll both special dice together.',
    },
    {
      type: 'table',
      headers: ['Face', 'Blessed', 'Cursed'],
      rows: [
        ['1', 'Blank', 'Lose 1 Health'],
        ['2', '★', 'Blank'],
        ['3–4', 'Discard 2 for ★', 'Discard 2 for ★'],
        ['5', '★', 'Discard 2 for ★'],
        ['6', '★★', '★'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Discard two Action cards per convertible die for one success. Improvise applies to Cursed 5 too. Only a Health loss on the final Horror Roll costs 1 Health.',
    },
    { type: 'heading', level: 3, text: 'Benediction · 1 Time' },
    {
      type: 'table',
      headers: ['Successes', 'Effect'],
      rows: [
        ['★★★', 'Remove Malice from your space and all adjacent spaces.'],
        ['★★', 'Remove Malice from your space and one adjacent space.'],
        ['★', 'Remove Malice from your space or one adjacent space.'],
        ['Failure', 'Place one Malice as usual.'],
      ],
    },
    { type: 'heading', level: 3, text: 'Events' },
    { type: 'table', headers: ['Card', 'Effect'], rows: ABBEY_EVENTS.map((c) => [c.name, c.effect]) },
    { type: 'heading', level: 3, text: 'Location Terrors' },
    {
      type: 'table',
      headers: ['Card', 'Resolve in order'],
      rows: ABBEY_TERRORS.map((c) => [c.name, c.effect]),
    },
    { type: 'heading', level: 3, text: 'Items' },
    {
      type: 'table',
      headers: ['Card', 'Effect'],
      rows: ABBEY_ITEMS.map((c) => [c.name + (c.quantity === 2 ? ' ×2' : ''), c.effect]),
    },
  ],
};
export const ABBEY_CONTEXT: ModulePromptContext = {
  rulesSummary:
    'Malice spreads through the Abbey. Fourteen placed tokens are legal. A further required placement or the three-star Sins of the Past result can end the game without anyone dying.',
  narrativeGuidance:
    ABBEY_LORE +
    ' Only confirmed outcomes establish losses. Repentance suppresses Blessed dice, independently of Berith’s Divine Blessings. Keep the selected killer and cast.',
  visualGuidance:
    'Weathered limestone arches, secluded cloister fountain, overgrown cemetery and candlelit sanctuary. Use the selected cast. Avoid literal dice, Malice tokens or game components.',
};
