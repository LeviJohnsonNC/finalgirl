import { ScrapbookCover } from './ScrapbookCover';
import { useState } from 'react';
import { GameResult } from '@/hooks/useGameHistory';
import { format, isValid } from 'date-fns';

interface ScrapbookGridProps {
  games: GameResult[];
  selectedGameId: string | null;
  onSelectGame: (game: GameResult) => void;
  type: 'finalGirl' | 'killer';
}

export const ScrapbookGrid = ({ games, selectedGameId, onSelectGame, type }: ScrapbookGridProps) => {
  const [failedUrls, setFailedUrls] = useState<Record<string, string>>({});
  const [visibleCount, setVisibleCount] = useState(12);
  const visibleGames = games.slice(0, visibleCount);

  if (games.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="font-horror text-lg text-muted-foreground/60 text-center px-4">
          {type === 'finalGirl' 
            ? "No tales yet... survive to write your story"
            : "No victims claimed... the hunt continues"
          }
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <h3 className="font-horror text-xl sm:text-2xl text-center mb-4 text-amber-900/90">
        {type === 'finalGirl' ? 'Survivors' : 'Victims'}
      </h3>
      
      <div className="flex-1 overflow-y-auto pr-2 scrapbook-scroll">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pb-4">
          {visibleGames.map((game, index) => {
            const date = isValid(game.timestamp) ? format(game.timestamp, 'MMM d, yyyy') : 'Undated';
            return (
              <button
                type="button" onClick={() => onSelectGame(game)}
                aria-label={`Open ${game.finalGirl} story`}
                aria-description={`${game.killer} · ${game.location} · ${date} · ${game.outcome}`}
                key={game.id}
                className={`scrapbook-thumbnail group ${
                  selectedGameId === game.id ? 'thumbnail-selected' : ''
                }`}
                style={{
                  '--rotation': `${(index % 5 - 2) * 2}deg`
                } as React.CSSProperties}
              >
                <span className="thumbnail-frame">
                  {game.posterImageUrl && failedUrls[game.id] !== game.posterImageUrl ? (
                    <img
                      src={game.posterImageUrl}
                      alt={`${game.finalGirl} story`}
                      className="thumbnail-image"
                      loading="lazy"
                      decoding="async"
                      onError={() => setFailedUrls(prev => ({ ...prev, [game.id]: game.posterImageUrl! }))}
                    />
                  ) : (
                    <ScrapbookCover game={game} />
                  )}
                </span>
                <span className="thumbnail-label">
                  <strong>{game.finalGirl}</strong>
                  <small>{date}</small>
                </span>
              </button>
            );
          })}
        </div>
        {visibleCount < games.length && (
          <button
            onClick={() => setVisibleCount(count => Math.min(count + 12, games.length))}
            className="mx-auto mb-4 block type-caption text-amber-900/80 hover:text-amber-950 underline underline-offset-4"
          >
            Load more recovered photos
          </button>
        )}
      </div>
    </div>
  );
};
