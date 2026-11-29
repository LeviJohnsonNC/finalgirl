import { useMemo } from 'react';
import { buildPerformanceTrend, MIN_MATCHED_PAIRS, type PerformanceGame } from '@/lib/performanceTrend';

const date = (timestamp: number) => new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(timestamp);
const range = (games: PerformanceGame[]) => games.length ? `${date(games[games.length - 1].timestamp)} – ${date(games[0].timestamp)}` : 'No earlier games yet';
const rate = (wins: number, total: number) => total ? `${Math.round(100 * wins / total)}%` : '—';

export function PerformanceTrend({ games, onOpenSession }: { games: PerformanceGame[]; onOpenSession?: (id: string) => void }) {
  const report = useMemo(() => buildPerformanceTrend(games), [games]);
  const { matched, pairs } = report;
  const direction = matched.difference === 0 ? 'The same win rate in repeated casts' : matched.difference! > 0 ? 'A higher win rate in repeated casts' : 'A lower win rate in repeated casts';
  return <section className="performance-trend" aria-label="Recent versus earlier results">
    <h2>{report.comparable ? direction : 'Recent vs. earlier results'}</h2>
    <div className="performance-periods">
      {(['earlier', 'recent'] as const).filter(period => report[period].length > 0).map(period => {
        const count = report[period].length;
        const wins = report[`${period}Wins`];
        return <div key={period}>
          <p className="style-kicker">{period === 'recent' ? 'Latest games' : 'Previous games'}</p>
          <p><strong>{wins} of {count} won</strong> <span className="performance-rate">{rate(wins, count)}</span></p>
          <span className="performance-bar" aria-hidden="true"><span style={{ width: `${100 * wins / count}%` }} /></span>
        </div>;
      })}
    </div>
    {report.comparable ? <>
      <div className="performance-matched">
        <p className="style-kicker">Same Final Girl · Killer · Location</p>
        <p><strong>{rate(matched.earlierWins, pairs.length)} → {rate(matched.recentWins, pairs.length)}</strong>
          {' · '}{matched.difference! > 0 ? '+' : ''}{Number(matched.difference!.toFixed(1))} percentage points</p>
        <p>{matched.earlierWins} → {matched.recentWins} wins across {pairs.length} matched pairs.</p>
      </div>
      <p className="performance-note">{pairs.length < 10 ? 'Small sample. ' : ''}Card draws, setups and difficulty may differ.</p>
    </> : <p className="performance-note">{report.earlier.length === 0
      ? 'Earlier comparisons begin after 20 recorded games.'
      : `${pairs.length === 0 ? 'No games' : `${pairs.length} ${pairs.length === 1 ? 'pair' : 'pairs'} of games`} shared the same Final Girl, killer and location across the two groups.`}</p>}
    <details className="performance-evidence">
      <summary>How this comparison works</summary>
      <p>The latest 20 completed games are compared with up to 20 earlier games. A same-cast comparison needs at least {MIN_MATCHED_PAIRS} pairs with the same Final Girl, killer and location. Wins and losses are both included, and each game is used once.</p>
      {report.earlier.length > 0 && <p>Previous games · {range(report.earlier)}</p>}
      {report.recent.length > 0 && <p>Latest games · {range(report.recent)}</p>}
      {report.comparable && <dl className="performance-metrics">
        {([{ key: 'rescues', title: 'Victims saved per game' }, { key: 'horror', title: 'Horror at the finish' }] as const).map(({ key, title }) => {
          const metric = report[key];
          return <div key={key}><dt>{title}</dt><dd>{metric.pairs >= MIN_MATCHED_PAIRS
            ? `${metric.earlier!.toFixed(1)} → ${metric.recent!.toFixed(1)} · ${metric.pairs} pairs`
            : `${metric.pairs} pairs with both values recorded · more needed`}</dd></div>;
        })}
      </dl>}
      {pairs.length > 0 && <ol tabIndex={0} aria-label="Games included in the matched comparison">{pairs.map(pair => <li key={pair.recent.id}>
        <strong>{pair.recent.finalGirl} vs. {pair.recent.killer}</strong><p>{pair.recent.location}</p>
        {(['earlier', 'recent'] as const).map(period => <div key={period}>
          {onOpenSession ? <button type="button" onClick={() => onOpenSession(pair[period].id)} aria-label={`Open ${period} case for ${pair[period].finalGirl} vs. ${pair[period].killer}, ${date(pair[period].timestamp)}`}>
            {period === 'recent' ? 'Recent' : 'Earlier'} · {date(pair[period].timestamp)} · {pair[period].outcome === 'won' ? 'Won' : 'Lost'}
          </button> : <span>{period} · {date(pair[period].timestamp)} · {pair[period].outcome}</span>}
        </div>)}
      </li>)}</ol>}
    </details>
  </section>;
}
