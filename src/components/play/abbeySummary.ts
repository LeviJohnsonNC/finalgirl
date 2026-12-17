import type { ControlsProps } from './moduleDefinitions';
import type { moduleState } from '@/lib/play/modules';
import { freshAbbey, abbeyLoss, abbeyLossNames } from '../../../supabase/functions/_shared/play/abbey';
type State = ReturnType<typeof moduleState>;
export function current(state: State, p?: ControlsProps) {
  return p?.abbeyFresh && !p.events.length ? freshAbbey(p.killer, p.startingEvent) : state;
}
export function abbeySummary(state: State, p?: ControlsProps) {
  const s = current(state, p),
    loss = abbeyLoss(s);
  if (loss) return abbeyLossNames[loss] + ' · Lost';
  return [
    typeof s.malice === 'number' ? 'Malice ' + s.malice + ' / 14' : 'Malice unrecorded',
    s.repentance === 'active' && 'Repentance',
    s.repentance === 'pending' && 'Sins roll pending',
  ]
    .filter(Boolean)
    .join(' · ');
}
