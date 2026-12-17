import {
  BERITH,
  BERITH_ACTION,
  BERITH_BOARD,
  BERITH_SOURCE,
  BERITH_POWERS,
  BERITH_FINALES,
  BERITH_MINORS,
  BERITH_TERRORS,
  BLESSINGS,
} from '@/lib/play/berith';
import type { EntityRuleModule } from './moduleRules';

const gallery = (cards: { id: string; name: string }[]) => ({
  type: 'berith-photos' as const,
  photos: cards.map(({ id, name }) => ({ id, label: name })),
});
export const berithRules: EntityRuleModule = {
  entity: BERITH,
  filmId: 's4-demon-shadows',
  kind: 'killer',
  source: BERITH_SOURCE,
  credits: { design: 'Mike Martins', art: 'Lars Krause' },
  tags: [
    'The Fallen Angel',
    'Ursula',
    'Rita',
    'Lindi',
    'Divine Blessings',
    'Expel Demon',
    'Heavenly',
    'Hellish',
    ...BLESSINGS.map((b) => b[0]),
    ...[...BERITH_POWERS, ...BERITH_MINORS, ...BERITH_FINALES, ...BERITH_TERRORS].map((c) => c.name),
  ],
  setup: [
    {
      type: 'list',
      items: [
        'Start at Horror 3, Killer Health 7 and Bloodlust 0. The Killer piece and its stats represent Ursula, the nun possessed by Berith.',
        'Choose the Heavenly (normal) or Hellish (hard) side of Divine Blessings. Add both Expel Demon cards to the Action Tableau.',
      ],
    },
  ],
  rules: [
    { type: 'heading', level: 3, text: 'Killer Phase' },
    {
      type: 'paragraph',
      text: BERITH_ACTION + ' On cards, nearest target means the closest Victim or Final Girl.',
    },
    { type: 'table', headers: ['Bloodlust', 'Attack', 'Move', 'When reached'], rows: BERITH_BOARD },
    { type: 'heading', level: 3, text: 'Divine Blessings' },
    {
      type: 'paragraph',
      text: 'For each dove, place an available black Final Health token face down in the first empty space, then resolve that row. Tokens assigned elsewhere or removed are unavailable. Only peek, reveal or remove a placed token when instructed.',
    },
    { type: 'table', headers: ['Blessing', 'Heavenly', 'Hellish'], rows: BLESSINGS },
    { type: 'heading', level: 3, text: 'Expel Demon' },
    gallery([{ id: 'expel', name: 'Expel Demon · 2 Time' }]),
    {
      type: 'paragraph',
      text: 'Buy for 2 Time. Play only in Ursula’s space. Resolve each dove before continuing. Terror cards can also grant doves.',
    },
    {
      type: 'table',
      headers: ['Successes', 'Resolve in order'],
      rows: [
        ['3', 'Two doves, then lose 1 Time.'],
        ['2', 'One dove, then lose 1 Time.'],
        ['1', 'One dove. Lose 1 Health or raise Horror by 1. Then lose 1 Time.'],
        ['0', 'One dove. Lose 1 Health, raise Horror by 1 and lose 2 Time.'],
      ],
    },
    {
      type: 'callout',
      variant: 'critical',
      title: 'Saving Ursula',
      text: 'Resolve the Killer’s own Final Health normally, including any revival. Only after defeat does Berith leave. Reveal all tokens on the sheet. Any Health restores Ursula and wins the game. Without a Health result you lose. Even one token can save her.',
    },
    { type: 'heading', level: 3, text: 'Dark Powers' },
    gallery(BERITH_POWERS),
    {
      type: 'table',
      headers: ['Dark Power', 'Effect'],
      rows: BERITH_POWERS.map((c) => [c.name + (c.epic ? ' · Epic' : ''), c.effect]),
    },
    gallery(BERITH_MINORS),
    {
      type: 'table',
      headers: ['Minor Dark Power', 'Health', 'Effect'],
      rows: BERITH_MINORS.map((c) => [c.name, String(c.health), c.effect]),
    },
    { type: 'heading', level: 3, text: 'Finales' },
    gallery(BERITH_FINALES),
    {
      type: 'table',
      headers: ['Finale', 'Effect'],
      rows: BERITH_FINALES.map((c) => [c.name + (c.epic ? ' · Epic' : ''), c.effect]),
    },
    { type: 'heading', level: 3, text: 'Terror · 14 cards plus both Minor Dark Powers' },
    gallery(BERITH_TERRORS),
    {
      type: 'table',
      headers: ['Terror', 'Copies', 'Effect'],
      rows: BERITH_TERRORS.map((c) => [c.name, String(c.quantity), c.effect]),
    },
  ],
};
