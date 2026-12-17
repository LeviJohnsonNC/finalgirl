import { useState } from 'react';
import { newPlayEvent, summarizePlay } from '@/lib/play/events';
import { moduleState } from '@/lib/play/modules';
import { ABBEY_MODULE, ABBEY_PEOPLE } from '../../../supabase/functions/_shared/play/abbeyCatalog';
import {
  abbeyLoss,
  abbeyLossNames,
  abbeyParent,
  allowsAbbeyPeople,
  effects,
  resolveAbbey,
  statuses,
  type AbbeyCommand,
  type AbbeyPerson,
} from '../../../supabase/functions/_shared/play/abbey';
import type { ControlsProps } from './moduleDefinitions';
import { useModuleRecord } from './useModuleRecord';
import { IllustratedTile } from './IllustratedTile';
import { CharacterControl } from './CharacterControl';
import { abbeyArt } from './abbeyArt';
import '@/styles/play-abbey.css';
import { current } from './abbeySummary';
const activeText = {
  mass: 'Upkeep · +1 if none added this turn',
  crocodile: 'Active · Tap when killed',
  chain: 'Ignore next attack · Tap when spent',
  greed: 'Item Actions · Until next Killer phase',
  sloth: 'Movement · Until next Killer phase',
  envy: 'Attacks · Until next Killer phase',
  wrath: 'Reactions · Until next Terror draw',
};
const outcomes = ['saved', 'killed', 'left'] as const;
const peopleStates = statuses.map((value, i) => ({
  value,
  label: ['In play', 'Saved', 'Killed', 'Left play'][i],
}));
type Prompt = 'count' | 'remove' | 'overflow' | 'sins' | 'damian';
export function AbbeyControls(p: ControlsProps) {
  const { events, onEvent, killer, blocked } = p;
  const summary = summarizePlay(events);
  const s = current(moduleState(summary.entries, ABBEY_MODULE), p);
  const n = typeof s.malice === 'number' ? s.malice : undefined;
  const loss = abbeyLoss(s),
    horror = summary.finalHorrorLevel;
  const { record, message } = useModuleRecord(events, onEvent);
  const [editor, setEditor] = useState<{ kind: Prompt; revision: string }>();
  const [input, setInput] = useState('');
  const revision = events[events.length - 1]?.id ?? 'root';
  const prompt = editor?.revision === revision ? editor.kind : undefined;
  function edit(kind: Prompt) {
    setInput('');
    setEditor({ kind, revision });
  }
  const cancel = (
    <button type="button" onClick={() => setEditor(undefined)}>
      Cancel
    </button>
  );
  function write(command: AbbeyCommand) {
    if (blocked) return;
    const changes = resolveAbbey(command, s, horror);
    if (!changes) return;
    if (
      record(
        newPlayEvent({
          kind: 'module',
          moduleData: { module: ABBEY_MODULE, changes },
          abbeyAction: { ...command, parent: abbeyParent(summary.entries) },
        }),
      )
    )
      setEditor(undefined);
  }
  function place(count: number) {
    if (n === undefined) return;
    if (n + count > 14) edit('overflow');
    else write({ command: 'place', count });
  }
  const stage =
    n === undefined ? 'header' : 'malice-' + (n === 0 ? 0 : n < 5 ? 1 : n < 10 ? 2 : n < 14 ? 3 : 4);
  const person = (id: AbbeyPerson) => {
    const value = statuses.find((v) => s[id] === v);
    const art = abbeyArt(id + (value === 'saved' || value === 'killed' ? '-' + value : ''));
    return (
      <div key={id}>
        <CharacterControl
          name={ABBEY_PEOPLE[id]}
          art={art}
          present="present"
          states={peopleStates}
          value={value}
          outcomes={outcomes}
          showRules={false}
          showStatusEditor={false}
          allowOutcomeCorrections
          onChange={() => write({ command: 'person', id, status: 'present' })}
          onOutcome={(v) => {
            const status = outcomes.find((o) => o === v);
            if (!status || status === value) return;
            if (id === 'damian' && value === 'present' && status === 'killed') edit('damian');
            else write({ command: 'person', id, status });
          }}
        />
        {id === 'damian' && prompt === 'damian' && (
          <div className="abbey-actions">
            <p>In your space? Raise Horror three times.</p>
            {horror !== undefined && horror <= 4 ? (
              <button
                onClick={() => write({ command: 'person', id, status: 'killed', fromHorror: horror })}
              >
                Killed · Horror {horror} → {horror + 3}
              </button>
            ) : (
              <p>Resolve Horror and any overflow at the table. Record resulting trackers separately.</p>
            )}
            <button onClick={() => write({ command: 'person', id, status: 'killed' })}>
              Killed · Record only
            </button>
            {cancel}
          </div>
        )}
      </div>
    );
  };
  const effectIds = Object.keys(effects) as (keyof typeof effects)[];
  const tile = (id: keyof typeof effects) => {
    const active = s[id] === true;
    return (
      <article key={id} data-module-control="event" data-state={active ? 'active' : 'inactive'}>
        <IllustratedTile
          className="module-control-tile"
          title={id === 'chain' ? 'St. Paul’s Chains' : effects[id]}
          status={
            active
              ? activeText[id]
              : s[id] === false
                ? 'Inactive · Tap to add'
                : 'Unrecorded · Tap to add'
          }
          aria-pressed={active}
          disabled={blocked}
          art={abbeyArt(id)}
          onClick={() => write({ command: 'effect', id, active: !active })}
        />
      </article>
    );
  };
  const repentance = s.repentance === 'active';
  const sinsVisible = repentance || s.repentance === 'pending';
  const sins = (
    <article key="sins" data-module-control="event" data-state={sinsVisible ? 'active' : 'inactive'}>
      <IllustratedTile
        className="module-control-tile"
        art={abbeyArt('sins')}
        title={repentance ? 'Repentance' : 'Sins of the Past'}
        status={
          repentance
            ? 'Ignore Blessed dice · Clear for 3 Time at Sanctuary'
            : s.repentance === 'pending'
              ? 'Record the roll'
              : 'Record result'
        }
        onClick={() => (repentance ? write({ command: 'repentance', active: false }) : edit('sins'))}
        disabled={blocked}
      />
      {prompt === 'sins' && (
        <div className="abbey-actions">
          <button onClick={() => write({ command: 'repentance', active: true })}>
            Place Repentance
          </button>
          <button onClick={() => write({ command: 'review', loss: 'sins' })}>Three stars · Lost</button>
          {cancel}
        </div>
      )}
    </article>
  );
  const people = allowsAbbeyPeople(killer) ? (Object.keys(ABBEY_PEOPLE) as AbbeyPerson[]) : [];
  const visible = (id: string) => s[id] && s[id] !== 'left';
  const grid = (active: boolean) => (
    <div className="abbey-grid">
      {people.filter((id) => !!visible(id) === active).map(person)}
      {effectIds.filter((id) => (s[id] === true) === active).map(tile)}
      {sinsVisible === active && sins}
    </div>
  );
  return (
    <div className="abbey-play">
      <section className="abbey-track" aria-label="Malice">
        <img alt="" src={abbeyArt(stage).src} />
        <div className="abbey-actions">
          <div className="abbey-total" aria-live="polite">
            <strong>Malice {n === undefined ? '—' : n} / 14</strong>
            <small>{n === undefined ? 'Unrecorded' : 14 - n + ' remaining'}</small>
          </div>
          {!loss && n !== undefined && (
            <>
              <button
                disabled={blocked || !n}
                aria-label="Remove one Malice"
                onClick={() => write({ command: 'remove', count: 1 })}
              >
                −
              </button>
              {n < 14 ? (
                <>
                  <button disabled={blocked} onClick={() => place(1)}>
                    +1
                  </button>
                  <button disabled={blocked} onClick={() => place(2)}>
                    +2
                  </button>
                </>
              ) : (
                <button disabled={blocked} onClick={() => place(1)}>
                  Another token required
                </button>
              )}
            </>
          )}
        </div>
        {loss ? (
          <div className="abbey-actions" role="status">
            <strong>{abbeyLossNames[loss]} · Lost</strong>
            {p.onAbbeyFinish && (
              <button disabled={blocked} onClick={p.onAbbeyFinish}>
                Review loss
              </button>
            )}
            <button disabled={blocked} onClick={() => write({ command: 'review', loss: null })}>
              Clear loss
            </button>
          </div>
        ) : (
          <div className="abbey-actions">
            {prompt === 'overflow' && n !== undefined ? (
              <>
                <p>
                  {n === 13 ? 'Place the last token. The second placement' : 'The next placement'}{' '}
                  exceeds the supply. This ends the game.
                </p>
                <button onClick={() => write({ command: 'place', count: 15 - n })}>
                  Confirm Malice loss
                </button>
                {cancel}
              </>
            ) : prompt === 'count' || prompt === 'remove' ? (
              <>
                <input
                  type="number"
                  inputMode="numeric"
                  aria-label="Malice tokens"
                  min={prompt === 'count' ? 0 : 1}
                  max={prompt === 'count' ? 14 : n}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button
                  disabled={
                    blocked || !input || !resolveAbbey({ command: prompt, count: Number(input) }, s)
                  }
                  onClick={() => write({ command: prompt, count: Number(input) })}
                >
                  {prompt === 'count' ? 'Apply count' : 'Remove tokens'}
                </button>
                {cancel}
              </>
            ) : (
              <>
                <button disabled={blocked} className="abbey-quiet" onClick={() => edit('count')}>
                  Set count
                </button>
                {n !== undefined && n > 1 && (
                  <button disabled={blocked} className="abbey-quiet" onClick={() => edit('remove')}>
                    Remove several
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </section>
      {message && <p role="alert">{message}</p>}
      <fieldset disabled={blocked || !!loss}>
        {grid(true)}
        <details>
          <summary>People &amp; effects</summary>
          {grid(false)}
        </details>
      </fieldset>
    </div>
  );
}
