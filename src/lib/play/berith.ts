export * from '../../../supabase/functions/_shared/play/berith';

import type { ModuleState } from './modules';

export function berithFinalHealthStatus(state: ModuleState, legacyRevival: boolean) {
  if (state.fate) return 'expelled';
  if (state.revived || legacyRevival) return 'returned';
  if (state.count === 7 && state.side === 'Heavenly') return 'white';
  return 'available';
}
