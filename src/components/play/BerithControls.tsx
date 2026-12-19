import { PlaySelect } from './PlaySelect';
import { useState } from 'react';
import { Feather } from 'lucide-react';
import { BERITH, BERITH_MINORS, BLESSINGS, berithFinalHealthStatus, berithLabel, sides } from '@/lib/play/berith';
import { newPlayEvent, summarizePlay } from '@/lib/play/events';
import { moduleState, type ModuleObservation } from '@/lib/play/modules';
import { KillerCards } from './KillerCards';
import { MinorPowerControl } from './MinorPowerControl';
import { MinorPowerGroup } from './MinorPowerGroup';
import { useModuleRecord } from './useModuleRecord';
import { berithArt } from './berithArt';
import type { ControlsProps } from './moduleDefinitions';
import '@/styles/play-berith.css';

export function BerithFinalHealthChoices({
  events, onEvent, blocked, onClose, canRevive, canExpel,
}: Pick<ControlsProps, 'events' | 'onEvent' | 'blocked'> & {
  onClose: () => void;
  canRevive: boolean;
  canExpel?: boolean;
}) {
  const { record, message } = useModuleRecord(events, onEvent);
  const recordResult = (changes: ModuleObservation['changes']) => {
    if (record(newPlayEvent({ kind: 'module', moduleData: { module: 'berith', changes } }))) {
      onClose();
    }
  };
  return (
    <fieldset className="berith-final-health" disabled={blocked}>
      <legend className="sr-only">Possessed Ursula’s Final Health</legend>
      <div className="berith-row">
        {canRevive && (
          <>
            <span>If the black token brought Ursula back, record her total Health including the white token.</span>
            {[2, 3, 4].map((n) => (
              <button key={n} type="button" aria-label={'Revived with ' + n + ' Health'}
                onClick={() => recordResult({ revived: n })}>
                {n}
              </button>
            ))}
          </>
        )}
        {canExpel && (
          <button type="button" onClick={() => recordResult({ fate: 'expelled' })}>
            Berith expelled
          </button>
        )}
        <button type="button" className="berith-link" onClick={onClose}>Cancel</button>
      </div>
      {message && <p role="alert">{message}</p>}
    </fieldset>
  );
}

export function BerithControls({ events, onEvent, blocked }: ControlsProps) {
  const { entries, killerHealth } = summarizePlay(events);
  const state = moduleState(entries, 'berith');
  const { record, message } = useModuleRecord(events, onEvent);
  const [panel, setPanel] = useState<'sheet' | 'token' | 'pair'>();
  const [draft, setDraft] = useState(0);
  const count = typeof state.count === 'number' ? state.count : undefined;
  const side = sides.find((s) => s === state.side);
  const next = count === undefined ? undefined : BLESSINGS[count];
  const { fate } = state;
  const pending = fate === 'expelled';
  const done = fate === 'restored' || fate === 'lost';
  const canRevive = berithFinalHealthStatus(
    state, entries.some((entry) => entry.momentType === 'killer-revived'),
  ) === 'available';
  const image = done ? String(fate) : pending ? 'expelled' : side?.toLowerCase();
  const send = (changes: ModuleObservation['changes']) => {
    if (record(newPlayEvent({ kind: 'module', moduleData: { module: 'berith', changes } })))
      setPanel(undefined);
  };
  const cancel = (
    <button type="button" className="berith-link" onClick={() => setPanel(undefined)}>
      Cancel
    </button>
  );
  const chooseSide = (
    <div className="berith-sides">
      {sides.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => send({ side: s, count: panel === 'sheet' ? draft : 0 })}
        >
          <img src={berithArt(s.toLowerCase()).src} alt="" />
          <strong>{s}</strong>
          <small>{s === 'Heavenly' ? 'Normal' : 'Hard'}</small>
        </button>
      ))}
    </div>
  );
  const rowEffect = (row: string[]) => row[side === 'Hellish' ? 2 : 1];
  return (
    <div className="berith-controls">
      <fieldset className="berith-objective" data-module-control="objective" disabled={blocked}>
        <legend className="sr-only">Divine Blessings</legend>
        {image && (
          <div className={'berith-scene berith-' + image}>
            <img
              src={berithArt(image).src}
              style={{ objectPosition: berithArt(image).position }}
              alt=""
            />
            <div>
              <small>{fate ? 'Ursula' : 'Divine Blessings'}</small>
              <h3 aria-live="polite">{berithLabel(state)}</h3>
              {count !== undefined && (
                <div className="berith-track" role="img" aria-label={count + ' of 7 blessings'}>
                  {BLESSINGS.map(([name], i) => (
                    <span key={name} data-filled={i < count}>
                      {i < count && <Feather size={16} />}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
        {!image && <h3>Divine Blessings</h3>}
        {panel === 'sheet' ? (
          <>
            <label>
              Tokens already on the sheet{' '}
              <PlaySelect
                aria-label="Tokens already on the sheet"
                value={String(draft)}
                onChange={(e) => setDraft(Number(e.target.value))}
              >
                {Array.from({ length: 8 }, (_, n) => (
                  <option value={String(n)} key={n}>
                    {n}
                  </option>
                ))}
              </PlaySelect>
            </label>
            {chooseSide}
            {cancel}
          </>
        ) : panel === 'token' && !fate ? (
          <BerithFinalHealthChoices events={events} onEvent={onEvent} blocked={blocked}
            onClose={() => setPanel(undefined)} canRevive={canRevive} canExpel />
        ) : pending ? (
          <div className="berith-row">
            <span>
              {count === 0
                ? 'The sheet is empty. Undo expulsion to correct it.'
                : 'Reveal the sheet tokens. Did any show Health?'}
            </span>
            {count !== 0 && (
              <button type="button" onClick={() => send({ fate: 'restored' })}>
                Ursula restored
              </button>
            )}
            <button type="button" onClick={() => send({ fate: 'lost' })}>
              Ursula lost
            </button>
          </div>
        ) : (
          !done && (
            <>
              {!side && chooseSide}
              {next &&
                count !== undefined &&
                (panel === 'pair' && count < 6 ? (
                  <div className="berith-row">
                    <span>
                      {next[0]} · {rowEffect(next)}
                      <br />
                      {BLESSINGS[count + 1][0]} · {rowEffect(BLESSINGS[count + 1])}
                    </span>
                    <button type="button" onClick={() => send({ from: count, count: count + 2 })}>
                      Record both
                    </button>
                    {cancel}
                  </div>
                ) : (
                  <div className="berith-row">
                    <button
                      className="berith-add"
                      type="button"
                      onClick={() => send({ from: count, count: count + 1 })}
                    >
                      Add {next[0]}
                    </button>
                    <span>{rowEffect(next)}</span>
                    {count < 6 && (
                      <button className="berith-link" type="button" onClick={() => setPanel('pair')}>
                        Add two
                      </button>
                    )}
                  </div>
                ))}
              <div className="berith-row">
                <button
                  type="button"
                  className="berith-link"
                  onClick={() => {
                    setDraft(count ?? 0);
                    setPanel('sheet');
                  }}
                >
                  {side ? 'Correct sheet' : 'Resume from board'}
                </button>
                {(killerHealth === undefined || killerHealth <= 1) && (
                  <button type="button" onClick={() => setPanel('token')}>
                    {canRevive ? 'Record Final Health' : 'Record defeat'}
                  </button>
                )}
              </div>
            </>
          )
        )}
      </fieldset>
      {message && <p role="alert">{message}</p>}
      <MinorPowerGroup>
        {BERITH_MINORS.map(({ id, name, health, effect }) => (
          <MinorPowerControl
            observation={typeof state[id] === 'number' && Number(state[id]) > 0 ? effect : undefined}
            key={id}
            name={name}
            maxHealth={health}
            disabled={blocked}
            health={typeof state[id] === 'number' ? Number(state[id]) : undefined}
            previouslyRevealed={entries.some(
              (e) => e.moduleData?.module === 'berith' && typeof e.moduleData.changes[id] === 'number',
            )}
            art={() => berithArt(id)}
            heroArt={berithArt(id)}
            choiceArt={berithArt(id, true)}
            onChange={(value) => send({ [id]: value })}
          />
        ))}
      </MinorPowerGroup>
      <KillerCards killer={BERITH} events={events} onEvent={onEvent} disabled={blocked} />
    </div>
  );
}
