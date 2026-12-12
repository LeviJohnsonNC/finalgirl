import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { GameResult } from '@/hooks/useGameHistory';
import { scrapbookEntry, searchScrapbooks, type BookFilter } from '@/lib/scrapbookSearch';
import { ScrapbookCover } from './ScrapbookCover';

const PAGE_SIZE = 12;
const filters = [
  ['all', 'Both books'], ['won', 'Wins'], ['lost', 'Losses'],
] as const;

export interface ScrapbookBookmark {
  filter: BookFilter;
  query: string;
  visibleCount: number;
  index: number;
  id: string;
  top: number;
}

interface ScrapbookGridProps {
  games: GameResult[];
  isMobile: boolean;
  bookmark?: ScrapbookBookmark;
  onSelectGame: (game: GameResult, bookmark: ScrapbookBookmark) => void;
  type: 'finalGirl' | 'killer';
}

export const ScrapbookGrid = ({ games, isMobile, bookmark, onSelectGame, type }: ScrapbookGridProps) => {
  const [failedUrls, setFailedUrls] = useState<Record<string, string>>({});
  const [visibleCount, setVisibleCount] = useState(bookmark?.visibleCount ?? PAGE_SIZE);
  const [filter, setFilter] = useState<BookFilter>(bookmark?.filter ?? (type === 'finalGirl' ? 'won' : 'lost'));
  const [query, setQuery] = useState(bookmark?.query ?? '');
  const [highlight, setHighlight] = useState(bookmark?.id);
  const search = useRef<HTMLInputElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const entries = useMemo(() => games.map(scrapbookEntry), [games]);
  const matches = useMemo(() => searchScrapbooks(entries, filter, query), [entries, filter, query]);

  // Restore the row before paint, then focus once any confirmation dialog
  // has released its focus trap. Artwork refreshes must never move focus.
  useLayoutEffect(() => {
    if (bookmark && scroll.current) scroll.current.scrollTop = bookmark.top;
  }, [bookmark]);

  useEffect(() => {
    const list = scroll.current;
    if (!bookmark || !list) return;
    const covers = list.querySelectorAll<HTMLButtonElement>('.scrapbook-thumbnail');
    const cover = Array.from(covers).find(button => button.dataset.gameId === bookmark.id)
      ?? covers[Math.min(bookmark.index, covers.length - 1)];
    if (!cover) return search.current?.focus({ preventScroll: true });
    cover.focus({ preventScroll: true });
    const card = cover.getBoundingClientRect();
    const area = list.getBoundingClientRect();
    if (area.height && (card.bottom <= area.top || card.top >= area.bottom)) {
      cover.scrollIntoView({ block: 'center' });
    }
  }, [bookmark]);

  function resetPage() {
    setHighlight(undefined);
    setVisibleCount(PAGE_SIZE);
    if (scroll.current) scroll.current.scrollTop = 0;
  }

  const visible = matches.slice(0, visibleCount);
  const preview = visible.find(({ game }) => game.id === highlight) ?? visible[0];

  const hasPoster = (game: GameResult) => game.posterImageUrl && failedUrls[game.id] !== game.posterImageUrl;
  const cover = (game: GameResult, featured = false) =>
    hasPoster(game) ? (
      <img
        src={game.posterImageUrl}
        alt={featured ? '' : `${game.finalGirl} story`}
        className={featured ? 'scrapbook-preview-poster' : 'thumbnail-image'}
        loading="lazy"
        decoding="async"
        onError={() => setFailedUrls(prev => ({ ...prev, [game.id]: game.posterImageUrl! }))}
      />
    ) : <ScrapbookCover key={game.id} game={game} />;

  const indexPage = (
    <div className="scrapbook-index">
      <div className="scrapbook-index-title">
        <h3 className="font-horror text-xl sm:text-2xl">
          {filter === 'all' ? 'Archive' : filter === 'won' ? 'Survivors' : 'Victims'}
        </h3>
        <span role="status">{matches.length} {matches.length === 1 ? 'story' : 'stories'}</span>
      </div>
      <div className="scrapbook-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" ref={search} value={query} aria-label="Search by Final Girl, killer, location or date"
          placeholder="Cast, location or date" autoComplete="off" spellCheck={false}
          onChange={event => { setQuery(event.target.value); resetPage(); }} />
        {query && <button type="button" aria-label="Clear search"
          onClick={() => { setQuery(''); resetPage(); search.current?.focus(); }}>
          <X size={18} aria-hidden="true" />
        </button>}
      </div>
      <div role="group" aria-label="Filter by outcome" className="scrapbook-filters">
        {filters.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value}
            onClick={() => { if (value !== filter) { setFilter(value); resetPage(); } }}>
            {label}
          </button>
        ))}
      </div>
      <div ref={scroll} className="scrapbook-scroll">
        {!matches.length && <p className="scrapbook-empty">No stories found. Try a different search or filter.</p>}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pb-4">
          {visible.map(({ game, date }, index) => (
            <button
              type="button"
              onClick={() => onSelectGame(game, {
                filter, query, visibleCount, index, id: game.id, top: scroll.current?.scrollTop ?? 0,
              })}
              data-game-id={game.id}
              onFocus={() => setHighlight(game.id)}
              onPointerEnter={() => { if (!isMobile) setHighlight(game.id); }}
              aria-label={`Open ${game.finalGirl} story`}
              aria-description={`${game.killer} · ${game.location} · ${date} · ${game.outcome}`}
              key={game.id}
              className="scrapbook-thumbnail group"
              style={{
                '--rotation': `${(index % 5 - 2) * 2}deg`
              } as React.CSSProperties}
            >
              <span className="thumbnail-frame">
                {cover(game)}
                {filter === 'all' && hasPoster(game) && (
                  <span className="scrapbook-outcome" data-outcome={game.outcome}>{game.outcome}</span>
                )}
              </span>
              <span className="thumbnail-label">
                <strong>{game.finalGirl}</strong>
                <small>{date}</small>
              </span>
            </button>
          ))}
        </div>
        {visibleCount < matches.length && (
          <button
            type="button"
            onClick={() => setVisibleCount(count => count + PAGE_SIZE)}
            className="mx-auto mb-4 block min-h-[44px] type-caption text-amber-900 hover:text-amber-950 underline underline-offset-4"
          >
            Load more recovered photos
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {!isMobile && (
        <div className="scrapbook-page scrapbook-page-left" aria-hidden="true">
          <div className="page-content scrapbook-preview">
            {preview && (
              <figure>
                {cover(preview.game, true)}
                <figcaption>
                  <strong>{preview.game.finalGirl} vs. {preview.game.killer}</strong>
                  <span>{preview.game.location}</span>
                  <small>{preview.date} · {preview.game.outcome}</small>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      )}
      <div className="scrapbook-page scrapbook-page-right">
        <div className="page-content">{indexPage}</div>
      </div>
    </>
  );
};
