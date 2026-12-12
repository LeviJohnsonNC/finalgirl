import { BIRDS, birdsReview, birdsReviewText, birdsState } from '../../supabase/functions/_shared/play/birds';
import { summarizePlay } from '@/lib/play/events';
import {RecordedDeathScenes} from '@/components/play/RecordedDeathScenes';
import { PlayTimeline } from '@/components/play/PlayTimeline';
import { GameResult } from '@/hooks/useGameHistory';
import { format, isValid } from 'date-fns';
import { getLegacyFinalGirlHealth } from '@/data/finalGirlHealth';
import { renderStoryText } from '@/lib/textFormatting';

interface ScrapbookStoryPageProps {
  game: GameResult;
  type: 'finalGirl' | 'killer';
  onDelete?: () => void;
}

export const ScrapbookStoryPage = ({
  game,
  type,
  onDelete,
}: ScrapbookStoryPageProps) => {
  const maxFinalGirlHealth = game.finalGirlMaxHealth ?? getLegacyFinalGirlHealth(game.finalGirl);
  const isWin = game.outcome === 'won';

  const reviewedBirds = game.killer === BIRDS && game.playEvents
    ? birdsReview(birdsState(summarizePlay(game.playEvents).entries)) : undefined;
  return (
    <div className="story-page-content">
      {/* Date Header */}
      <div className="mb-1">
        <div className="story-date">
          {isValid(game.timestamp) ? format(game.timestamp, 'MMMM d, yyyy') : 'Undated'}
        </div>
      </div>

      {/* Intro Story Section */}
      <div className="story-section">
        <h4 className="story-heading">
          <span className="heading-line" />
          THE BEGINNING
          <span className="heading-line" />
        </h4>
        {game.introStory ? (
          <div className="story-text story-intro">
            {renderStoryText(game.introStory)}
          </div>
        ) : (
          <p className="story-text story-missing">
            This chapter's beginning was lost to time...
          </p>
        )}
      </div>

      {/* Ending Narration Section */}
      <div className="story-section">
        <h4 className="story-heading">
          <span className="heading-line" />
          {type === 'finalGirl' ? 'THE ESCAPE' : 'THE END'}
          <span className="heading-line" />
        </h4>
        {game.endingNarration ? (
          <div className="story-text story-ending">
            {renderStoryText(game.endingNarration)}
          </div>
        ) : (
          <p className="story-text story-missing">
            {type === 'finalGirl'
              ? 'How she survived remains unwritten...'
              : 'The final moments fade to black...'}
          </p>
        )}
      </div>

      {/* Game Details Footer */}
      <div className="story-footer">
        <div className="footer-detail">
          <span className="detail-label">Final Girl:</span>
          <span className="detail-value">{game.finalGirl}</span>
        </div>
        <div className="footer-detail">
          <span className="detail-label">Killer:</span>
          <span className="detail-value">{game.killer}</span>
        </div>
        {game.location && (
          <div className="footer-detail">
            <span className="detail-label">Location:</span>
            <span className="detail-value">{game.location}</span>
          </div>
        )}
        {game.setupScenario && (
          <div className="footer-detail">
            <span className="detail-label">Setup:</span>
            <span className="detail-value">{game.setupScenario}</span>
          </div>
        )}
        {game.startingEvent && (
          <div className="footer-detail">
            <span className="detail-label">Event:</span>
            <span className="detail-value">{game.startingEvent}</span>
          </div>
        )}
      </div>

      {/* Game Stats — shown when any stat was recorded */}
      {(game.finalHorrorLevel !== undefined ||
        game.finalGirlHealth !== undefined ||
        game.killerHealth !== undefined ||
        game.weaponUsed ||
        game.victimsSaved != null ||
        game.victimsKilled != null ||
        game.endingSubLocation) && (
        <div
          className="story-footer"
          style={{
            marginTop: '0.5rem',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '0.5rem',
          }}
        >
          {game.finalHorrorLevel !== undefined && (
            <div className="footer-detail">
              <span className="detail-label">Horror:</span>
              <span className="detail-value">{game.finalHorrorLevel}/7</span>
            </div>
          )}
          {game.finalGirlHealth !== undefined && (
            <div className="footer-detail">
              <span className="detail-label">HP:</span>
              <span className="detail-value">
                {game.finalGirlHealth}/{maxFinalGirlHealth}
              </span>
            </div>
          )}
          {game.killer !== 'Destiny' && game.killer !== BIRDS && game.killerHealth !== undefined && game.killerHealth > 0 && (
            <div className="footer-detail">
              <span className="detail-label">Killer HP:</span>
              <span className="detail-value">{game.killerHealth}</span>
            </div>
          )}
          {game.weaponUsed && (
            <div className="footer-detail">
              <span className="detail-label">Weapon:</span>
              <span className="detail-value">{game.weaponUsed}</span>
            </div>
          )}
          {(game.victimsSaved != null || game.victimsKilled != null) && (
            <div className="footer-detail">
              <span className="detail-label">Victims:</span>
              <span className="detail-value">
                {game.victimsSaved ?? '—'} saved / {game.victimsKilled ?? '—'}{' '}
                lost
              </span>
            </div>
          )}
          {game.endingSubLocation && (
            <div className="footer-detail">
              <span className="detail-label">Final scene:</span>
              <span className="detail-value">{game.endingSubLocation}</span>
            </div>
          )}
        </div>
      )}

      {game.roundsPlayed != null && (
        <p className="type-caption text-muted-foreground mt-3">
          FINAL ROUND // {game.roundsPlayed}
        </p>
      )}
      {reviewedBirds && <p className="type-caption text-muted-foreground mt-3">{birdsReviewText(reviewedBirds)}</p>}
      {game.playEvents?.length ? (
        <details className="mt-4 border-t border-border pt-3">
          <summary className="font-vhs text-secondary cursor-pointer min-h-[44px]">
            OPEN THE CASE NOTES
          </summary>
          <div className="bg-background p-4">
            <PlayTimeline events={game.playEvents} />
          </div>
        </details>
      ) : null}
      {game.playEvents?.length ? <RecordedDeathScenes game={game}/> : null}
      {/* Delete button — tucked at the very bottom */}
      {onDelete && (
        <div className="mt-4 flex justify-start">
          <button onClick={onDelete} className="delete-entry-btn">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};
