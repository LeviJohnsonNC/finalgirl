import type { computeArchetype, StyleDimension } from '@/hooks/useArchetypeScoring';

const dimensions: Record<StyleDimension, { title: string; measure: string; color: string; unit: string }> = {
  duelist: { title: 'Duelist', measure: 'Low-Horror finishes', color: 'text-vhs-yellow', unit: 'games' },
  protector: { title: 'Protector', measure: 'Victim rescues', color: 'text-neon-cyan', unit: 'games' },
  survivor: { title: 'Survivor', measure: 'Close finishes', color: 'text-blood-red', unit: 'wins' },
  gambler: { title: 'Gambler', measure: 'Pressure swings', color: 'text-archetype-gambler', unit: 'comparisons' },
};

export function PlayerArchetypeBadge({ profile }: { profile: ReturnType<typeof computeArchetype> }) {
  const { archetype, blend, summary, scores } = profile;
  const lead = archetype === 'newcomer' ? undefined : dimensions[archetype];
  const runnerUp = blend ? dimensions[blend] : undefined;
  return (
    <section className={`archetype-badge archetype-${archetype}`} aria-labelledby="style-title">
      <div className="archetype-content">
        <header>
          <h2 className="style-kicker" id="style-title">Career profile</h2>
          <h3 className="archetype-name">
            {lead ? <span className={lead.color}>{runnerUp ? lead.title : `The ${lead.title}`}</span> : 'Style in the making'}
            {runnerUp && <> <span className="style-title-divider">/</span> <span className={runnerUp.color}>{runnerUp.title}</span></>}
          </h3>
        </header>

        <ul className="style-profile-facts">
          {summary.map((fact, index) => {
            const dimension = index === 0 ? lead : runnerUp;
            return (
              <li key={fact} className="archetype-reason">
                {dimension && <strong className={dimension.color}>{dimension.title}</strong>}
                {fact}
              </li>
            );
          })}
        </ul>
        <details className="archetype-more">
          <summary>How your style is measured</summary>
          <p className="archetype-reason">
            The profile looks across your saved archive, with more weight on recent games. Similar patterns share the title.
          </p>
          <dl className="style-dimensions">
            {scores.map(standing => {
              const cfg = dimensions[standing.archetype];
              return (
                <div className="archetype-score-row" key={standing.archetype}>
                  <dt className={cfg.color}>{cfg.measure}</dt>
                  <dd className="archetype-reason">
                    {standing.support ? standing.evidence : 'No usable observations yet.'}
                    {standing.of > 0 && <small>{standing.support} of {standing.of} {cfg.unit} included</small>}
                  </dd>
                </div>
              );
            })}
          </dl>
        </details>
      </div>
    </section>
  );
}
