import {VolkarCountdown} from './VolkarCountdown';
import {VOLKAR} from '../../../supabase/functions/_shared/play/volkar';
import { RATCHET_LADY } from '../../../supabase/functions/_shared/play/ratchetLady';
import { RatchetFinaleControl } from './RatchetLadyControls';
import {ORGANISM} from "@/lib/play/organism";
import {OrganismFinaleControl} from "./OrganismControls";
import { SLAYER, SLAYER_COLLAPSE } from '@/lib/play/slayer';
import { SlayerCollapseControl } from './SlayerCollapseControl';
import { HUNTER, hunterState, hunterHasReveal } from '@/lib/play/hunter';
import { useCallback, useState } from "react";
import { WOLF } from "@/lib/play/bigBadWolf";
import { PODARCHS } from '../../../supabase/functions/_shared/play/podarchs';
import { PodarchFinaleControl } from './PodarchFinaleControl';
import { newPlayEvent, summarizePlay, type PlayEvent } from "@/lib/play/events";
import { moduleState } from "@/lib/play/modules";
import { IllustratedTile } from "./IllustratedTile";
import { RevealedCard } from "./RevealedCard";
import { PlaySelect } from "./PlaySelect";
import {
  illustratedKillerCards,
  type IllustratedKillerCard,
} from "./killerPresentation";
import { useModuleRecord } from "./useModuleRecord";
import "@/styles/play-controls.css";
import "@/styles/cinematic-controls.css";

type CardType = "dark-power" | "finale";
export function KillerCardChoices({
  cards,
  selected,
  disabled,
  choose,
  second = false,
}: {
  cards: IllustratedKillerCard[];
  selected?: IllustratedKillerCard;
  disabled: (name: string) => boolean;
  choose: (name: string) => unknown;
  second?: boolean;
}) {
  return (
    <div
      className="module-card-grid module-compact-reveal-grid module-cinematic-chooser"
      data-has-selection={Boolean(selected)}
    >
      {cards.map((card) => (
        <IllustratedTile
          key={card.id}
          className="module-control-tile module-killer-card"
          data-epic={card.epic || undefined}
          art={card.art}
          title={card.name}
          status={card.epic ? "Epic" : ""}
          aria-label={`Choose ${second ? "second power " : ""}${card.name}`}
          aria-description={card.epic ? "Epic" : undefined}
          aria-pressed={selected?.id === card.id}
          disabled={disabled(card.name)}
          onClick={() => choose(card.name)}
        />
      ))}
    </div>
  );
}
export function KillerCards({
  killer,
  events,
  onEvent,
  typeOnly,
  disabled = false,
}: {
  killer: string;
  events: PlayEvent[];
  onEvent: (event: PlayEvent) => boolean;
  typeOnly?: CardType;
  disabled?: boolean;
}) {
  const entries = summarizePlay(events).entries;
  const hans = moduleState(entries, "hans");
  const hunter=killer===HUNTER?hunterState(moduleState(entries,'hunter')):undefined;
  const { record, message } = useModuleRecord(events, onEvent);
  const [editingSecond, setEditingSecond] = useState(false);
  const namedPodarchFinale = !typeOnly && killer === PODARCHS && entries.some(
    event => event.momentType === "finale" && Boolean(event.killerCard),
  );
  const openFinaleDisclosure = useCallback((disclosure: HTMLDetailsElement | null) => {
    if (disclosure && namedPodarchFinale) disclosure.open = true;
  }, [namedPodarchFinale]);
  const choose = (type: CardType, name: string) => {
    if (
      disabled ||
      (killer === "Hans" &&
        type === "dark-power" &&
        hans.secondPower === name &&
        name)
    )
      return;
    const existing = entries.find(
      (event) => event.kind === "moment" && event.momentType === type,
    );
    if (existing?.killerCard === name) {
      return;
    }
    const owner = killer===VOLKAR ? {volkarCard:true as const} : {};
    record(
        newPlayEvent(
          existing
            ? { ...owner, kind: "details", target: existing.id, killerCard: name }
            : {
                ...owner, kind: "moment",
                momentType: type,
                killerCard: name,
                permanent: true,
                text:
                  type === "dark-power"
                    ? "Dark Power revealed"
                    : "Finale revealed",
              },
        ),
      );
  };
  const secondCards = illustratedKillerCards(killer, "dark-power").filter(
    (card) => card.name !== hans.power,
  );
  const second = secondCards.find((card) => card.name === hans.secondPower);
  const content = (
    <>
      {(typeOnly ? [typeOnly] : (killer==='Destiny'?["dark-power"]:killer===ORGANISM?["finale"]:["dark-power", "finale"]) as CardType[]).map(
        (type) => {
          const cards = illustratedKillerCards(killer, type);
          const reveal = entries.find(
            (event) => event.kind === "moment" && event.momentType === type,
          );
          const recordedName = reveal?.killerCard;
          const selected = cards.find(card => card.name === recordedName);
          const revealed = Boolean(reveal || (hunter && hunterHasReveal(hunter, type)));
          const label = type === "dark-power" ? "Dark Power" : "Finale";
          return (
            <section
              className="module-reveal-cards"
              data-hunter-transferred={type==='dark-power'&&hunter&&hunter.phase!=='unknown'&&hunter.phase!=='mark-v'||undefined}
              data-volkar-cards={killer === VOLKAR || undefined}
              data-wolf-cards={killer === WOLF || undefined}
              key={type}
              aria-label={`${label} selection`}
            >
              <h3 className={killer==='Destiny' && !typeOnly && (!revealed || selected) ? 'sr-only' : undefined}>
                {label}
                {revealed && !selected && <> <span className="module-reveal-state">Revealed</span></>}
              </h3>
              {recordedName && !selected && (
                <p className="module-control-help">{recordedName}</p>
              )}
               {selected && (killer===VOLKAR && selected.name==='Self-Destruct' ?
                <VolkarCountdown card={selected} events={events} onEvent={onEvent} disabled={disabled}/> : killer === PODARCHS && type === "finale" ? (
                <PodarchFinaleControl card={selected} entries={entries} events={events} onEvent={onEvent} disabled={disabled} />
              ) : (
                <RevealedCard card={selected} label={label} showEyebrow={false} />
              ))}
              {killer === RATCHET_LADY && type === 'finale' &&
                <RatchetFinaleControl events={events} onEvent={onEvent} disabled={disabled} />}
              {killer===ORGANISM&&type==="finale"&&<OrganismFinaleControl events={events} onEvent={onEvent} disabled={disabled} />}
              {killer === SLAYER && selected?.name === SLAYER_COLLAPSE && type === "finale" &&
                <SlayerCollapseControl events={events} onEvent={onEvent} disabled={disabled} />}
              {!selected && (
                <KillerCardChoices
                  cards={cards}
                  selected={selected}
                  disabled={(name) =>
                    disabled ||
                    (killer === "Hans" &&
                      type === "dark-power" &&
                      hans.secondPower === name)
                  }
                  choose={(name) => choose(type, name)}
                />
              )}
              {(recordedName || !revealed) && <button
                type="button"
                className="module-unnamed"
                disabled={disabled}
                onClick={() => choose(type, "")}
                aria-label={recordedName ? `Clear ${label} card name` : `Reveal without a card name (${label})`}
              >
                {recordedName ? "Clear card name" : "Reveal without a card name"}
              </button>}
            </section>
          );
        },
      )}
      {killer === "Hans" && hans.finale === "Dark, Darker, Darkest" && (
        <section className="module-second-power">
          <h3>Second Dark Power</h3>
          {second && <RevealedCard card={second} label="Second Dark Power" showEyebrow={false} />}
          {(!second || editingSecond) && (
            <KillerCardChoices
              cards={secondCards}
              selected={second}
              second
              disabled={() => disabled}
              choose={(name) => {
                if (disabled) return;
                if (
                  record(
                    newPlayEvent({
                      kind: "module",
                      moduleData: {
                        module: "hans",
                        changes: { secondPower: name },
                      },
                    }),
                  )
                )
                  setEditingSecond(false);
              }}
            />
          )}
          {second && (
            <button
              type="button"
              className="module-change-choice"
              disabled={disabled}
              aria-expanded={Boolean(editingSecond)}
              onClick={() => setEditingSecond(value => !value)}
            >
              {editingSecond
                ? "Cancel changing second Dark Power"
                : "Change second Dark Power"}
            </button>
          )}
          <details className="module-correction">
            <summary>Second Power details &amp; corrections</summary>
            <PlaySelect
              disabled={disabled}
              aria-label="Change second Dark Power card"
              value={String(hans.secondPower ?? "")}
              onChange={(event) =>
                record(
                  newPlayEvent({
                    kind: "module",
                    moduleData: {
                      module: "hans",
                      changes: { secondPower: event.target.value || null },
                    },
                  }),
                )
              }
            >
              <option value="">Not specified</option>
              {secondCards.map((card) => (
                <option key={card.id} value={card.name}>
                  {card.name}
                </option>
              ))}
            </PlaySelect>
          </details>
        </section>
      )}
      <p role="status" className="play-feedback">
        {message}
      </p>
    </>
  );
  return typeOnly ? (
    <div className="module-reveals">{content}</div>
  ) : (
    <details className="module-card-section" data-module-control="reveals" ref={openFinaleDisclosure}>
      <summary>{killer==='Destiny'?'Dark Power':killer===ORGANISM?"Finale":"Dark Power & Finale"}</summary>
      {content}
    </details>
  );
}
