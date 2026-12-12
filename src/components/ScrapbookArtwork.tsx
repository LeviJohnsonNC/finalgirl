import { useRef, useState } from 'react';
import { ScrapbookCover } from './ScrapbookCover';
import { Camera, Loader2 } from 'lucide-react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { useImageGeneration } from '@/hooks/useImageGeneration';
import type { GameResult } from '@/hooks/useGameHistory';
import { getKillerDescription } from '@/data/killerDescriptions';
import { getFinalGirlDescription } from '@/data/finalGirlDescriptions';
import { getLocationDescription } from '@/data/locationDescriptions';
import { getModulePromptContext } from '@/data/rules/moduleRules';
import { isKillerUnkillable } from '@/data/killerHealth';
import { getMissionByName } from '@/data/falconwoodMissions';
import { getKillerNarrativeRules } from '@/data/killerSpecialRules';

interface Props {
  game: GameResult;
  kind: 'scene' | 'poster';
  className?: string;
  loading?: boolean;
  onGenerated: (id: string, updates: Partial<GameResult>) => void;
}

/** Recover only missing artwork. Failed URLs are recoverable too. */
export function ScrapbookArtwork({ game, kind, className, loading, onGenerated }: Props) {
  const { generateImage, isGeneratingImage, imageError, isAuthenticated } = useImageGeneration();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const busy = useRef(false);
  const [recovering, setRecovering] = useState(false);
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const url = kind === 'poster' ? game.posterImageUrl : game.sceneImageUrl;
  const label = kind === 'poster' ? 'Game Poster' : 'Scene evidence';
  const hasImage = Boolean(url) && url !== failedUrl;

  const recover = async () => {
    if (busy.current || loading) return;
    busy.current = true;
    setRecovering(true);
    setRecoveryError(null);
    try {
      const module = getModulePromptContext(game.killer, game.location);
      const image = await generateImage({
        gameId: game.id,
        story: (kind === 'poster' ? game.endingNarration : game.introStory)
          || game.gameHighlights || `An archived game with ${game.finalGirl} facing ${game.killer} at ${game.location}.`,
        killer: game.killer, killerDescription: getKillerDescription(game.killer),
        finalGirl: game.finalGirl, finalGirlDescription: getFinalGirlDescription(game.finalGirl),
        location: game.location, locationDescription: getLocationDescription(game.location),
        moduleVisualGuidance: module?.visualGuidance,
        scenarioRules: [getKillerNarrativeRules(game.killer), module?.rulesSummary, module?.narrativeGuidance].filter(Boolean).join('\n'),
        visualBible: game.visualBible,
        sceneType: kind === 'poster' ? 'ending' : 'beginning',
        ...(kind === 'poster' ? { outcome: game.outcome, introStory: game.introStory,
          finalGirlHealth: game.finalGirlHealth, killerHealth: isKillerUnkillable(game.killer) ? undefined : game.killerHealth,
          mission: getMissionByName(game.mission),
          referenceImageUrl: game.sceneImageUrl } : {}),
        previousImageUrl: url,
      });
      if (image) {
        onGenerated(game.id, kind === 'poster' ? { posterImageUrl: image } : { sceneImageUrl: image });
      }
    } catch (error) {
      setRecoveryError(error instanceof Error ? error.message : 'Could not recover the picture. Try again.');
    } finally { busy.current = false; setRecovering(false); }
  };

  if (hasImage) return <ImageLightbox imageUrl={url!} caption={label}>
    <button type="button" className="scrapbook-artwork-open" aria-label={`View ${label.toLowerCase()} full size`}>
      <img src={url} alt={label} className={className} loading="lazy" decoding="async" onError={() => setFailedUrl(url!)} />
    </button>
  </ImageLightbox>;

  return <div className={`scrapbook-missing-art scrapbook-missing-art--${kind}`}>
    {kind === 'poster' && <ScrapbookCover game={game} />}
    <button type="button" onClick={() => void recover()} disabled={!isAuthenticated || isGeneratingImage || recovering || loading}
      aria-label={`Generate ${kind} picture`} title={!isAuthenticated ? 'Sign in to generate a picture' : undefined}>
      {isGeneratingImage || recovering ? <Loader2 size={15} className="animate-spin" /> : <Camera size={15} />}
      {isGeneratingImage || recovering ? 'Developing...' : loading ? 'Loading...' : kind === 'poster' ? 'Generate poster' : 'Generate scene'}
    </button>
    {(imageError || recoveryError) && <p role="status">{imageError || recoveryError}</p>}
    {!isAuthenticated && <span>Sign in to develop</span>}
  </div>;
}
