import {abbeyArt} from './abbeyArt';
import {ABBEY} from '../../../supabase/functions/_shared/play/abbeyCatalog';
import {BERITH,BERITH_TERRORS} from '@/lib/play/berith';
import {berithArt} from './berithArt';
import { FRIENDS, friendLabel } from '@/lib/play/destiny';
import { WOLFE, WOLFE_EVENTS, WOLFE_TERRORS } from '../../../supabase/functions/_shared/play/wolfeCatalog';
import { MORT } from '../../../supabase/functions/_shared/play/mort';
import { wolfeArt } from './wolfeArt';
import { RATCHET_LADY, RATCHET_TERRORS } from '../../../supabase/functions/_shared/play/ratchetLady';
import { ratchetLadyArt } from './ratchetLadyArt';
import {STATION, STATION_EVENTS, STATION_TERRORS, stationNameKey} from '../../../supabase/functions/_shared/play/stationCatalog';
import {stationArt,stationTerrorArt} from './stationArt';
import {ORGANISM, organismFormByName, ORGANISM_TERRORS} from "@/lib/play/organism";
import {organismDeathAttackers} from "@/lib/play/death";
import {organismArt} from "./organismArt";
import { FALCONWOOD, FALCONWOOD_PEOPLE, missionByName } from "../../../supabase/functions/_shared/play/falconwood";
import { FALCONWOOD_TERRORS } from "../../../supabase/functions/_shared/play/falconwoodCatalog";
import { falconwoodArt } from './falconwoodArt';
import { SLAYER, SLAYER_TERRORS } from "@/lib/play/slayer";
import { slayerArt } from "./slayerArt";
import {MALL} from '@/lib/play/sunnydaze';
import {mallArt} from './mallArt';
import { HUNTER, hunterState } from '@/lib/play/hunter';
import { moduleState as hunterModuleState } from '@/lib/play/modules';
import { summarizePlay as hunterSummary } from '@/lib/play/events';
import { hunterArt } from './hunterArt';
import { WINGARD, WINGARD_EVENTS, WINGARD_TERRORS } from '../../../supabase/functions/_shared/play/wingardCatalog';
import { wingardArt } from './wingardArt';
import { INTRUDERS, INTRUDER_ROSTER, INTRUDER_TERRORS } from "@/lib/play/intruders";
import { intruderArt } from "./intruderArt";
import { PlaySelect } from "./PlaySelect";
import { WOODS, woodsMoonSpace } from "../../../supabase/functions/_shared/play/storybookWoods";
import { woodsArt } from "./woodsArt";
import { WOLF, WOLF_TERRORS } from "@/lib/play/bigBadWolf";
import { wolfArt, wolfPortrait } from "./wolfArt";
import {marrekArt} from './marrekArt';
import {MARREK_TERRORS,MARREK_EVENTS} from '@/lib/play/marrekWarehouse';
import {TORMENTOR_TERRORS,TORMENTOR_TRAPS} from '@/lib/play/tormentor';
import {tormentorArt} from './tormentorArt';
import {SHADY_TERRORS,SHADY_EVENTS} from '@/lib/play/shadyAcres';
import {shadyArt} from './shadyAcresArt';
import { GRIMLASH_TERRORS } from '@/lib/play/grimlash';
import { grimlashArt } from './grimlashArt';
import { useActiveImages } from '@/hooks/useActiveImages';
import { evomorphStageArt } from './evomorphArt';
import geppettoPuppets from '@/assets/play/geppetto/puppets.webp';
import { ModuleArtwork } from './ModuleArtwork';
import { pesadillaArt } from "./pesadillaArt";
import causeKiller from "@/assets/play/cause-killer.webp";
import causeMinion from "@/assets/play/cause-minion.webp";
import causeTerror from "@/assets/play/cause-terror.webp";
import causeEvent from "@/assets/play/cause-event.webp";
import causeHazard from "@/assets/play/cause-hazard.webp";
import causeOther from "@/assets/play/cause-other.webp";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PlaySearch } from "./PlaySearch";
import { LoaderCircle, RefreshCw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DeathNarration } from "./DeathNarration";
import { getFilmIdByLocation } from "@/types/gameData";
import { getFilmDetails } from "@/types/featureFilmDetails";
import {
  newPlayEvent,
  type PlayEvent,
  type PlayDetails,
} from "@/lib/play/events";

import {
  deathFacts,
  slayerVictimSetting,
  deathSignature,
  deathSignatures,
  deathCauseLabels,
  detailsForCause,
  isCompleteDeathText,
  MORT_DEATH_DISGUISES,
  type DeathSelection,
} from "@/lib/play/death";
import {
  findPlayCard,
  suggestedDeathCards,
  PLAY_ROOMS,
  playMechanisms,
} from "@/lib/play/catalog";
import { useDeathScenes } from "@/hooks/play/useDeathScenes";
import { playVictims } from "@/lib/play/catalog";
import { BUDDIES } from "@/lib/play/modules";
interface Props {
  sessionId: string;
  selection: DeathSelection;
  events: PlayEvent[];
  getEvents?: () => PlayEvent[];
  eventId: string;
  onClose: () => void;
  onEvent: (e: PlayEvent) => boolean;
  syncNow: () => Promise<boolean>;
  draft?: PlayDetails;
  onDraft: (id: string, draft: PlayDetails) => boolean;
}
/** The kill is already recorded; dismissing only closes its optional editor. */
export function DeathSceneDialog({
  sessionId,
  selection,
  events,
  getEvents,
  eventId,
  onClose,
  onEvent,
  syncNow,
  draft,
  onDraft,
}: Props) {
  function woodsDeathImage(card?: string, room = "") {
  switch (card) {
    case "The Full Moon Is Out": {
      const space = woodsMoonSpace(room);
      return space ? `moon-${space}` : "banner";
    }
    case "Getting Treats for Grandmother": return "treats";
    case "Out of the Woods": return "out";
    default: return undefined;
  }
}

const {characterImages}=useActiveImages();
  const facts = deathFacts(selection, events, eventId);
  const organismAttackers=selection.killer===ORGANISM?organismDeathAttackers(events,eventId):[];
  const gurneyCasualty=events.some(event=>event.id===eventId&&event.kind==='killed'&&event.wolfeAction?.command==='ram');
  const fatedDeath=events.some(event=>event.id===eventId && event.destinyAction && event.kind==='killed');
  const friend = fatedDeath && FRIENDS.find(p => p.name === facts?.victim);
  const linkedCasualty=fatedDeath||gurneyCasualty||events.some(event=>event.id===eventId&&event.kind==="killed"&&(event.organismAction||event.mortAction));
  const hunterDeathPhase=hunterState(hunterModuleState(hunterSummary(events.slice(0,events.findIndex(e=>e.id===eventId)+1)).entries,'hunter')).phase;
  const hunterDeathPhoto={unknown:'header','mark-v':'mark-v',countdown:'mark-v-shutdown','mark-x':'mark-x'}[hunterDeathPhase];
  const initial: PlayDetails = {
    room: facts?.room ?? "",
    cause: facts?.cause ?? "unspecified",
    victim: facts?.victim ?? "",
    text: facts?.note ?? "",
    mechanism: facts?.mechanism ?? "",
    terrorCard: facts?.terrorCard ?? "",
    eventCard: facts?.eventCard ?? "",
    attacker: facts?.attacker ?? "",
  };
  // Opening an older record must not rewrite its facts or invalidate cached takes.
  // Cause changes below explicitly clear fields that no longer apply.
  const [values, setValues] = useState<PlayDetails>(() => ({
    ...initial,
    ...draft,
  }));
  const showMortDisguise = selection.killer === MORT &&
    (values.cause === "killer" || values.cause === "terror");
  const mortDisguise = showMortDisguise
    ? MORT_DEATH_DISGUISES.find(disguise => disguise.attacker === values.attacker)
    : undefined;
  const berithTerror = selection.killer===BERITH && BERITH_TERRORS.find(card=>card.death && card.name===values.terrorCard);
  const wolfeTerror=selection.location===WOLFE&&WOLFE_TERRORS.find(card=>card.name===values.terrorCard&&card.death);
  const wolfeEvent=selection.location===WOLFE&&WOLFE_EVENTS.find(card=>card.name===values.eventCard&&card.death);
  const abbeyCauseArt=(cause:string)=>{
    if(selection.location!==ABBEY||values.cause!==cause)return;
    if(values.mechanism==='Demonic Crocodile'||cause==='event'&&values.eventCard==='Demonic Crocodile')return abbeyArt('crocodile');
    if(values.mechanism==='Malice')return abbeyArt('malice-2');
    if(cause==='terror'&&['Greed','Wrath','Envy','Sloth'].includes(values.terrorCard??''))return abbeyArt(values.terrorCard!.toLowerCase());
  };
  const pesadillaCauseArt = (cause: string) => {
    if (selection.location !== 'Pesadilla Verde' || values.cause !== cause) return undefined;
    if (cause === 'terror' && values.terrorCard === 'Cave Collapse') return pesadillaArt('cave-fallen');
    if (cause === 'terror' && values.terrorCard === 'Flash Flood') return pesadillaArt('rain');
    if (cause === 'event' && values.eventCard?.replace(/[^a-z]/gi,'').toLowerCase() === 'piranhas') {
      return pesadillaArt(values.room === 'Upper River' ? 'piranhas-upper' : values.room === 'Central River' ? 'piranhas-central' : 'river');
    }
    if (cause === 'event' && values.eventCard === 'Cursed Temple') return pesadillaArt('temple-active');
    if (values.mechanism === 'Friendly fire') return pesadillaArt('patrol-twitchy');
    return undefined;
  };
  const wolfeCauseArt=(cause:string)=>{
    if(cause==='terror'&&wolfeTerror) return wolfeArt('death-'+wolfeTerror.id);
    if(cause==='event'&&wolfeEvent) return wolfeArt(wolfeEvent.id==='gurney'?'gurney-spent':'death-'+wolfeEvent.id);
    if(cause===values.cause&&values.mechanism==='Patient Gown'&&selection.location===WOLFE) return wolfeArt('death-gown');
  };
  const stationTerror = selection.location === STATION && STATION_TERRORS.find(card=>stationNameKey(card.name)===stationNameKey(values.terrorCard??''));
  const stationCauseArt = selection.location === STATION
    ? values.mechanism === 'Frostbite' ? stationArt.frostbite
      : values.mechanism === 'Lab explosion' || stationNameKey(values.eventCard ?? '') === stationNameKey(STATION_EVENTS.find(event=>event.id==='lab-accident')!.name)
        ? stationArt.labBreached : undefined
    : undefined;
  const slayerSetting = facts && slayerVictimSetting({...facts, ...values});
  const [signatures, setSignatures] = useState<string[]>([]);
  const [take, setTake] = useState(0);
  const [requested, setRequested] = useState(false);
  const [editingDetails, setEditingDetails] = useState(false);
  const payoff = useRef<HTMLElement>(null);
  const [message, setMessage] = useState("");
  const falconwoodTerror = selection.location === FALCONWOOD && suggestedDeathCards(selection,"terror").some(card => card.name === values.terrorCard)
    ? FALCONWOOD_TERRORS.find(card => card.name === values.terrorCard) : undefined;
  const slayerTerror = selection.killer === SLAYER ? SLAYER_TERRORS.find(card => card.name === values.terrorCard) : undefined;
  const wolfTerror = selection.killer === WOLF ? WOLF_TERRORS.find(card => card.name === values.terrorCard) : undefined;
  const [resultError, setResultError] = useState("");
  const scenes = useDeathScenes(sessionId, syncNow);
  const serialized = JSON.stringify(facts);
  const saved = useRef(JSON.stringify(initial));
  const persist = useRef(onDraft);
  persist.current = onDraft;
  const draftText = JSON.stringify(values);
  useEffect(() => {
    if (!persist.current(eventId, values))
      setMessage(
        "The draft could not be saved. Keep this page open and try again.",
      );
  }, [eventId, draftText]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    let live = true;
    setSignatures([]);
    if (facts)
      void deathSignatures(facts).then((value) => {
        if (live) setSignatures(value);
      });
    return () => {
      live = false;
    };
  }, [serialized]); // eslint-disable-line react-hooks/exhaustive-deps
  const signature = signatures[0];
  const currentScenes = scenes.rows.filter(r => r.event_id === eventId && r.signature === signature);
  // Reopening old scenes is free. The primary action explicitly writes the new
  // portrayal, with its own three slots, without deleting old text or audio.
  const currentTakes = currentScenes.filter(r => isCompleteDeathText(r.scene_text));
  const displaySignature = currentTakes.length ? signature : (signatures.find(sig => scenes.rows.some(r => r.event_id === eventId && r.signature === sig && isCompleteDeathText(r.scene_text))) ?? signature);
  const legacyPortrayal = Boolean(displaySignature && signature && displaySignature !== signature);
  const matchingScenes = scenes.rows
    .filter((r) => r.event_id === eventId && r.signature === displaySignature)
    .sort((a, b) => a.take - b.take);
  const takes = matchingScenes.filter((r) => isCompleteDeathText(r.scene_text));
  const unfinished = matchingScenes.length > takes.length;
  const selected = takes.find((r) => r.take === take) ?? takes[0];
  const dirty = Object.keys(initial).some(
    (key) =>
      (initial[key as keyof PlayDetails] ?? "") !==
      (values[key as keyof PlayDetails] ?? ""),
  );
  const selectedId = selected?.id;
  useEffect(() => {
    if (selectedId && !dirty && !editingDetails) payoff.current?.focus({ preventScroll: true });
  }, [selectedId, dirty, editingDetails]);
  const reading = !editingDetails && !dirty && Boolean(selected || scenes.busy || requested || unfinished);
  const hasStory = Boolean(selected && !dirty);
  const save = () => {
    const clean = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [
        key,
        typeof value === "string" ? value.trim() : value,
      ]),
    ) as PlayDetails;
    const text = JSON.stringify(clean);
    if (saved.current === text) return true;
    const ok = onEvent(
      newPlayEvent({ kind: "details", target: eventId, ...clean }),
    );
    if (ok) {
      saved.current = text;
      setValues(clean);
      setMessage("");
    } else setMessage("Details could not be saved. Please try again.");
    return ok;
  };
  const generate = async (next: number) => {
    setResultError("");
    if (save()) {
      setRequested(true);
      setTake(next);
      setEditingDetails(false);
      const clean = Object.fromEntries(
        Object.entries(values).map(([key, value]) => [
          key,
          typeof value === "string" ? value.trim() : value,
        ]),
      ) as PlayDetails;
      const expected = deathFacts(
        selection,
        [
          ...(getEvents?.() ?? events),
          newPlayEvent({ kind: "details", target: eventId, ...clean }),
        ],
        eventId,
      );
      const response = await scenes.generate(eventId, next, selection.killer === "Dr. Fright" ? "fright-private-nightmares-v1" : undefined);
      if (
        response &&
        expected &&
        (fatedDeath
          ? !(await deathSignatures(expected)).includes(response.signature)
          : response.signature !== (await deathSignature(expected)))
      ) {
        setResultError(
          "A story was returned for different saved details. Close and reopen this death to load its saved story before trying again.",
        );
      }
    }
  };
  const changeCount = (delta: 1 | -1) => {
    if(linkedCasualty) return;
    if (onEvent(newPlayEvent({kind: "death-count", target: eventId, delta}))) {
      setMessage("");
      setResultError("");
      setRequested(false);
      setTake(0);
    } else setMessage("The victim count could not be changed. Please try again.");
  };
  const generateNext = () => void generate(
    !dirty
      ? ([0, 1, 2].find(next => !currentTakes.some(r => r.take === next)) ?? 2)
      : 0,
  );
  const cancel = () => {
    // Keep the recorded death and any already saved/generated facts, discard this edit.
    if (onDraft(eventId, initial)) onClose();
    else setMessage("The edit could not be discarded. Please try again.");
  };
  if (!facts) return null;
  const update = (field: keyof PlayDetails, value: string) =>
    setValues((previous) => ({ ...previous, [field]: value }));
  // Legacy location data supplies names only. Unverified descriptions never become rules.
  const legacyEvents =
    getFilmDetails(getFilmIdByLocation(selection.location) ?? "")?.location
      ?.events ?? [];
  const woodsTerror = selection.location === WOODS ? findPlayCard(selection, "terror", values.terrorCard) : undefined;
  const woodsTerrorImage = woodsTerror?.location === WOODS ? woodsDeathImage(woodsTerror.name, values.room) : undefined;
  const piperCause = selection.location === WOODS && findPlayCard(selection, "event", values.eventCard)?.name === "Pied Piper";
  const cottageTerror=selection.location===WINGARD ? WINGARD_TERRORS.find(card=>card.name===values.terrorCard && card.fatal) : undefined;
  const ratchetTerror = selection.killer === RATCHET_LADY
    ? RATCHET_TERRORS.find(card => card.death && card.name === values.terrorCard) : undefined;
  const organismTerror=selection.killer===ORGANISM?ORGANISM_TERRORS.find(card=>card.death&&card.name===values.terrorCard):undefined;
  const cottageEvent=selection.location===WINGARD && suggestedDeathCards(selection,'event').some(card=>card.name===values.eventCard)
    ? WINGARD_EVENTS.find(card=>card.name===values.eventCard) : undefined;
  const eventNames = Array.from(
    new Set([
      ...suggestedDeathCards(selection, "event").map((c) => c.name),
      ...legacyEvents
        .filter((c) => !findPlayCard(selection, "event", c.name))
        .map((c) => c.name),
    ]),
  );
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          cancel();
        }
      }}
    >
      <DialogContent
        className="play-death-modal play-death-modal--illustrated play-death-modal--compact"
        data-reading={reading}
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          document
            .getElementById("play-cause-first")
            ?.focus({ preventScroll: true });
        }}
      >
        <div className="play-death-heading">
          <p className="play-eyebrow">
            {facts.quantity === 1 ? "ONE LESS SOUL" : `${facts.quantity} SOULS LOST`} / ROUND {facts.round ?? "?"}
          </p>
          <DialogTitle>Gruesome Death</DialogTitle>
          <DialogDescription>
            {slayerSetting ? `Slayer victim attack · ${slayerSetting}` : reading ? "" : "Add details, or return to the game."}
          </DialogDescription>
        </div>
        <div className="play-death-body" data-mode={reading ? "reading" : "editing"}>
          {reading ? (
            <div className="play-death-context">
              <p>
                <strong>{facts.quantity} {facts.quantity === 1 ? "victim" : "victims"}</strong>
                {` · ${deathCauseLabels[facts.cause]}`}
                {mortDisguise && ` · ${mortDisguise.attacker}`}
                {facts.room && ` · ${facts.room}`}
              </p>
              <button className="play-death-edit" disabled={scenes.busy} onClick={() => {
                setEditingDetails(true);
                requestAnimationFrame(() => document.getElementById("play-cause-first")?.focus({ preventScroll: true }));
              }}>Edit death details</button>
            </div>
          ) : <div className="play-cause-section" id="play-cause-first" tabIndex={-1}>
            <div className="play-death-section-heading">
              <h3>What caused it?</h3>
              {editingDetails && selected && !dirty && <button className="play-death-edit" onClick={() => setEditingDetails(false)}>Read scene</button>}
            </div>
            <div className="play-death-count" role="group" aria-label="Victims in this death">
              <span>Victims</span>
              <button aria-label="Remove one victim from this death" disabled={linkedCasualty || scenes.busy || facts.quantity <= 1} onClick={() => changeCount(-1)}>−</button>
              <output aria-live="polite" aria-label="Victim count">{facts.quantity}</output>
              <button aria-label="Add one victim to this death" disabled={linkedCasualty || scenes.busy || facts.quantity >= 50} onClick={() => changeCount(1)}>+</button>
              {gurneyCasualty&&<small>To correct riders, use Undo ram on the Hospital Gurney.</small>}
              <span className="sr-only">Count changes are recorded immediately and can be undone in the timeline.</span>
            </div>
            <div
              className="play-cause-choices"
              role="group"
              aria-label="Cause of death"
            >
              {(
                [
                  ["killer", causeKiller],
                  ["terror", causeTerror],
                  ["event", causeEvent],
                  ["minion", causeMinion],
                  ["hazard", causeHazard],
                  ["other", causeOther],
                ] as const
              ).filter(([cause])=>selection.killer!=='Destiny' || (cause!=='killer' &&
                (cause!=='minion' || selection.location==='Shady Acres' || selection.location===FALCONWOOD && selection.mission==='Survive the Hunt'))).map(([cause, art]) => (
                <button
                  key={cause}
                  className={`play-cause-tile play-cause-tile--${cause}`}
                  aria-pressed={values.cause === cause}
                  data-ratchet-photo={selection.killer === RATCHET_LADY &&
                    (cause === 'killer' || cause === 'minion' || cause === 'terror' && !!ratchetTerror) || undefined}
                  data-organism-photo={selection.killer===ORGANISM&&(cause==="killer"||cause==="terror"&&!!organismTerror)||undefined}
                  data-slayer-photo={selection.killer === SLAYER && (cause === "killer" || cause === "terror" && !!slayerTerror) || undefined}
                  data-wolfe-photo={!!wolfeCauseArt(cause)||undefined}
                  data-wingard-photo={(cause==='terror' && !!cottageTerror || cause==='event' && !!cottageEvent) || undefined}
                  data-woods-photo={(cause === "terror" && !!woodsTerrorImage || cause === "event" && piperCause) || undefined}
                  data-wolf-photo={selection.killer === WOLF && (cause === "killer" || (cause === "terror" && !!wolfTerror)) || undefined}
                  disabled={scenes.busy || gurneyCasualty && cause!=='event'}
                  onClick={() => {
                    if (values.cause !== cause) {
                      setValues((previous) => detailsForCause({ ...previous, cause }, selection.killer));
                      setEditingDetails(true);
                      setRequested(false);
                      setResultError("");
                    }
                  }}
                >
                  {abbeyCauseArt(cause)?<ModuleArtwork art={abbeyCauseArt(cause)!}/>:pesadillaCauseArt(cause) ? <ModuleArtwork art={pesadillaCauseArt(cause)!} /> : wolfeCauseArt(cause) ? <ModuleArtwork art={wolfeCauseArt(cause)!}/> : stationTerror && cause==='terror' ? <ModuleArtwork art={stationTerrorArt[stationTerror.id]}/> : stationCauseArt && cause===values.cause ? <ModuleArtwork art={stationCauseArt}/> : selection.location===MALL&&cause==='hazard'?<ModuleArtwork art={mallArt('wet-floors')}/>:selection.killer===HUNTER&&cause==='killer'?<ModuleArtwork art={hunterArt(hunterDeathPhoto)}/>:cause==='terror'&&cottageTerror ? <ModuleArtwork art={wingardArt(cottageTerror.id,true)} />
                    :cause==='event'&&cottageEvent ? <ModuleArtwork art={wingardArt(cottageEvent.id,true)} />
                    :selection.killer===BERITH && cause==='killer' ? <ModuleArtwork art={berithArt('possessed')}/>
                    :cause==='terror' && berithTerror ? <ModuleArtwork art={berithArt(berithTerror.id)}/>
                    :selection.killer===RATCHET_LADY && cause==='killer' ? <ModuleArtwork art={ratchetLadyArt('banner')}/>
                    :selection.killer===RATCHET_LADY && cause==='minion' ? <ModuleArtwork art={ratchetLadyArt('maniacs-2')}/>
                    :cause==='terror'&&ratchetTerror ? <ModuleArtwork art={ratchetLadyArt(ratchetTerror.id)}/>
                    :selection.killer===ORGANISM&&cause==="killer"?<ModuleArtwork art={organismArt(organismFormByName(values.attacker)?.id??"header")} />
                    :cause==="terror"&&organismTerror?<ModuleArtwork art={organismArt(organismTerror.id,true)} />
                    :selection.killer===INTRUDERS&&cause==='killer'
                    ? <ModuleArtwork art={intruderArt(INTRUDER_ROSTER.find(p=>p.name===values.attacker)?.id??'header')} />
                    : selection.killer===INTRUDERS&&cause==='terror'&&INTRUDER_TERRORS.some(c=>c.name===values.terrorCard)
                      ? <ModuleArtwork art={intruderArt(INTRUDER_TERRORS.find(c=>c.name===values.terrorCard)!.id)} />
                    : selection.killer === SLAYER && cause === "killer" ? <ModuleArtwork art={slayerArt("header")} />
                    : falconwoodTerror && cause === "terror" ? <ModuleArtwork art={falconwoodArt(falconwoodTerror.id,true)} />
                    : selection.location === FALCONWOOD && cause === "minion" && values.attacker === "Agent" ? <ModuleArtwork art={falconwoodArt("hunt-active")} />
                    : slayerTerror && cause === "terror" ? <ModuleArtwork art={slayerArt(slayerTerror.id)} />
                    : selection.killer === WOLF && cause === "killer" ? <ModuleArtwork art={wolfPortrait} />
                    : cause === "terror" && wolfTerror
                      ? <ModuleArtwork art={wolfArt(wolfTerror.id)} />
                      : cause === "event" && piperCause
                        ? <ModuleArtwork art={woodsArt("piper")} />
                      : cause === "terror" && woodsTerrorImage
                        ? <ModuleArtwork art={woodsArt(woodsTerrorImage)} />
                      : selection.location==='Marrek Warehouse'&&cause==='terror' &&MARREK_TERRORS.some(c=>c.name===values.terrorCard)?<ModuleArtwork art={marrekArt('terror-'+MARREK_TERRORS.find(c=>c.name===values.terrorCard)!.id)}/>:selection.location==='Marrek Warehouse'&&cause==='event'&&MARREK_EVENTS.some(c=>c.name===values.eventCard)?<ModuleArtwork art={marrekArt(MARREK_EVENTS.find(c=>c.name===values.eventCard)!.id)}/>:selection.location==='Marrek Warehouse'&&cause==='other'&&values.mechanism==='Booby Trap'?<ModuleArtwork art={marrekArt('trap')}/>:selection.location==='Marrek Warehouse'&&cause==='other'&&values.mechanism==='Rack fall'?<ModuleArtwork art={marrekArt('terror-pushed')}/>:selection.killer==='The Tormentor'&&cause==='other'&&TORMENTOR_TRAPS.some(c=>c.name===values.mechanism)?<ModuleArtwork art={tormentorArt(TORMENTOR_TRAPS.find(c=>c.name===values.mechanism)!.id)}/>:selection.killer==='The Tormentor'&&cause==='terror'&&TORMENTOR_TERRORS.some(c=>c.name===values.terrorCard)?<ModuleArtwork art={tormentorArt(TORMENTOR_TERRORS.find(c=>c.name===values.terrorCard)!.id)}/>:selection.killer==='The Tormentor'&&cause==='killer'?<img src={characterImages['The Tormentor']} alt=""/>:selection.location==='Shady Acres'&&cause==='terror'&&SHADY_TERRORS.some(c=>c.name===values.terrorCard)?<ModuleArtwork art={shadyArt('terror-'+SHADY_TERRORS.find(c=>c.name===values.terrorCard)!.id)}/>:selection.location==='Shady Acres'&&cause==='event'&&SHADY_EVENTS.some(c=>c.name===values.eventCard)?<ModuleArtwork art={shadyArt(SHADY_EVENTS.find(c=>c.name===values.eventCard)!.id)}/>:selection.location==='Shady Acres'&&cause==='minion'&&/^Child [123]$/.test(values.attacker??'')?<ModuleArtwork art={shadyArt('child-'+values.attacker!.slice(-1))}/>:cause==='killer'&&selection.killer==='Grimlash'?<img src={characterImages.Grimlash} alt="" style={{objectPosition:'50% 0%'}}/>:cause==='terror'&&selection.killer==='Grimlash'&&GRIMLASH_TERRORS.some(c=>c.name===values.terrorCard)?<ModuleArtwork art={grimlashArt(GRIMLASH_TERRORS.find(c=>c.name===values.terrorCard)!.id)}/>:cause === 'minion' && selection.killer === 'Geppetto'
                    ? <ModuleArtwork className="geppetto-cause-art" art={{src:geppettoPuppets,atlas:{width:1254,height:1254,x:421,y:3,cellWidth:412,cellHeight:412}}}/>
                    : cause === 'killer' && selection.killer === 'Evomorph'
                      ? <ModuleArtwork art={evomorphStageArt(facts?.moduleContext?.evomorph?.stage)} />
                      : <img src={art} alt="" />}
                  <span>{cause==='minion'&&selection.location==='Shady Acres'?'Children / other enemies':cause === 'minion' && selection.killer === 'Geppetto' ? 'Puppet / minion' : deathCauseLabels[cause]}</span>
                </button>
              ))}
            </div>
          </div>}
          {!reading && values.cause !== "unspecified" && (
            <div className="play-death-fields">
              {showMortDisguise && (
                <label>
                  Mort’s disguise
                  <PlaySelect
                    aria-label="Mort’s disguise"
                    value={mortDisguise?.attacker ?? ""}
                    disabled={scenes.busy}
                    onChange={event => update("attacker", event.target.value)}
                  >
                    <option value="">Choose a disguise</option>
                    {MORT_DEATH_DISGUISES.map(({ name, attacker }) => (
                      <option key={attacker} value={attacker}>{name}</option>
                    ))}
                  </PlaySelect>
                </label>
              )}
              {selection.killer===ORGANISM&&(values.cause==="killer"||values.cause==="terror")&&<label>Who attacked?
                <PlaySearch label="Death attacker" value={organismFormByName(values.attacker)?.name??values.attacker??""} options={organismAttackers} onChange={value=>update("attacker",value)} placeholder="Choose a recorded form or leave unknown" />
              </label>}
              {selection.killer===INTRUDERS&&(values.cause==='killer'||values.cause==='terror')&&(
                <label>Who attacked? <PlaySelect aria-label="Death attacker" value={INTRUDER_ROSTER.some(p=>p.name===values.attacker)?values.attacker:''} onChange={event=>update('attacker',event.target.value)}>
                  <option value="">Unknown</option>
                  {INTRUDER_ROSTER.map(p=><option key={p.id} value={p.name}>{p.name}</option>)}
                </PlaySelect></label>
              )}
              {selection.killer === RATCHET_LADY && values.cause === 'terror' && (
                <label>Who attacked?
                  <PlaySearch label="Death attacker" value={values.attacker ?? ''}
                    options={[RATCHET_LADY, 'Maniac']} onChange={value => update('attacker', value)}
                    placeholder="Optional attacker" />
                </label>
              )}
              {values.cause === "minion" && (
                <label>
                  Who attacked?
                  <PlaySearch
                    label="Death attacker"
                    value={values.attacker ?? ""}
                    onChange={(v) => update("attacker", v)}
                    options={[...(selection.killer === RATCHET_LADY ? ['Maniac'] : []), ...(selection.location === FALCONWOOD && selection.mission === "Survive the Hunt" ? ["Agent"] : []), ...(selection.location==='Shady Acres' ?['Child 1','Child 2','Child 3']:[]),...(
                      selection.killer === "Billy the Bear"
                        ? BUDDIES.map((b) => b.name)
                        : selection.killer === "Geppetto" ? ["Puppet", "Puppet 1", "Puppet 2", "Puppet 3"] : selection.killer === "Poltergeist" ? ["Behemoth","Clown Doll"] : [])]
                    }
                    placeholder={selection.killer === RATCHET_LADY ? "Choose or enter a Minion" : selection.location===FALCONWOOD?"Choose or enter an Enemy":selection.location==='Shady Acres'?'Choose or enter an Enemy':selection.killer === "Geppetto" ? "Choose a Puppet or enter a minion" : "Choose a Buddy or enter a minion"}
                  />
                </label>
              )}
              {values.cause === "terror" && (
                <label>
                  Terror card
                  <PlaySearch
                    label="Terror card"
                    value={values.terrorCard ?? ""}
                    onChange={(v) => update("terrorCard", v)}
                    options={suggestedDeathCards(selection, "terror").map(
                      (c) => c.name,
                    )}
                    placeholder="Choose or enter a Terror card"
                  />
                </label>
              )}
              {values.cause==='event'&&gurneyCasualty&&<p>Hospital Gurney</p>}
              {values.cause === "event" && !gurneyCasualty && (
                <label>
                  Event
                  <PlaySearch
                    label="Death event card"
                    value={values.eventCard ?? ""}
                    onChange={(v) => update("eventCard", v)}
                    options={eventNames}
                    placeholder="Choose or enter an Event"
                  />
                </label>
              )}
              {(values.cause === "hazard" || values.cause === "other") && (
                <label>
                  How did it happen?
                  <PlaySearch
                    label="Death mechanism"
                    value={values.mechanism ?? ""}
                    onChange={(v) => update("mechanism", v)}
                    options={playMechanisms(selection)}
                    placeholder="Choose or describe the cause"
                  />
                </label>
              )}
              <label>
                Where?
                <PlaySearch
                  label="Death location"
                  value={values.room ?? ""}
                  onChange={(v) => update("room", v)}
                  options={PLAY_ROOMS[selection.location] ?? []}
                  placeholder="Room or board space"
                />
              </label>
              <label>
                {facts.quantity > 1 ? "Victims / group" : "Victim"}
                {fatedDeath ? <strong className="block mt-1">{friend ? friendLabel(friend) : facts.victim}</strong> : <PlaySearch
                  label="Victim name or role"
                  value={values.victim || "Regular victim"}
                  onChange={(v) =>
                    update("victim", v === "Regular victim" ? "" : v)
                  }
                  options={[
                    "Regular victim",
                    ...playVictims(selection.location, selection.killer).filter(v => selection.location !== FALCONWOOD ||
                      FALCONWOOD_PEOPLE.some(name => name === v.name) || missionByName(selection.mission)?.friend === v.name
                    ).map(v => v.name),
                  ]}
                  placeholder={facts.quantity > 1 ? "Names or a group description" : "Regular victim"}
                />}
              </label>
              <label className="play-death-note">
                Anything else?
                <textarea
                  aria-label="Death context"
                  value={values.text ?? ""}
                  onChange={(e) => update("text", e.target.value)}
                  maxLength={240}
                  placeholder="A detail worth remembering…"
                />
              </label>
            </div>
          )}
          {((!editingDetails && (requested || selected || unfinished)) || scenes.error || resultError) && (
            <section
              ref={payoff}
              className="play-death-payoff"
              aria-label="Death scene result"
              tabIndex={-1}
              aria-busy={scenes.busy}
            >
              {scenes.busy ? (
                <div className="play-death-loading" role="status">
                  <LoaderCircle size={25} className="animate-spin" />
                  <div>
                    <h3>The last thing they saw…</h3>
                    <p>Developing this moment into a story.</p>
                  </div>
                </div>
              ) : selected && !dirty ? (
                <section aria-label="Generated death scene">
                  <div className="play-death-story-heading">
                    <h3>The last thing they saw</h3>
                    {currentTakes.length < 3 && (
                      <button
                        className="play-death-edit play-death-alternate"
                        aria-label={legacyPortrayal ? "Rewrite death" : "Another version"}
                        title={legacyPortrayal ? "Rewrite death" : "Another version"}
                        disabled={scenes.busy || !signature}
                        onClick={generateNext}
                      >
                        <RefreshCw size={16} aria-hidden="true" />
                        <span>{legacyPortrayal ? "Rewrite death" : "Another version"}</span>
                      </button>
                    )}
                    <DeathNarration key={selected.id} scene={selected} filmId={getFilmIdByLocation(selection.location)} />
                  </div>
                  <div className="play-death-prose-scroll" role="region" aria-label="Death scene text" tabIndex={0}>
                  {selected.scene_text
                    .split(/\n\s*\n/)
                    .filter(Boolean)
                    .map((paragraph, index) => (
                      <p key={index} className="play-death-prose">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="play-death-story-tools">
                    {takes.length > 1 && (
                      <div role="group" aria-label="Death scene takes">
                        {takes.map((scene) => (
                          <button
                            key={scene.id}
                            aria-pressed={selected.id === scene.id}
                            onClick={() => setTake(scene.take)}
                          >
                            Version {scene.take + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              ) : (
                <p role="status">
                  {scenes.error ||
                    resultError ||
                    (unfinished
                      ? "This saved scene was cut short. Use Gruesome Death to write it again."
                      : "") ||
                    "Your details are saved. Create a gruesome death when you’re ready."}
                </p>
              )}
              {!scenes.busy && scenes.error && selected && !dirty && (
                <p role="alert">{scenes.error}</p>
              )}
              {!scenes.busy && resultError && selected && !dirty && (
                <p role="alert">{resultError}</p>
              )}
              {!scenes.busy && selected && !dirty && currentTakes.length >= 3 && (
                <p className="play-card-note">
                  Three versions are saved for this death.
                </p>
              )}
            </section>
          )}
          {!scenes.signedIn && (
            <p className="play-card-note">Sign in to generate a gruesome death. You can still record and save details.</p>
          )}
        </div>
        <div className="play-death-footer">
        {message && <p className="play-death-save-error" role="alert">{message}</p>}
        <div className="play-death-actions" data-complete={hasStory}>
          <button onClick={cancel}>Cancel</button>
          <button
            className={hasStory ? "play-gruesome-action" : undefined}
            onClick={() => {
              if (save()) onClose();
            }}
          >
            Save and exit
          </button>
          {!hasStory && <button
            className="play-gruesome-action"
            disabled={scenes.busy || !signature || (!dirty && currentTakes.length >= 3)}
            onClick={generateNext}
          >
            {scenes.busy ? "Writing the death…" : legacyPortrayal && !dirty ? "Rewrite death" : "Gruesome Death"}
          </button>}
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
