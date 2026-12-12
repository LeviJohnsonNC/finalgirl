import { describe, expect, it } from 'vitest';
import { scrapbookEntry, searchScrapbooks } from './scrapbookSearch';

const match = scrapbookEntry({
  id: 'a', finalGirl: 'Gabrielle', killer: 'Destiny', location: 'Camp Happy Trails',
  timestamp: new Date(2026, 9, 22, 23, 59).getTime(), outcome: 'won', introStory: 'Classified',
});
const other = scrapbookEntry({
  id: 'b', finalGirl: 'Adélaïde', killer: "The Volk'ar", location: 'Creech Manor',
  timestamp: new Date(2026, 9, 2).getTime(), outcome: 'lost',
});
const entries = [match, other];

describe('Scrapbook search', () => {
  it('combines terms from different summary fields, ignoring accents and apostrophe styles', () => {
    expect(searchScrapbooks(entries, 'all', '  happy  GAB DESTINY trails ')).toEqual([match]);
    expect(searchScrapbooks(entries, 'all', 'adelaide Volk’ar')).toEqual([other]);
    expect(searchScrapbooks(entries, 'all', 'Classified')).toEqual([]);
    expect(searchScrapbooks(entries, 'all', 'Destiny manor')).toEqual([]);
  });

  it('filters either book and preserves archive order', () => {
    expect(searchScrapbooks(entries, 'all', '2026')).toEqual(entries);
    expect(searchScrapbooks(entries, 'lost', 'Oct')).toEqual([other]);
    expect(searchScrapbooks(entries, 'won', '')).toEqual([match]);
  });

  it('matches the local cover date, separates single-digit days and handles undated rows', () => {
    for (const date of ['Oct 22, 2026', 'October 22', '10/22/2026', '2026-10-22']) {
      expect(searchScrapbooks(entries, 'all', date)).toEqual([match]);
    }
    for (const date of ['Oct 2', '10/2', '10/02']) {
      expect(searchScrapbooks(entries, 'all', date)).toEqual([other]);
    }
    const legacy = scrapbookEntry({ ...other.game, timestamp: NaN });
    expect(searchScrapbooks([legacy], 'all', 'undated')).toEqual([legacy]);
  });
});
