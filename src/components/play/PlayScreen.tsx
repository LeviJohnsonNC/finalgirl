import {ABBEY,ABBEY_MODULE} from '../../../supabase/functions/_shared/play/abbeyCatalog';
import {abbeyLoss,abbeyLossNames} from '../../../supabase/functions/_shared/play/abbey';
import {BERITH,BERITH_MAX,BERITH_BOARD,berithFinalHealthStatus} from '@/lib/play/berith';
import { BerithFinalHealthChoices } from './BerithControls';
import { berithArt } from './berithArt';
import { PlayNavigation } from "./PlayNavigation";
import { VOLKAR, VOLKAR_WIN, volkarAttack } from '../../../supabase/functions/_shared/play/volkar';
import {huntArt} from './volkarArt';
import {ultimatePortrait} from './ultimatePortrait';
import { DESTINY_MAX } from '@/lib/play/destiny';
import { RAZORFACE, RAZORFACE_MAX_BLOODLUST, razorfaceState } from '../../../supabase/functions/_shared/play/razorface';
import { BIRDS, BIRDS_MAX_BLOODLUST } from '../../../supabase/functions/_shared/play/birds';
import { PODARCHS, PODARCH_MAX, podarchMinorNames } from '../../../supabase/functions/_shared/play/podarchs';
import { MORT, MORT_MAX_BLOODLUST, MORT_MAX_HEALTH, mortState } from '../../../supabase/functions/_shared/play/mort';
import { MortPowerPicker, MortRevealEntry } from './MortControls';
import { mortEvent } from '@/lib/play/mortRecord';
import { mortPhoto } from './mortArt';
import { WOLFE, WOLFE_MODULE } from '../../../supabase/functions/_shared/play/wolfeCatalog';
import { ampKey, wolfeAmped } from '../../../supabase/functions/_shared/play/wolfe';
import { RATCHET_LADY, RATCHET_MODULE, RATCHET_MAX_BLOODLUST, RATCHET_HEALTH_STORAGE_MAX, SHIELD_OF_MADNESS, ratchetCount } from '../../../supabase/functions/_shared/play/ratchetLady';
import {OrganismRoster} from "./OrganismControls";
import {ORGANISM, ORGANISM_MAX_BLOODLUST} from "@/lib/play/organism";
import {mallUnlocksUltimate} from '@/lib/play/sunnydaze';
import { HunterCoreTracker } from './HunterCoreTracker';
import { hunterState, hunterHasReveal } from '@/lib/play/hunter';
import { hunterArt } from './hunterArt';
import { IntruderRoster } from "./IntruderControls";
import { INTRUDERS } from "@/lib/play/intruders";
import { wolfPortrait } from "./wolfArt";
import { WOODS, WOODS_EVENTS } from "../../../supabase/functions/_shared/play/storybookWoods";
import { evomorphStageArt } from './evomorphArt';
import { poltergeistParent, resolvePoltergeistAction } from '../../../supabase/functions/_shared/play/poltergeist';
import { WOLF } from "@/lib/play/bigBadWolf";
import { KillerCards } from "./KillerCards";
import { illustratedKillerCards } from "./killerPresentation";
import { ModuleArtwork } from './ModuleArtwork';
import { FinalGirlHealthPortrait } from './FinalGirlHealthPortrait';
import { observedFinalGirlMaxHealth } from '@/data/finalGirlReferences';
import { playStartingValues } from "@/lib/play/defaults";
import horror0 from "@/assets/play/states/horror-0.webp";
import horror1 from "@/assets/play/states/horror-1.webp";
import horror2 from "@/assets/play/states/horror-2.webp";
import horror3 from "@/assets/play/states/horror-3.webp";
import horror4 from "@/assets/play/states/horror-4.webp";
import horror5 from "@/assets/play/states/horror-5.webp";
import horror6 from "@/assets/play/states/horror-6.webp";
import horror7 from "@/assets/play/states/horror-7.webp";
import criticalHealth from "@/assets/play/states/critical-health.webp";
import { bloodlustBackground } from "./bloodlustPresentation";
import momentItem from "@/assets/play/moment-item.webp";
import momentLocked from "@/assets/play/states/ultimate-locked.webp";
import momentUnlocked from "@/assets/play/states/ultimate-unlocked.webp";
import momentUsed from "@/assets/play/moment-ultimate-used.webp";
import momentDarkPower from "@/assets/play/roster/moment-dark-power.webp";
import momentFinale from "@/assets/play/roster/moment-finale.webp";
import momentGirlRevived from "@/assets/play/states/girl-return-before.webp";
import momentGirlReturned from "@/assets/play/states/girl-return-after.webp";
import momentKillerRevived from "@/assets/play/states/killer-return-before.webp";
import momentKillerReturned from "@/assets/play/states/killer-return-after.webp";
import momentDarkPowerActive from "@/assets/play/states/dark-power-active.webp";
import momentFinaleActive from "@/assets/play/states/finale-active.webp";
import momentOther from "@/assets/play/moment-other.webp";
import { useActiveImages } from "@/hooks/useActiveImages";
import { LoreInfoModal } from '@/components/LoreInfoModal';
import { usePersonalItem } from '@/contexts/PersonalItemsContext';
import { PlaySearch } from "./PlaySearch";
import { Soundtrack } from "./Soundtrack";
import { activeRescue } from "@/lib/soundtrack/score";
import { PlayHeaderPhoto } from "./PlayHeaderPhoto";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Flag,
  Minus,
  Plus,
  Volume2,
  ChevronDown,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  decrementPlay,
  newPlayEvent,
  summarizePlay,
  PERMANENT_MOMENTS,
  type PlayEvent,
  type PlayDetails,
  type StateField,
  type MomentType,
} from "@/lib/play/events";
import { PlayTimeline } from "./PlayTimeline";
import { SessionOptions } from "@/components/SessionOptions";
import "@/styles/play.css";
import "@/styles/play-finish.css";
import { killerMomentCards, moduleState } from "@/lib/play/modules";
import { selectionItems } from "@/lib/play/catalog";
import { PlaySelect } from "./PlaySelect";
import "@/styles/play-state-art.css";

export interface PlayScreenProps {
  playHidden?: boolean;
  lastRescue?: string;
  volkarFresh?: boolean;
  mortFresh?: boolean;
  killer: string;
  location: string;
  finalGirl: string;
  finalGirlStartingHealth?: number;
  imageUrl: string;
  events: PlayEvent[];
  onEvent: (event: PlayEvent) => boolean;
  playSyncBlocked?: boolean;
  onExit: () => void;
  onFinish: (outcome: "won" | "lost") => void;
  onDiscard?: () => void;
  onNarrate: () => void;
  narrationTransport?: React.ReactNode;
  narrationBusy: boolean;
  narrationPlaying: boolean;
  hasStory: boolean;
  showDeathDetails: boolean;
  onShowDeathDetails: (enabled: boolean) => void;
  deathPanel?: ReactNode;
  onDeath?: (event: PlayEvent) => void;
  drafts: Record<string, PlayDetails>;
  onDraft: (id: string, draft: PlayDetails) => boolean;
  /** Module controls can be added here without changing the core tracker. */
  moduleControls?: ReactNode;
}
const stateLabels: Record<StateField, string> = {
  finalGirlHealth: "Final Girl health",
  killerHealth: "Killer health",
  finalHorrorLevel: "Horror",
  bloodlust: "Bloodlust",
};
const trackerTitles: Record<StateField, string> = {
  finalGirlHealth: 'Health', killerHealth: 'Killer Health', finalHorrorLevel: 'Horror', bloodlust: 'Bloodlust',
};
const orderedStateFields: StateField[] = ["finalGirlHealth", "killerHealth", "bloodlust", "finalHorrorLevel"];
const horrorArtwork = [horror0, horror1, horror2, horror3, horror4, horror5, horror6, horror7];
const stateLimits: Record<StateField, number> = {
  finalGirlHealth: 10,
  killerHealth: 20,
  finalHorrorLevel: 7,
  bloodlust: 99,
};
const moments: Array<{
  type: MomentType;
  title: string;
  prompt: string;
  image: string;
  activeImage?: string;
  subtitle?: string;
}> = [
  {
    type: "item",
    image: momentItem,
    title: "Found a weapon/item",
    prompt: "Which weapon or item?",
  },
  {
    type: "ultimate-unlocked",
    image: momentLocked,
    activeImage: momentUnlocked,
    title: "Ultimate unlocked",
    prompt: "Anything to remember?",
  },
  {
    type: "ultimate-used",
    image: momentUsed,
    title: "Ultimate used",
    prompt: "What did it change?",
  },
  {
    type: "dark-power",
    image: momentDarkPower,
    activeImage: momentDarkPowerActive,
    title: "Dark Power",
    prompt: "Which Dark Power?",
  },
  {
    type: "finale",
    image: momentFinale,
    activeImage: momentFinaleActive,
    title: "Finale",
    prompt: "Which Finale?",
  },
  {
    type: "girl-revived",
    image: momentGirlRevived,
    activeImage: momentGirlReturned,
    title: "Second wind",
    subtitle: "Final Girl returns",
    prompt: "How did she come back?",
  },
  {
    type: "killer-revived",
    image: momentKillerRevived,
    activeImage: momentKillerReturned,
    title: "Back from the dead",
    subtitle: "Killer returns",
    prompt: "What happened when the killer rose?",
  },
  {
    type: "other",
    image: momentOther,
    title: "Other moment",
    prompt: "What happened?",
  },
];
const momentOrder: MomentType[] = ["item", "dark-power", "finale", "ultimate-unlocked", "ultimate-used", "girl-revived", "killer-revived", "other"];
const orderedMoments = momentOrder.map(type => moments.find(choice => choice.type === type)!);
export function PlayScreen(props: PlayScreenProps) {
  const { events, onEvent, killer, location, finalGirl } = props;
  const summary = summarizePlay(events);
  const { item: personalItem } = usePersonalItem(finalGirl);
  const startingValues = playStartingValues(killer, finalGirl);
  const { characterImages, aiEnabled } = useActiveImages();
  const killerImage = characterImages[killer];
  const mort=killer===MORT;
  const mortLatest = mort ? summary.entries.slice(-1)[0] : undefined;
  const mortProgress=mortState(summary.entries,props.mortFresh&&!events.length);
  const mortFinaleArt=mortProgress.reveal?mortPhoto(`${mortProgress.reveal.suspect}-finale`):undefined;
  const hunter=hunterState(moduleState(summary.entries,'hunter'));
  const recordedMoment = (type: MomentType) =>
    summary.entries.find(e => e.kind === "moment" && e.momentType === type);
  const momentActive = (type: MomentType) => PERMANENT_MOMENTS.includes(type) && (
    !!recordedMoment(type) ||
    mort && (type === 'finale' && !!mortProgress.reveal || type === 'dark-power' && !!mortProgress.power) ||
    type === 'ultimate-unlocked' && mallUnlocksUltimate(summary.entries) ||
    killer === 'The Hunter' && hunterHasReveal(hunter, type)
  );
  const killerPortrait = killer===VOLKAR ? huntArt(moduleState(summary.entries,"volkar").hunt ?? (props.volkarFresh && !events.length ? "concealed" : undefined)) : mortFinaleArt ? {src:mortFinaleArt,position:"50% 38%"} : killer === 'The Hunter' && hunter.phase==='mark-x' ? hunterArt('mark-x') : killer === "Evomorph"
    ? evomorphStageArt(moduleState(summary.entries, "evomorph").stage)
    : {
        src: killerImage,
        position: killer === BERITH ? "50% 22%" : killer === "Grimlash" ? "50% 0%" : killer === WOLF && killerImage === wolfPortrait.src ? wolfPortrait.position : undefined,
      };
  const finalGirlMaxHealth = observedFinalGirlMaxHealth(finalGirl, events, props.finalGirlStartingHealth, killer);
  // Legacy sessions can use the catalog to bound new input without backfilling observations.
  const razorface = killer === RAZORFACE ? razorfaceState(summary.entries) : null;
  const destiny = killer === 'Destiny';
  const abbeyEnd=location===ABBEY?abbeyLoss(moduleState(summary.entries,ABBEY_MODULE)):null;
  const berith=killer===BERITH ? moduleState(summary.entries,'berith') : undefined;
  const berithFinalHealth = berith
    ? berithFinalHealthStatus(berith, Boolean(recordedMoment('killer-revived')))
    : undefined;
  const podarchGame = killer === PODARCHS;
  const podarchFields = podarchGame ? moduleState(summary.entries,'podarchs') : {};
  const removableMinors = Object.keys(podarchMinorNames).filter(id=>podarchFields[id] === 'active');
  const [choosingPodarchMinor,setChoosingPodarchMinor] = useState(false);
  const isRatchetLady = killer === RATCHET_LADY;
  const maniacs = isRatchetLady ? moduleState(summary.entries, RATCHET_MODULE).maniacs : undefined;
  const wolfe = location===WOLFE ? moduleState(summary.entries,WOLFE_MODULE) : undefined;
  const resistance = wolfe && wolfeAmped(wolfe) && wolfe[ampKey('resistance')];
  const ratchetShield = ratchetCount(maniacs) && maniacs > 0 &&
    summary.entries.some(event => event.momentType === 'dark-power' && event.killerCard === SHIELD_OF_MADNESS);
  const trackerLimits = { ...stateLimits, ...(berith && {bloodlust:BERITH_MAX}), ...(destiny && {bloodlust:DESTINY_MAX}), ...(killer===VOLKAR && {bloodlust:10}), ...(podarchGame && {bloodlust:PODARCH_MAX}), ...(razorface&&{bloodlust:RAZORFACE_MAX_BLOODLUST}), ...(killer===BIRDS&&{bloodlust:BIRDS_MAX_BLOODLUST}), ...(mort&&{killerHealth:MORT_MAX_HEALTH,bloodlust:MORT_MAX_BLOODLUST}), ...(isRatchetLady && { killerHealth: RATCHET_HEALTH_STORAGE_MAX, bloodlust: RATCHET_MAX_BLOODLUST }), ...(killer===INTRUDERS&&{bloodlust:10}), ...(killer===ORGANISM&&{bloodlust:ORGANISM_MAX_BLOODLUST}), finalGirlHealth: observedFinalGirlMaxHealth(
    finalGirl, events, props.finalGirlStartingHealth ?? startingValues.finalGirlHealth, killer,
  ) ?? stateLimits.finalGirlHealth };
  const [message, setMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const [finishOpen, setFinishOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [mortMoment,setMortMoment]=useState<"finale"|"dark-power"|null>(null);
  const [hunterRevealOpen,setHunterRevealOpen]=useState<"dark-power"|"finale"|null>(null);
  const [berithReturnOpen, setBerithReturnOpen] = useState(false);
  const [momentId, setMomentId] = useState<string | null>(null);
  const [editingState, setEditingState] = useState<StateField | null>(null);
  const [stateValue, setStateValue] = useState("");
  const started = useRef(false);
  const pendingMoments = useRef(new Set<MomentType>());
  useEffect(() => {
    if (summary.tracked || started.current) return;
    started.current = true;
    if (
      !onEvent(newPlayEvent({ kind: "start", saved: 0, killed: 0, round: 1 }))
    ) {
      started.current = false;
      setMessage(
        "Tracking could not be saved. Try a counter again after freeing device storage.",
      );
    }
  }, [summary.tracked, onEvent]);
  const commit = (fields: Omit<PlayEvent, "id" | "at">) => {
    const e = newPlayEvent(fields);
    if (!onEvent(e)) {
      setMessage("This change could not be saved. Please try again.");
      return null;
    }
    setMessage("");
    return e;
  };
  const lastDeath = [...summary.entries]
    .reverse()
    .find((e) => e.kind === "killed");
  const moment = summary.entries.find(
    (e) => e.id === momentId && e.kind === "moment",
  );
  const momentDetail = moment
    ? (props.drafts[moment.id]?.detail ?? moment.detail ?? "")
    : "";
  const momentCard = moment?.killerCard ?? "";
  const hansState = moduleState(summary.entries, "hans");
  const momentCards = moment?.momentType === "dark-power" || moment?.momentType === "finale" ? illustratedKillerCards(killer, moment.momentType) : [];
  const isReveal =
    moment?.momentType === "dark-power" || moment?.momentType === "finale";
  const recordObjectiveFromItem = (command:'join'|'find-floppy') => {
    const request={parent:poltergeistParent(summary.entries),command};
    const changes=resolvePoltergeistAction(request,moduleState(summary.entries,'poltergeist'),summary.entries);
    if(!changes)return;
    if(!onEvent(newPlayEvent({kind:'module',moduleData:{module:'poltergeist',changes},poltergeistAction:request})))setMessage('This change could not be saved. Please try again.');
  };
  const saveMoment = () => {
    if (
      moment &&
      momentDetail.trim() !== (moment.detail ?? "") &&
      !commit({
        kind: "details",
        target: moment.id,
        detail: momentDetail.trim(),
        ...(isReveal && { killerCard: momentCard }),
      })
    )
      return false;
    return true;
  };
  const pickMoment = (choice: (typeof moments)[number]) => {
    if (!saveMoment()) return;
    setHunterRevealOpen(null);
    const isBerithRevival = Boolean(berith && choice.type === 'killer-revived');
    setBerithReturnOpen(isBerithRevival && !berithReturnOpen);
    if (isBerithRevival) {
      setMomentId(null);
      return;
    }
    if(killer===VOLKAR && (choice.type==='dark-power' || choice.type==='finale')) {
      setMomentId(null); setHunterRevealOpen(choice.type); return;
    }
    if (mort && (choice.type==='finale'||choice.type==='dark-power')) {
      setMomentId(null); setMortMoment(mortMoment===choice.type?null:choice.type); return;
    }
    setMortMoment(null);
    const permanent = PERMANENT_MOMENTS.includes(choice.type);
    const existing = permanent && summary.entries.find(e => e.kind === "moment" && e.momentType === choice.type);
    if (existing) {
      if (choice.type === "ultimate-unlocked") return;
      setMomentId(existing.id); setMessage(""); return;
    }
    if(killer==='The Hunter'&&hunterHasReveal(hunter,choice.type)&&(choice.type==='dark-power'||choice.type==='finale')){setMomentId(null);setHunterRevealOpen(choice.type);return;}
    if (permanent && pendingMoments.current.has(choice.type)) return;
    if (permanent) pendingMoments.current.add(choice.type);
    const e = commit({
      kind: "moment",
      momentType: choice.type,
      text: choice.subtitle ? `${choice.title}: ${choice.subtitle}` : choice.title,
      ...(permanent && { permanent: true as const }),
      ...(choice.type==='ultimate-unlocked' && (finalGirl==='Dakota'||finalGirl==='Alois'||finalGirl==='Lindi'||finalGirl==='Rita') && {ultimateFace:finalGirl}),
    });
    if (!e || e.ultimateFace) pendingMoments.current.delete(choice.type);
    if (e) {
      setMomentId(e.id);
      setAnnouncement(`${choice.title} recorded.`);
    }
  };
  const setState = (field: StateField, value: number) => {
    if (
      (!Number.isInteger(value) || value < 0 || (value > trackerLimits[field] && !(killer==='Grimlash' && field==='finalGirlHealth' && value < (summary.finalGirlHealth??0))))
    ) {
      setMessage(`Use a whole number from 0 to ${trackerLimits[field]}.`);
      return;
    }
    const ratchetHealth = isRatchetLady && field === "killerHealth" && value > 99 ? true : undefined;
    if (commit({ kind: "state", field, value, ...(ratchetHealth && { ratchetHealth }) })) setEditingState(null);
  };
  return (
    <div className="play-screen play-workspace">
      <PlayNavigation killer={killer} location={location} openHistory={() => setHistoryOpen(true)} />
      <header className="play-heading">
        <PlayHeaderPhoto src={props.imageUrl} alt={`${finalGirl}'s night at ${location}`} />
        <div>
          <div className="play-character-heading">
            <p className="play-eyebrow">PLAY MODE</p>
            <LoreInfoModal type="finalGirl" name={finalGirl} namedTrigger ultimate={mallUnlocksUltimate(summary.entries)||summary.entries.some(event => event.kind === 'moment' && event.momentType === 'ultimate-unlocked')}/>
          </div>
          <h1>{location}</h1>
        </div>
        <Soundtrack
          killer={killer} location={location} hidden={props.playHidden}
          health={summary.finalGirlHealth} horror={summary.finalHorrorLevel}
          darkPower={momentActive('dark-power')} finale={momentActive('finale')}
          rescueId={props.lastRescue} rescueActive={!!activeRescue(summary, props.lastRescue)}
        />
        <nav aria-label="Session actions">
          <button onClick={props.onExit} aria-label="Read story">
            <ArrowLeft size={16} /> Story
          </button>
          {props.hasStory && (
            <button
              onClick={props.onNarrate}
              aria-busy={props.narrationBusy}
              aria-label={
                (props.narrationPlaying || props.narrationBusy)
                  ? "Stop introduction"
                  : "Narrate introduction"
              }
            >
              <Volume2 size={16} /> {props.narrationBusy ? "Cancel narration" : props.narrationPlaying ? "Stop" : "Narrate"}
            </button>
          )}
          <button
            onClick={() => {
              if (saveMoment()) setFinishOpen(true);
            }}
            aria-label="Finish game"
          >
            <Flag size={16} /> Finish
          </button>
          {props.onDiscard && <SessionOptions onDiscard={props.onDiscard} />}
        </nav>
      </header>
      {props.narrationTransport && <div className="play-narration-transport">{props.narrationTransport}</div>}
      <section className="play-tracking" aria-label="Play controls">
        {choosingPodarchMinor && removableMinors.length > 1 && <div className="module-linked-preview" role="group" aria-label="Choose a Minor to discard for this rescue">
          <p>Save one Victim and discard one Minor Dark Power.</p>
          {removableMinors.map(id => <button key={id} type="button" onClick={()=>{
            if (commit({kind:'saved',quantity:1,moduleData:{module:'podarchs',changes:{[id]:'removed'}}})) setChoosingPodarchMinor(false);
          }}>{podarchMinorNames[id]}</button>)}
          <button onClick={()=>setChoosingPodarchMinor(false)}>Cancel</button>
        </div>}
        <div className="play-counters">
          {(["round", "saved", "killed"] as const).map((counter) => {
            const value =
              summary[counter] ??
              (counter === "round" && !summary.tracked ? 1 : 0);
            const increment =
              counter === "round"
                ? "Next round"
                : counter === "saved"
                  ? "Save one victim"
                  : "Record one victim killed";
            const decrement =
              counter === "round" ? "Previous round" : `Decrease ${counter}`;
            return (
              <div
                key={counter}
                className={`play-count play-count--${counter}`}
              >
                <button
                  className="play-count-add"
                  aria-label={increment}
                  disabled={value >= 999}
                  onClick={() => counter === 'saved' && removableMinors.length > 1 ? setChoosingPodarchMinor(true) :
                    commit(
                      counter === "round"
                        ? { kind: "round" }
                        : {
                            kind: counter,
                            quantity: 1,
                            ...(counter === 'saved' && removableMinors.length === 1 && {moduleData:{module:'podarchs' as const,changes:{[removableMinors[0]]:'removed'}}}),
                            ...(counter === "killed" && {
                              cause: "unspecified" as const,
                            }),
                          },
                    )
                  }
                >
                  <span>
                    {counter === "round"
                      ? "Round"
                      : counter === "saved"
                        ? "Victims saved"
                        : "Victims killed"}
                  </span>
                  <strong>
                    {counter === "round" &&
                    summary.tracked &&
                    summary.round === null
                      ? "?"
                      : value}
                  </strong>
                  <Plus size={20} aria-hidden="true" />
                </button>
                <button
                  className="play-count-minus"
                  aria-label={decrement}
                  disabled={
                    summary[counter] === null ||
                    value <= (counter === "round" ? 1 : 0)
                  }
                  onClick={() => {
                    const correction = decrementPlay(events, counter);
                    if (correction) commit(correction);
                  }}
                >
                  <Minus size={17} aria-hidden="true" />
                </button>
                {counter === "killed" && (
                  <label className="play-death-toggle">
                    <input
                      type="checkbox"
                      checked={props.showDeathDetails}
                      onChange={(e) =>
                        props.onShowDeathDetails(e.target.checked)
                      }
                    />{" "}
                    Death details
                  </label>
                )}
              </div>
            );
          })}
        </div>
        {lastDeath && (
          <div className="play-tracking-tools">
            <button
              aria-label="Latest death scene"
              onClick={() => props.onDeath?.(lastDeath)}
            >
              Latest death details
            </button>
          </div>
        )}
        <p className="sr-only" aria-live="polite">
          Victims saved: {summary.saved ?? 0}. Victims killed:{" "}
          {summary.killed ?? 0}. Round: {summary.round ?? "unrecorded"}.
        </p>
      </section>
      <section
        className="play-panel play-track-more"
        aria-label="Game trackers" data-play-section="trackers" tabIndex={-1}
        data-healthless={destiny || killer === 'Poltergeist' || podarchGame || killer === BIRDS || undefined}
      >
        <h2>Game trackers</h2>
        {killer==='Grimlash'&&summary.finalGirlHealth!==undefined&&finalGirlMaxHealth!==undefined&&summary.finalGirlHealth>finalGirlMaxHealth&&<p role="status" className="grim-health-discrepancy">Recorded Health {summary.finalGirlHealth} exceeds the current maximum {finalGirlMaxHealth}.</p>}
        <div className="play-state-grid">
          {orderedStateFields.filter(field=>field!=='killerHealth'||(!destiny&&killer!=='Poltergeist'&&killer!==BIRDS && !podarchGame)).map((field) => {

            if(field==="killerHealth"&&killer===ORGANISM) return <OrganismRoster key={field} events={events} onEvent={onEvent} />;
            if(field==="killerHealth"&&killer===INTRUDERS) return <IntruderRoster key={field} events={events} onEvent={onEvent} />;
            if(field==='killerHealth'&&killer==='The Hunter'&&['mark-v','countdown'].includes(hunter.phase))return <HunterCoreTracker key={field} events={events} onEvent={onEvent}/>;
            const expelled = field==='killerHealth' && !!berith?.fate;
            const disguised = mort && field==='killerHealth' && !mortProgress.reveal;
            const value = disguised ? undefined : summary[field];
            const health = field === "finalGirlHealth" || field === "killerHealth";
            const critical = health && value !== undefined && value <= 2;
            const horrorLevel = field === "finalHorrorLevel"
              ? value ?? startingValues.finalHorrorLevel
              : undefined;
            const bloodlust = field === "bloodlust" ? bloodlustBackground(killer, value) : undefined;
            return (
              <div key={field} className={`play-state play-state--${field}`} role="group" aria-label={`${trackerTitles[field]} tracker`} data-critical={critical || undefined} data-horror-level={horrorLevel} data-bloodlust-stage={bloodlust ? bloodlust.stage ?? "unknown" : undefined}>
                <div className="play-state-picture" aria-hidden="true">
                {field === 'finalGirlHealth' && <FinalGirlHealthPortrait name={finalGirl}
                  health={value} maximum={finalGirlMaxHealth} original={characterImages[finalGirl]} aiEnabled={aiEnabled} />}
                {field === "killerHealth" && killerPortrait.src && (
                    <img
                      className="play-stat-portrait"
                      alt=""
                      src={killerPortrait.src}
                      style={{objectPosition: killerPortrait.position}}
                      data-evomorph-stage={killer === "Evomorph" ? String(moduleState(summary.entries, "evomorph").stage ?? "unknown") : undefined}
                    />
                  )}
                {horrorLevel !== undefined && (
                  <img
                    className="play-stat-portrait play-stat-art"
                    src={horrorArtwork[horrorLevel] ?? horrorArtwork[startingValues.finalHorrorLevel]}
                    alt=""
                  />
                )}
                {field === "bloodlust" && (
                  <img
                    className="play-stat-portrait play-stat-art"
                    src={bloodlust!.src}
                    alt=""
                  />
                )}
                {critical && field !== 'finalGirlHealth' && <img className="play-critical-art" src={criticalHealth} alt="" />}
                </div>
                <div className="play-state-control-bar">
                  <div className="play-state-caption">
                    <span className="play-state-title">{trackerTitles[field]}</span>
                    {field==='bloodlust' && berith && value!==undefined && BERITH_BOARD[value] && <small>Attack {BERITH_BOARD[value][1]} · Move {BERITH_BOARD[value][2]}</small>}
                    {field === "bloodlust" && killer === VOLKAR && value !== undefined && <small>Attack {volkarAttack(value)}</small>}
                    {value === undefined && <small className="play-state-unknown">{disguised?(mortProgress.known?'Disguised · Health unrevealed':'Disguise unrecorded'):'Not recorded'}</small>}
                    {field === 'killerHealth' && ratchetShield && <small>Shield of Madness · {resistance ? 'Resistance active' : `${maniacs} ${maniacs===1?'Maniac':'Maniacs'}`}</small>}
                    {field === 'killerHealth' && razorface && razorface.result === undefined && value !== undefined && value <= 1 &&
                      <small>{razorface.active === undefined ? 'Final Health protection unrecorded' : razorface.active.length ? 'Final Health protected' : 'Resolve the Final Health token at the table'}</small>}
                    {field==='killerHealth' && berith && value===0 && <small>{expelled?'Berith expelled':'Resolve Final Health in the Killer panel'}</small>}
                    {critical && !(field==='killerHealth' && berith && value===0) && !(field === 'killerHealth' && razorface && razorface.result !== 'defeated' && value === 0) && <small className="play-critical-label">{value === 0 ? "No health remaining" : "Low health"}</small>}
                  </div>
                {disguised ? <span aria-label="Mort’s Health is unrevealed">?</span> : editingState === field ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!/^\d+$/.test(stateValue)) {
                        setMessage("Enter a whole number.");
                        return;
                      }
                      setState(field, Number(stateValue));
                    }}
                  >
                    <input
                      aria-label={`${stateLabels[field]} value`}
                      inputMode="numeric"
                      type="text"
                      value={stateValue}
                      onChange={(e) => setStateValue(e.target.value)}
                      autoFocus
                    />
                    <button type="submit">Set</button>
                    <button type="button" onClick={() => setEditingState(null)}>
                      Cancel
                    </button>
                  </form>
                ) : (
                    <div className="play-state-stepper">
                      <button
                        aria-label={`Decrease ${stateLabels[field]}`}
                        disabled={expelled || value === undefined || value <= 0 || (
                          field === 'killerHealth' && value === 1 && razorface?.result === undefined && Boolean(razorface?.active?.length)
                        ) || (field==="bloodlust"&&(killer===INTRUDERS||killer===ORGANISM||isRatchetLady)&&value>trackerLimits.bloodlust)}
                        onClick={() => value !== undefined && setState(field, killer==='Grimlash'&&field==='finalGirlHealth'?value-1:Math.min(trackerLimits[field],value-1))}
                      >
                        <Minus size={16} />
                      </button>
                      <button
                        disabled={expelled}
                        aria-label={`Set ${stateLabels[field]}`}
                        title={value === undefined ? 'Not recorded — set the current value' : undefined}
                        onClick={() => {
                          setEditingState(field);
                          setStateValue(value === undefined ? '' : String(value));
                        }}
                      >
                        {value ?? '?'}
                      </button>
                      <button
                        aria-label={`Increase ${stateLabels[field]}`}
                        disabled={expelled || value === undefined || value >= trackerLimits[field] && !(mort && (field==='bloodlust'||field==='finalHorrorLevel'))}
                        onClick={() => value !== undefined && (mort && (field==='bloodlust'||field==='finalHorrorLevel') ? commit(mortEvent({kind:'advance',track:field==='bloodlust'?'bloodlust':'horror'},summary.entries)) : setState(field, value + 1))}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                )}
                </div>
              </div>
            );
          })}
        </div>
        {mortLatest && (mortLatest.mortTime || mortLatest.mortTerror || mortLatest.mortTokenPlaced) ? (
          <p className="mort-preview mort-board-cue" role="status">
            {mortLatest.mortTokenPlaced ? "Place the token on the Horror track. " : ""}
            {mortLatest.mortTime ? `Lose ${mortLatest.mortTime} Time. ` : ""}
            {mortLatest.mortTerror ? `Discard ${mortLatest.mortTerror} Terror ${mortLatest.mortTerror===1?'card':'cards'}.` : ""}
          </p>
        ) : null}
      </section>
      {props.deathPanel}
      <p className="sr-only" role="status">{announcement}</p>
      <section className="play-panel play-moments" aria-label="Remember this">
        <h2>
          Remember this <span>The moments that made your night</span>
        </h2>
        <div className="play-moment-choices">
          {orderedMoments.filter(choice=>!(berith && choice.type==="girl-revived" && berith.count===7 && berith.side==="Hellish")&&!(destiny && ['finale','killer-revived'].includes(choice.type))&&!(killer===ORGANISM&&["dark-power","killer-revived"].includes(choice.type))&&(!(podarchGame||killer==='Poltergeist'||killer===BIRDS||killer===INTRUDERS||killer===RAZORFACE)||choice.type!=='killer-revived')&&!(mort&&!mortProgress.reveal&&choice.type==='killer-revived')&&!(killer==='The Hunter'&&['mark-v','countdown'].includes(hunter.phase)&&choice.type==='killer-revived')).map((choice) => {
            const revealed = recordedMoment(choice.type);
            const berithRevival = choice.type === 'killer-revived' && berithFinalHealth !== undefined;
            const active = momentActive(choice.type) || (berithRevival && Boolean(berith?.revived));
            const subtitle = berithRevival
              ? { available: 'Record revival', white: 'White token · No revival', returned: 'Black token spent', expelled: 'Berith expelled' }[berithFinalHealth]
              : choice.subtitle;
            const selectedArt = berithRevival
              ? berithArt('possessed')
              : active && (choice.type === 'dark-power' || choice.type === 'finale')
                ? illustratedKillerCards(killer, choice.type).find(card => card.name === revealed?.killerCard)?.art
                : undefined;
            const ultimate = choice.type === "ultimate-unlocked";
            return <button key={choice.type} aria-label={choice.title}
              aria-description={berithRevival ? subtitle : undefined}
              aria-expanded={berithRevival ? berithReturnOpen && berithFinalHealth === 'available' : undefined}
              disabled={ultimate && active || berithRevival && (props.playSyncBlocked || berithFinalHealth !== 'available')}
              data-recorded={active || undefined} aria-pressed={PERMANENT_MOMENTS.includes(choice.type) ? active : undefined} onClick={() => pickMoment(choice)}>
              {selectedArt ? <ModuleArtwork art={selectedArt} /> : <img src={(ultimate && (active ? ultimatePortrait(finalGirl,aiEnabled) : ['Dakota','Alois','Lindi','Rita'].includes(finalGirl) && characterImages[finalGirl])) || (active ? choice.activeImage ?? choice.image : choice.image)} alt="" loading="lazy" />}
              {(active || ultimate) && <small className="play-moment-seal">{ultimate ? active ? "Unlocked" : "Locked" : choice.type === "dark-power" || choice.type === "finale" ? "Revealed" : "Returned"}</small>}
              <span><strong>{ultimate ? "Ultimate" : choice.title}</strong>{subtitle && <small>{subtitle}</small>}</span>
            </button>;
          })}
        </div>
        {berithReturnOpen && berithFinalHealth === 'available' && (
          <BerithFinalHealthChoices events={events} onEvent={onEvent} blocked={props.playSyncBlocked}
            onClose={() => setBerithReturnOpen(false)} canRevive />
        )}
        {mortMoment==='finale'&&<MortRevealEntry events={events} onEvent={onEvent} onClose={()=>setMortMoment(null)} fresh={props.mortFresh}/>}
        {mortMoment === 'dark-power' && (
          <div className="play-moment-editor">
            <div className="module-reveals">
              <MortPowerPicker events={events} onEvent={onEvent} />
            </div>
          </div>
        )}
        {hunterRevealOpen&&(killer===VOLKAR || hunterHasReveal(hunter,hunterRevealOpen))&&<div className="play-moment-editor"><KillerCards killer={killer} events={events} onEvent={onEvent} typeOnly={hunterRevealOpen}/><button onClick={()=>setHunterRevealOpen(null)}>Record</button></div>}
        {moment && (
          <div className="play-moment-editor">
            {isReveal && <KillerCards killer={killer} events={events} onEvent={onEvent} typeOnly={moment.momentType as "dark-power" | "finale"} />}
            {isReveal && !destiny && !podarchGame && !berith && killer !== VOLKAR && killer !== RAZORFACE && killer !== WOLF && killer !== INTRUDERS && killer !== ORGANISM && killer !== 'The Hunter' && killer !== 'Slayer' && momentCards.length > 0 && (
              <label>
                {moment.momentType === "dark-power"
                  ? "Which Dark Power?"
                  : "Which Finale?"}
                <PlaySelect
                  aria-label={
                    moment.momentType === "dark-power"
                      ? "Dark Power card"
                      : "Finale card"
                  }
                  value={momentCard}
                  onChange={(e) => {
                    const next = e.target.value;
                    if (
                      killer === "Hans" &&
                      moment.momentType === "dark-power" &&
                      next && next === hansState.secondPower
                    ) {
                      setMessage("That power is already recorded as the second Dark Power.");
                      return;
                    }
                    // One immutable detail edit keeps reveal context, Undo and recovery together.
                    commit({
                      kind: "details",
                      target: moment.id,
                      killerCard: next,
                      detail: momentDetail.trim(),
                    });
                  }}
                >
                  <option value="">Not specified</option>
                  {momentCard && !momentCards.some(card => card.name === momentCard) && <option value={momentCard}>{momentCard} (earlier record)</option>}
                  {momentCards.map((card) => (
                    <option key={card.id} value={card.name}>
                      {card.name}
                    </option>
                  ))}
                </PlaySelect>
              </label>
            )}
            {killer === "Hans" && isReveal && hansState.finale === "Dark, Darker, Darkest" && (
              <label>
                Second Dark Power
                <PlaySelect
                  aria-label="Second Dark Power card"
                  value={String(hansState.secondPower ?? "")}
                  onChange={e => commit({
                    kind: "module",
                    moduleData: {module: "hans", changes: {secondPower: e.target.value || null}},
                  })}
                >
                  <option value="">Not specified</option>
                  {killerMomentCards(killer, "dark-power")
                    .filter(card => card.name !== hansState.power)
                    .map(card => <option key={card.id} value={card.name}>{card.name}</option>)}
                </PlaySelect>
              </label>
            )}
            <label>
              {isReveal
                ? "Anything to remember?"
                : (moments.find((c) => c.type === moment.momentType)?.prompt ??
                  "Add detail")}
              {moment.momentType === "item" ? (
                <PlaySearch
                  label="Moment detail"
                  value={momentDetail}
                  options={[...selectionItems({killer,location}).map(item => item.name), ...(personalItem ? [personalItem.name] : [])]}
                  onSearch={(value) =>
                    props.onDraft(moment.id, {
                      ...props.drafts[moment.id],
                      detail: value,
                    })
                  }
                  onChange={(value) =>
                    props.onDraft(moment.id, {
                      ...props.drafts[moment.id],
                      detail: value,
                    })
                  }
                  placeholder="Add an optional detail"
                />
              ) : (
                <input
                  aria-label="Moment detail"
                  value={momentDetail}
                  onChange={(e) =>
                    props.onDraft(moment.id, {
                      ...props.drafts[moment.id],
                      detail: e.target.value,
                    })
                  }
                  onBlur={event => {
                    if (!event.relatedTarget?.closest('.play-navigation, .play-module-rules, [data-play-rules], .play-score')) saveMoment();
                  }}
                  maxLength={240}
                />
              )}
            </label>
            {location === WOODS && moment.momentType === "other" && (
              <button type="button" className="play-text-action" onClick={() => {
                const detail = `Fairy Ring · ${WOODS_EVENTS.find(card => card.id === "fairy-ring")!.effect}`;
                if (moment.detail === detail || commit({kind:"details",target:moment.id,detail})) {
                  setMomentId(null);
                }
              }}>Record Fairy Ring disappearance</button>
            )}
            {killer==='Poltergeist' && moment.momentType==='item' && ['Carolyn','Mr. Floppy'].includes(momentDetail.trim()) && <button type="button" onClick={()=>recordObjectiveFromItem(momentDetail.trim()==='Carolyn'?'join':'find-floppy')}>{momentDetail.trim()==='Carolyn'?'Record Carolyn joining you':'Record Mr. Floppy with you'}</button>}
            <button
              onClick={() => {
                if (saveMoment()) setMomentId(null);
              }}
            >
              Record
            </button>
          </div>
        )}
      </section>
      {props.moduleControls && (
        <section className="play-module-surface" aria-label="Module tracking">
          {props.moduleControls}
        </section>
      )}
      <p role="status" className="play-feedback">
        {message}
      </p>
      <section className="play-panel play-history" data-play-section="history">
        <button
          className="play-history-toggle"
          aria-expanded={historyOpen}
          onClick={() => setHistoryOpen((v) => !v)}
        >
          <span>
            The night so far{" "}
            <small>
              {summary.entries.filter((e) => e.kind !== "start").length}{" "}
              observations
            </small>
          </span>
          <ChevronDown size={20} />
        </button>
        {historyOpen && (
          <PlayTimeline
            events={events}
            limit={100}
            onToggle={(e, undone) =>
              commit({ kind: undone ? "restore" : "undo", target: e.id })
            }
            onDeath={props.onDeath}
            onMoment={(e) => {
              if (saveMoment()) setMomentId(e.id);
            }}
          />
        )}
      </section>
      <Dialog open={finishOpen} onOpenChange={setFinishOpen}>
        <DialogContent
          className="play-finish-modal"
          aria-describedby={undefined}
        >
          <DialogHeader>
            <DialogTitle>{abbeyEnd?abbeyLossNames[abbeyEnd]+' · Lost':'How did the night end?'}</DialogTitle>
          </DialogHeader>
          {berith?.count===0 && <p>A win requires a blessing. Correct an incomplete sheet in the Killer panel.</p>}
          <div className="play-finish">
            <button
              className="play-finish-won"
              disabled={!!abbeyEnd||berith?.count===0 || berith?.fate==='lost'}
              onClick={() => { if (killer === BIRDS || berith) setFinishOpen(false); props.onFinish("won"); }}
            >
              {destiny ? 'Survived Destiny' : killer===VOLKAR && summary.entries.some(e=>e.momentType==='finale' && e.killerCard==='Self-Destruct') ? VOLKAR_WIN : 'Won'}
            </button>
            <button
              className="play-finish-lost"
              onClick={() => { if (killer === BIRDS || berith) setFinishOpen(false); props.onFinish("lost"); }}
            >
              Lost
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
