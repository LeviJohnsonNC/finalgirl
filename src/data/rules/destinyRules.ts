import {
  CONSEQUENCES,
  DESTINY,
  DESTINY_MINORS,
  DESTINY_POWERS,
  DESTINY_SOURCE,
  DESTINY_TERRORS,
  FATED_DEATHS,
  ORDERS,
  PUNISHMENTS,
} from '@/lib/play/destiny';
import type { EntityRuleModule } from './moduleRules';

export const destinyRules: EntityRuleModule = {
  entity: DESTINY,
  filmId: 's3-terror-from-destiny',
  kind: 'killer',
  source: DESTINY_SOURCE,
  credits: { design: 'Evan Derrick', art: 'Tyler Johnson' },
  tags: [
    'Gabrielle',
    'Premonition',
    'Thwart Destiny',
    'Limbo',
    'Fated Death',
    'Fated Victims',
    'Death Order',
    'Destiny phase',
    'Punishment',
    'Consequence',
    'Unknowns',
    ...[...DESTINY_POWERS, ...DESTINY_TERRORS, ...ORDERS].map((c) => c.name),
  ],
  setup: [
    {
      type: 'list',
      items: [
        'Use any Location. Follow its Setup for the Final Girl and ordinary Victims. Omit the killer figure, board, Health and Finale. Align the two Bloodlust cards at 0 and start Horror at 5.',
        'Set the five Fated Death Terrors aside. Shuffle the other 17 Terrors with the Location Terrors and draw eight. Set one of the eight aside. Shuffle the other seven with the five Fated Deaths and put the reserved card on top. The deck has 13 cards and opens with an ordinary Terror.',
        'Randomly select a faceup Death Order. Shuffle the five round Death tokens facedown onto it. Separately shuffle the Consequences and Punishments. Deal five of each facedown with each Punishment beneath its Consequence. Put the arrow above the leftmost pair. Return the unused cards to the box.',
        'Align the five rulers along the left (blue) and bottom (green) edges. Roll one die per axis for each square Fated Victim. Choose a space at least halfway in the resulting section. Exclude exits, your space and spaces with another Fated Victim. Ordinary Victims may share it. Reroll an impossible placement until all five are placed.',
        'In the Utopia example, a vertical 1 and horizontal 4 allow the Crossroads, Water Tower or General Store. Once a Fated Victim occupies the General Store, the next one must go elsewhere.',
        'Add Thwart Destiny and one Premonition to the Action Tableau. For an easier game include both copies of Premonition.',
      ],
    },
  ],
  rules: [
    { type: 'heading', level: 3, text: 'Saving Fated Victims' },
    {
      type: 'paragraph',
      text: 'Rescue as many as you can in the correct order. Fated Victims follow the usual Victim rules, except that a Special Victim cannot replace one. At an exit, put the square portrait on the first remaining Death token without a portrait. The rescue is still pending. If a Fated Victim dies outside a Fated Death resolution, put them in Limbo. Defer Bloodlust until their token is revealed.',
    },
    { type: 'heading', level: 3, text: 'Fated Death · even when discarded' },
    {
      type: 'list',
      items: [
        'Start at START and follow the arrows. Set aside any occupant on the next round token and reveal the token if needed. Resolve this before discarding a Fated Death for any reason.',
        'Match — immediately take the Saved benefit and put that person on your Final Girl card. At the start of the next Action phase you may take the usual rescue reward.',
        'Empty or mismatch — find the pictured person on the board, on another token or in Limbo. Apply the Limbo penalty only if they were already in Limbo. Kill the pictured person even if Location rules protect them. Increase Bloodlust and put them on the indicated Consequence.',
        'A mismatched occupant goes to Limbo. Other waiting portraits stay put. Discard the resolved Death token and move the arrow one pair to the right. The next token and next Consequence always have the same ordinal position.',
      ],
    },
    {
      type: 'table',
      headers: ['Fated Death', 'Saved', 'Limbo'],
      rows: FATED_DEATHS.map((c) => [c.label, c.saved, c.limbo]),
    },
    {
      type: 'paragraph',
      text: 'Example — the cheerleader exits first, the rebel second. The first Death token shows the rebel. Move him from the second token to the first Consequence and increase Bloodlust. He was waiting, so skip the Limbo penalty. The cheerleader enters Limbo and her own penalty waits for her token. The second token is now free.',
    },
    {
      type: 'paragraph',
      text: 'Once no Fated Victim remains on the board, draw and resolve two Terrors in every subsequent Killer phase. People waiting on tokens, in Limbo, on Consequences or saved are all off the board.',
    },
    { type: 'heading', level: 3, text: 'Death Orders and the Destiny symbol' },
    {
      type: 'paragraph',
      text: 'Each Killer Action on a Terror becomes one Destiny symbol. Resolve each symbol separately with your Order. Ignore other killer-specific instructions and retain unrelated Location effects.',
    },
    { type: 'destiny-photos', photos: ORDERS.map((c) => ({ id: c.id, label: c.name })) },
    {
      type: 'table',
      headers: ['Order', 'Path from START', 'Symbol'],
      rows: ORDERS.map((c) => [c.name, c.path, c.effect]),
    },
    { type: 'heading', level: 3, text: 'Bloodlust' },
    {
      type: 'table',
      headers: ['Position', 'Effect on entry'],
      rows: [
        'Start',
        '+1 Horror',
        'Reveal Dark Power',
        '—',
        'Destiny symbol',
        '+2 Horror',
        'Destiny symbol',
        '+1 Horror',
        '—',
      ].map((effect, i) => [String(i), effect]),
    },
    { type: 'paragraph', text: 'Beyond 8, resolve one Destiny symbol at most once per phase.' },
    { type: 'heading', level: 3, text: 'Actions and Unknowns' },
    {
      type: 'list',
      items: [
        'Thwart Destiny costs 1 Time. Play this Reaction in any phase to ignore one entire symbol, including both effects of Double Trouble.',
        'Premonition costs 2 Time. On one, two or three stars reveal that many Unknowns. On no stars raise Horror by 1 and lose 1 Time. Turn chosen facedown cards or tokens faceup. Options include Death tokens, Consequences, Punishments, the Dark Power and top Terror, Event or Item cards.',
        'Gabrielle has 5 Health. Her four rescue choices are move one space, heal one, take a Search card or lower Horror by one. Her Ultimate lets her look once per Action phase at the top of any deck, Dark Power or Finale if present. Looking leaves it facedown. Each extra rescue gives 1 Time.',
      ],
    },
    { type: 'heading', level: 3, text: 'Dark Powers and Terror' },
    { type: 'table', headers: ['Dark Power', 'Effect'], rows: DESTINY_POWERS.map((c) => [c.name, c.effect]) },
    {
      type: 'paragraph',
      text: 'Both Minor Dark Powers can be active. Neither has Health. When you roll at least two stars on Premonition, discard one active Minor per resolution.',
    },
    {
      type: 'table',
      headers: ['Terror', 'Copies', 'Effect'],
      rows: DESTINY_TERRORS.map((c) => [c.name, String(c.quantity), c.effect]),
    },
    { type: 'heading', level: 3, text: 'Destiny phase · after the last Terror' },
    {
      type: 'paragraph',
      text: 'Go straight to the Destiny phase when the final Terror resolves. There is no Finale. Work left to right. Skip empty Consequences and turn up occupied ones as needed. Meet each requirement with the resources still available. Discard or assign what it requires immediately.',
    },
    { type: 'list', items: CONSEQUENCES },
    {
      type: 'paragraph',
      text:
        'If you cannot meet a requirement, reveal the Punishment beneath it and lose that much Health. The ten cards show ' +
        PUNISHMENTS.join(', ') +
        ' Health loss. A blank costs zero. Include any extra hearts from Death Craves Our Blood.',
    },
    {
      type: 'paragraph',
      text: 'Resolve your own Final Health as usual. If you revive, ignore any excess loss from that Punishment alone. Continue to the next occupied card. Survive all applicable checks to win, subject to any separate Location objective. A perfect rescue record is optional.',
    },
  ],
};
