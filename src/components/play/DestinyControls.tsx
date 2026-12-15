import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { newPlayEvent, summarizePlay } from '@/lib/play/events';
import { moduleState } from '@/lib/play/modules';
import {
  DESTINY,
  DESTINY_MINORS,
  DESTINY_MODULE,
  FRIENDS,
  destinyObservation,
  destinyParent,
  destinyOrder,
  friendLabel,
  fateLabels,
  type DestinyChoice,
} from '@/lib/play/destiny';
import { destinyArt } from './destinyArt';
import { HealthlessMinorControl } from './HealthlessMinorControl';
import { IllustratedTile } from './IllustratedTile';
import { KillerCards } from './KillerCards';
import { MinorPowerSection } from './MinorPowerSection';
import { ModuleArtwork } from './ModuleArtwork';
import { useModuleRecord } from './useModuleRecord';
import type { ControlsProps } from './moduleDefinitions';
import '@/styles/destiny.css';

type Fate = keyof typeof fateLabels;
type Friend = (typeof FRIENDS)[number];
const photo = (id: string, fate?: Fate, small = false) => destinyArt(id + '-' + (fate ?? 'base'), small);

function Portrait({
  person,
  entries,
  fields,
  events,
  onEvent,
  onDeath,
  blocked,
}: ControlsProps & {
  person: Friend;
  entries: ReturnType<typeof summarizePlay>['entries'];
  fields: ReturnType<typeof moduleState>;
}) {
  const { id: subject, firstName } = person;
  const name = friendLabel(person);
  const { record, message } = useModuleRecord(events, onEvent);
  const [pairing, setPairing] = useState(false);
  const [open, setOpen] = useState(false);
  const fate = fields[subject] as Fate | undefined;
  const status = fate ? fateLabels[fate] : 'Unrecorded';
  const unresolved = !fate || fate === 'limbo';
  const partners = FRIENDS.filter((p) => p.id !== subject && !fields[p.id]);
  const latest = [...entries]
    .reverse()
    .find((e) => e.destinyAction?.subject === subject && e.kind === 'killed');
  const other = latest?.destinyAction?.op === 'wrong' ? latest.destinyAction.other : undefined;
  const paired = other && fields[other] === 'limbo' && FRIENDS.find((p) => p.id === other);
  const save = (choice: DestinyChoice) => {
    const data = destinyObservation({ ...choice, parent: destinyParent(entries, choice) });
    if (!blocked && data && record(newPlayEvent(data))) setPairing(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        setPairing(false);
      }}
    >
      <DialogTrigger asChild>
        <IllustratedTile
          className="destiny-face"
          art={photo(subject, fate, true)}
          title={firstName}
          data-fate={fate}
          status={person.name + '\n' + status}
          aria-label={name + ' · ' + status}
        />
      </DialogTrigger>
      <DialogContent className="destiny-profile" aria-describedby={undefined}>
        <DialogTitle>{name}</DialogTitle>
        <ModuleArtwork art={photo(subject, fate)} />
        <p role="status" data-fate={fate}>
          {status}
        </p>
        {fate === 'killed' && paired && (
          <div className="destiny-linked">
            <ModuleArtwork art={photo(paired.id, 'limbo', true)} />
            <span>Wrong order · {friendLabel(paired)} in Limbo</span>
          </div>
        )}
        {message && <p role="alert">{message}</p>}
        {pairing && unresolved ? (
          <>
            <p>Record {firstName} killed (+1). Who goes to Limbo?</p>
            <div className="destiny-pairs">
              {partners.map((p) => (
                <button
                  key={p.id}
                  disabled={blocked}
                  onClick={() => save({ op: 'wrong', subject, other: p.id })}
                >
                  <ModuleArtwork art={photo(p.id, undefined, true)} />
                  {friendLabel(p)}
                </button>
              ))}
            </div>
            <button className="destiny-back" onClick={() => setPairing(false)}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <div className="destiny-actions">
              {!fate && (
                <button disabled={blocked} onClick={() => save({ op: 'saved', subject })}>
                  +1 Saved
                </button>
              )}
              {unresolved && (
                <button disabled={blocked} onClick={() => save({ op: 'killed', subject })}>
                  +1 Killed
                </button>
              )}
              {!fate && (
                <button disabled={blocked} onClick={() => save({ op: 'limbo', subject })}>
                  Limbo
                </button>
              )}
              {unresolved && partners.length > 0 && (
                <button disabled={blocked} onClick={() => setPairing(true)}>
                  Wrong order
                </button>
              )}
              {fate === 'killed' && latest && onDeath && (
                <button
                  disabled={blocked}
                  onClick={() => {
                    setOpen(false);
                    onDeath(latest);
                  }}
                >
                  Gruesome Death
                </button>
              )}
            </div>
            {fate === 'saved' && (
              <details>
                <summary>Challenge Fate</summary>
                <p>An ordinary Victim takes this rescue. The saved total stays the same.</p>
                <div className="destiny-actions">
                  <button disabled={blocked} onClick={() => save({ op: 'challenge', subject })}>
                    Replace rescue · +1 Killed
                  </button>
                </div>
              </details>
            )}
            <details>
              <summary>Already counted or correcting?</summary>
              <p>Change this portrait only. Use Undo in history to reverse a count.</p>
              <div className="destiny-actions">
                {Object.entries(fateLabels).map(
                  ([value, label]) =>
                    value !== fate && (
                      <button
                        key={value}
                        disabled={blocked}
                        onClick={() => save({ op: 'correct', subject, value })}
                      >
                        {label}
                      </button>
                    ),
                )}
                {fate && (
                  <button disabled={blocked} onClick={() => save({ op: 'correct', subject, value: null })}>
                    Clear record
                  </button>
                )}
              </div>
            </details>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function DestinyControls(props: ControlsProps) {
  const { events, onEvent, blocked } = props;
  const order = destinyOrder(props.destinyOrder);
  const { entries } = summarizePlay(events);
  const fields = moduleState(entries, DESTINY_MODULE);
  const [more, setMore] = useState(false);
  const { record, message } = useModuleRecord(events, onEvent);
  const recorded = DESTINY_MINORS.filter((p) => fields[p.id]);
  const minor = (subject: string, value: string | null) => {
    const choice = { op: 'minor' as const, subject, value };
    const data = destinyObservation({ ...choice, parent: destinyParent(entries, choice) });
    if (!blocked && data && record(newPlayEvent(data))) setMore(false);
  };
  return (
    <div className="destiny-controls">
      {order && (
        <figure className="destiny-order">
          <ModuleArtwork art={destinyArt(order.id)} />
          <figcaption>
            <small>Death Order</small>
            <strong>{order.name}</strong>
            <span>Destiny symbol · {order.effect}</span>
          </figcaption>
        </figure>
      )}
      <section data-module-control="character" aria-label="Fated Victims" className="destiny-roster">
        {FRIENDS.map((person) => (
          <Portrait key={person.id} {...props} person={person} entries={entries} fields={fields} />
        ))}
      </section>
      <MinorPowerSection>
        <div className="module-minor-grid">
          {(recorded.length && !more ? recorded : DESTINY_MINORS).map(({ id, name }) => (
            <HealthlessMinorControl
              key={id}
              name={name}
              value={fields[id] as string | undefined}
              art={destinyArt(id)}
              disabled={!!blocked}
              activationBlocked={false}
              removable={false}
              onActivate={() => minor(id, 'active')}
              onEnd={() => minor(id, 'inactive')}
              onCorrect={(value) => minor(id, value)}
            />
          ))}
        </div>
        {message && <p role="alert">{message}</p>}
        {recorded.length === 1 && (
          <button className="module-change-choice" onClick={() => setMore(!more)}>
            {more ? 'Done choosing Minor Powers' : 'Add another Minor Power'}
          </button>
        )}
      </MinorPowerSection>
      <KillerCards killer={DESTINY} events={events} onEvent={onEvent} disabled={blocked} />
    </div>
  );
}
