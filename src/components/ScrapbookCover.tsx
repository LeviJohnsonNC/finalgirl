import { useState, type SyntheticEvent } from 'react';
import { useActiveImages } from '@/hooks/useActiveImages';
import type { GameResult } from '@/hooks/useGameHistory';
import { castingKillerArt } from '@/lib/castingKillerArt';
import { castingThumbnail } from '@/lib/castingThumbnail';
import '@/styles/scrapbook-cover.css';

function hideUnavailable(event: SyntheticEvent<HTMLImageElement>) {
  event.currentTarget.hidden = true;
}

/** A sleeve assembled only from the summary. It never becomes a saved poster. */
export function ScrapbookCover({ game }: { game: GameResult }) {
  const { characterImages, locationImages } = useActiveImages();
  const [failedScene, setFailedScene] = useState<string>();
  const scene = game.sceneImageUrl !== failedScene && game.sceneImageUrl;
  const portrait = characterImages[game.finalGirl];
  const source = characterImages[game.killer];
  const killer = source && castingKillerArt(game.killer, source, 'picker');
  const location = locationImages[game.location];
  const result = game.outcome === 'won' ? 'Won' : game.outcome === 'lost' ? 'Lost' : null;
  return (
    <span className="case-cover" data-outcome={game.outcome}>
      {scene ? (
        <img key={scene} className="case-still" src={scene} loading="lazy" decoding="async" alt=""
          onError={() => setFailedScene(scene)} />
      ) : (
        <>
          {location && <img className="case-place" onError={hideUnavailable} src={castingThumbnail(location)} loading="lazy" alt="" />}
          {killer && <img className="case-killer" onError={hideUnavailable} src={castingThumbnail(killer.src)} style={killer.style} loading="lazy" alt="" />}
          {portrait && <img className="case-lead" onError={hideUnavailable} src={castingThumbnail(portrait)} loading="lazy" alt="" />}
        </>
      )}
      <span className="case-cover-band"><b>VHS</b>{result && <strong>{result}</strong>}</span>
      <span className="case-cover-title">
        <strong data-long={game.finalGirl?.length > 7 || undefined}>{game.finalGirl || 'Unknown'}</strong>
        <span>vs. {game.killer || 'Unknown'}</span>
      </span>
      <span className="case-cover-location">{game.location || 'Unknown location'}</span>
    </span>
  );
}
