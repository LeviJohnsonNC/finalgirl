import type { GameResult } from '@/hooks/useGameHistory';
import { format, isValid } from 'date-fns';

export type BookFilter = 'all' | GameResult['outcome'];

function normalize(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^\p{L}\p{N}/-]+/gu, ' ').trim();
}

// Index only summary fields. Use the same local calendar day as the cover label.
export function scrapbookEntry(game: GameResult) {
  const dated = isValid(game.timestamp);
  const date = dated ? format(game.timestamp, 'MMM d, yyyy') : 'Undated';
  const dates = dated
    ? format(game.timestamp, 'MMMM d dd yyyy yyyy-MM-dd M/d M/d/yyyy MM/dd MM/dd/yyyy')
    : date;
  const cast = normalize([game.finalGirl, game.killer, game.location].join(' '));
  return { game, date, cast, dates: normalize(dates).split(' ') };
}

export function searchScrapbooks(entries: ReturnType<typeof scrapbookEntry>[], filter: BookFilter, query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return entries.filter(({ game, cast, dates }) =>
    (filter === 'all' || game.outcome === filter) &&
    terms.every(term => cast.includes(term) || dates.some(value =>
      /^[\d/]+$/.test(term) ? value === term : value.startsWith(term)
    ))
  );
}
