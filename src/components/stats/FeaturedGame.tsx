import { ArrowUpRight } from 'lucide-react';
import type { usePlayStyle } from '@/hooks/usePlayStyle';
import { selectFeaturedGame, type StyleFinding } from '@/lib/playStyle';
import { useActiveImages } from '@/hooks/useActiveImages';
import forestPhoto from '@/assets/stats/recovered-forest.webp';

interface FeaturedGameProps {
  play: ReturnType<typeof usePlayStyle>;
  onOpenSession?: (gameId: string) => void;
}

const caseDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

function FindingCases({ finding, onOpenSession }: { finding: StyleFinding; onOpenSession?: FeaturedGameProps['onOpenSession'] }) {
  return (
    <details className="style-cases">
      <summary>See {finding.cases.length} {finding.cases.length === 1 ? 'game' : 'games'}</summary>
      <ul aria-label={`Games for ${finding.title}`} tabIndex={finding.cases.length > 3 ? 0 : undefined}>
        {finding.cases.map(item => (
          <li key={item.id}>
            <p className="style-case-cast">{item.finalGirl} vs. {item.killer}</p>
            <p>{item.location} · {item.outcome === 'won' ? 'Won' : 'Lost'} · {caseDate.format(item.timestamp)}</p>
            <p className="style-case-note">{item.note}</p>
            {item.beats.length > 0 && (
              <ol>{item.beats.map(beat => <li key={beat}>{beat}</li>)}</ol>
            )}
            {onOpenSession && (
              <button type="button" onClick={() => onOpenSession(item.id)} aria-label={`Open case for ${item.finalGirl} vs. ${item.killer} at ${item.location}, ${caseDate.format(item.timestamp)}`}>
                Open case <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>
    </details>
  );
}

export function FeaturedGame({ play, onOpenSession }: FeaturedGameProps) {
  const { getImageForValue } = useActiveImages();
  const featured = selectFeaturedGame(play.report?.findings ?? []);
  const otherFindings = play.report?.findings.filter(finding => finding !== featured?.finding) ?? [];
  const game = featured?.game;
  const portrait = game && getImageForValue('finalGirl', game.finalGirl);
  const place = game && getImageForValue('location', game.location);
  return (
    <section className="stats-featured" aria-labelledby="featured-game-title">
      <div className="stats-featured-frame">
        {game && (
          <div className="stats-featured-art" aria-hidden="true">
            <img key={place || forestPhoto} className="stats-featured-scene" src={place || forestPhoto} alt="" loading="lazy"
              onError={event => { event.currentTarget.hidden = true; }} />
            {portrait && <img key={portrait} className="stats-featured-portrait" src={portrait} alt="" loading="lazy"
              onError={event => { event.currentTarget.hidden = true; }} />}
          </div>
        )}
        <div className="stats-featured-copy">
          <h2 id="featured-game-title" className="style-kicker">Featured game</h2>
          {featured ? (
            <>
              <h3>{featured.title}</h3>
              <p className="stats-featured-cast">{featured.game.finalGirl} vs. {featured.game.killer}</p>
              <p>{featured.game.location} · {caseDate.format(featured.game.timestamp)}</p>
              <p>{featured.finding.id === 'health' ? featured.finding.title : featured.finding.detail}</p>
              {onOpenSession && (
                <button className="stats-featured-action" type="button" onClick={() => onOpenSession(featured.game.id)}>
                  {featured.action} <ArrowUpRight aria-hidden="true" />
                </button>
              )}
            </>
          ) : play.status === 'loading' ? (
            <p role="status">Looking through recent Play logs…</p>
          ) : play.status === 'error' ? (
            <p role="status">Recent Play logs are temporarily unavailable. <button className="style-retry" type="button" onClick={play.retry}>Retry</button></p>
          ) : (
            <p>{play.report?.recorded
              ? 'A standout game will appear as more moments are recorded in Play.'
              : 'Track rounds, rescues or health in Play to build your highlights.'}</p>
          )}
        </div>
      </div>
      {featured && <FindingCases finding={featured.finding} onOpenSession={onOpenSession} />}
      {play.report && <p className="stats-log-coverage">{play.report.recorded} of {play.report.total} recent games with usable logs</p>}
      {otherFindings.length > 0 && (
        <details className="stats-more-findings">
          <summary>More from recent Play logs</summary>
          {otherFindings.map(finding => (
            <article className="style-finding" key={finding.id}>
              <h3>{finding.title}</h3>
              <p className="archetype-reason">{finding.detail}</p>
              <FindingCases finding={finding} onOpenSession={onOpenSession} />
            </article>
          ))}
        </details>
      )}
    </section>
  );
}
