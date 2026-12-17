import {ABBEY_MODULE,ABBEY_EVENTS} from './abbeyCatalog.ts';
import {type AbbeyAction, validAbbeyAction, abbeyLoss, describeAbbey, resolveAbbey, freshAbbey, abbeyParent, sameAbbeyFields} from './abbey.ts';
import {BERITH,validBerithHistory} from './berith.ts';
import { podarchMinorNames } from './podarchs.ts';
import { PESADILLA_MODULE } from './pesadillaCatalog.ts';
import { describePesadilla, freshPesadilla, pesadillaParent, resolvePesadilla, samePesadillaFields, validPesadillaAction, type PesadillaAction } from './pesadilla.ts';
import { DESTINY_MODULE, canRecordDestiny, destinyFacts, validDestinyEvent, type DestinyAction } from './destiny.ts';
import { MEGABGCON_MODULE } from "./megabgconCatalog.ts";
import { canRecordCon, conDescription, conOutcome, conTrackedFields, conTrackerChanges, megabgconState, validConAction, type ConAction } from "./megabgcon.ts";
import { MORT_MODULE, canRecordMort, describeMort, mortEventKind, mortParent, mortState, mortTrackerChanges, validMortAction, type MortAction } from './mort.ts';
import { WOLFE_MODULE } from './wolfeCatalog.ts';
import { isInitialWolfe, lastWolfeGurneyObservation, resolveWolfe, sameWolfe, validWolfeAction, wolfeCasualties, wolfeParent, wolfePillTrackers, type WolfeAction } from './wolfe.ts';
import { RATCHET_MODULE, RATCHET_HEALTH_STORAGE_MAX, validRatchetAction, resolveRatchetAction, ratchetParent, type RatchetAction } from './ratchetLady.ts';
import { STATION_MODULE, isInitialStation, resolveStationAction, stationParent, stationState, stationSummary, validStationAction, type StationAction } from './station.ts';
import { ORGANISM_MODULE, ORGANISM_MAX_BLOODLUST, initialOrganism, isInitialOrganism, isOrganismCasualty, organismParent, resolveOrganismAction, sameOrganismChanges, validOrganismAction, type OrganismAction } from "./organism.ts";
import { MALL_MODULE, describeMallAction, initialMall, isInitialMall, resolveMallAction, validMallAction, mallParent, mallState, type MallAction } from './sunnydaze.ts';
import { FALCONWOOD_EFFECTS, FALCONWOOD_MODULE, falconwoodParent, falconwoodState, initialFalconwood, missionById, resolveFalconwoodAction, validFalconwoodAction, type FalconwoodAction } from "./falconwood.ts";
import { SLAYER_MODULE, describeSlayerAction, validSlayerSetup, resolveSlayerAction, slayerParent, validSlayerAction, type SlayerAction } from "./slayer.ts";
import { HUNTER_MODULE, describeHunterAction, initialHunter, resolveHunterAction, validHunterAction, hunterParent, hunterState, hunterCountdownReversal, type HunterAction } from './hunter.ts';
import { WINGARD_MODULE } from './wingardCatalog.ts';
import { isInitialWingard, resolveWingardAction, validWingardAction, wingardParent, describeWingardAction, type WingardAction } from './wingardCottage.ts';
import { fitStoryFacts, fitStoryText } from './storyText.ts';
import { storyTransitions } from './storyTransitions.ts';
import { WOODS_MODULE, describeWoodsAction, isInitialWoods, resolveWoodsAction, validWoodsAction, woodsParent, type WoodsAction } from "./storybookWoods.ts";
import { INTRUDER_MODULE, initialIntruders, intruderParent, resolveIntruderAction, sameIntruderChanges, validIntruderAction, type IntruderAction } from "./intruders.ts";
import { wolfPowerMode, type WolfMode } from "./bigBadWolf.ts";
import {resolveMarrekAction,validMarrekAction,isInitialMarrek,marrekParent,type MarrekAction} from './marrekWarehouse.ts';
import {resolveTormentorAction,validTormentorAction,isInitialTormentor,tormentorParent,serializeTormentor,parseTormentor,type TormentorAction} from './tormentor.ts';
import {resolveShadyAction,validShadyAction,isInitialShady,shadyParent,type ShadyAction} from './shadyAcres.ts';
import { resolveGrimlashAction, validGrimlashAction, isInitialGrimlash, grimlashParent, type GrimlashAction } from './grimlash.ts';
import { resolveKonradAction, validKonradAction, validKonradObservation, isInitialKonrad, konradParent, type KonradAction } from './konrad.ts';
import { resolveEvomorphAction, validEvomorphAction, validEvomorphObservation, type EvomorphAction } from './evomorph.ts';
import { validCreechAction, validCreechObservation, type CreechAction } from './creech.ts';
import { RAZORFACE_MODULE, razorfaceEntry, razorfaceLatest, razorfaceLegal } from './razorface.ts';
import { BIRDS_MODULE, birdsLatest, birdsParent, initialBirds, isBirdsTarget, resolveBirdsAction, sameBirdsChanges, validBirdsAction, type BirdsAction } from './birds.ts';
import { validPoltergeistObservation, validPoltergeistAction, type PoltergeistAction } from './poltergeist.ts';
import { validGrovesAction, canLinkGrovesAction, type GrovesAction } from "./groves.ts";
/** Immutable observations, shared by the app and edge runtime. */
import { parseFright } from "./fright.ts";
import {
  moduleState,
  validModuleObservation,
  describeModule,
  moduleStoryBeats,
  moduleItemBeats,
  type ModuleObservation,
  type ModuleSelection,
} from "./modules.ts";
export const DEATH_CAUSES = [
  "unspecified",
  "killer",
  "minion",
  "terror",
  "event",
  "hazard",
  "other",
] as const;
export type DeathCause = (typeof DEATH_CAUSES)[number];
export const STATE_FIELDS = [
  "finalGirlHealth",
  "killerHealth",
  "finalHorrorLevel",
  "bloodlust",
] as const;
export type StateField = (typeof STATE_FIELDS)[number];
export type MomentType =
  | "item"
  | "ultimate-unlocked"
  | "ultimate-used"
  | "escape"
  | "turning-point"
  | "girl-revived"
  | "killer-revived"
  | "dark-power"
  | "finale"
  | "other";
export const PERMANENT_MOMENTS: readonly MomentType[] = ["dark-power", "finale", "ultimate-unlocked", "girl-revived", "killer-revived"];
export const isPermanentMoment = (e: Pick<PlayEvent, "kind" | "momentType">): boolean =>
  e.kind === "moment" && PERMANENT_MOMENTS.includes(e.momentType!);
/** New milestones carry an explicit lock. Legacy undone observations stay undone. */
export const isLockedPlayEvent = (e: PlayEvent): boolean =>
  (isPermanentMoment(e) && e.permanent === true && !e.volkarCard && !e.ultimateFace) ||
  (e.moduleData?.module === BIRDS_MODULE && (!e.birdsAction || e.birdsAction.command === 'review')) ||
  (e.kind==='module' && e.moduleData?.module===ABBEY_MODULE && !e.abbeyAction) ||
  (e.kind === 'module' && e.moduleData?.module === PESADILLA_MODULE && !e.pesadillaAction) ||
  (e.kind === "module" && e.moduleData?.module === FALCONWOOD_MODULE && !e.falconwoodAction) ||
  (e.kind === "module" && e.moduleData?.module === STATION_MODULE && !e.stationAction) ||
  (e.kind === "module" && e.moduleData?.module === WOLFE_MODULE && !e.wolfeAction) ||
  (e.kind === "module" && e.moduleData?.module === RATCHET_MODULE && !e.ratchetAction && e.moduleData.changes.maniacs === 2) ||
  (e.kind === "module" && e.moduleData?.module === ORGANISM_MODULE && !e.organismAction) ||
  (e.kind === "module" && e.moduleData?.module === SLAYER_MODULE && !e.slayerAction) ||
  (e.kind === "module" && e.moduleData?.module === "billy" && e.moduleData.changes.powerSourcesReady === true);
export type PlayKind =
  | "start"
  | "saved"
  | "killed"
  | "round"
  | "adjust"
  | "state"
  | "moment"
  | "module"
  | "details"
  | "death-count"
  | "reduce"
  | "undo"
  | "restore";
export interface PlayDetails {
  text?: string;
  room?: string;
  cause?: DeathCause;
  victim?: string;
  mechanism?: string;
  terrorCard?: string;
  eventCard?: string;
  attacker?: string;
  detail?: string;
  killerCard?: string;
}
export interface PlayEvent extends PlayDetails {
  mortAction?: MortAction;
  mortReference?: true;
  mallAction?: MallAction;
  mallReference?: true;
  falconwoodAction?: FalconwoodAction;
  falconwoodReference?: true;
  slayerAction?: SlayerAction;
  slayerReference?: true;
  hunterAction?: HunterAction;
  hunterReference?: true;
  stationAction?: StationAction;
  stationReference?: true;
  megabgconAction?: ConAction;
  megabgconReference?: true;
  wolfeAction?: WolfeAction;
  wolfeReference?: true;
  ratchetAction?: RatchetAction;
  ratchetHealth?: true;
  ratchetReference?: true;
  organismAction?: OrganismAction;
  organismReference?: true;
  intruderAction?: IntruderAction;
  intruderReference?: true;
  woodsAction?: WoodsAction;
  marrekAction?: MarrekAction;
  wingardAction?: WingardAction;
  wingardReference?: true;
  shadyAction?: ShadyAction;
  tormentorAction?: TormentorAction;
  grimlashAction?: GrimlashAction;
  grovesReference?: true;
  /** One explicit location action can also update selected Inkanyamba. */
  grovesAction?: GrovesAction;
  evomorphAction?: EvomorphAction;
  konradAction?: KonradAction;
  creechAction?: CreechAction;
  poltergeistAction?: PoltergeistAction;
  destinyAction?: DestinyAction;
  birdsAction?: BirdsAction;
  ultimateFace?: 'Dakota' | 'Alois' | 'Lindi' | 'Rita';
  volkarCard?: true;
  linkedModule?: ModuleObservation;
  /** Provenance for newly recorded Inkanyamba card facts; legacy death hashes stay unchanged. */
  inkanyambaReference?: true;
  /** Marks new Wolf deaths whose facts include the Wolf state at the event. */
  wolfReference?: true;
  /** New Woods deaths freeze the surrounding module state at the raw log prefix. */
  woodsReference?: true;
  permanent?: true;
  id: string;
  at: number;
  kind: PlayKind;
  abbeyAction?: AbbeyAction;
  pesadillaAction?: PesadillaAction;
  quantity?: number;
  delta?: number;
  saved?: number;
  killed?: number;
  round?: number | null;
  field?: StateField;
  value?: number | null;
  target?: string;
  momentType?: MomentType;
  moduleData?: ModuleObservation;
}
export interface PlaySummary {
  tracked: boolean;
  saved: number | null;
  killed: number | null;
  round: number | null;
  finalGirlHealth?: number;
  killerHealth?: number;
  /** Module observations can establish Health without enabling an optional tracker. */
  killerHealthTracking?: boolean;
  finalHorrorLevel?: number;
  bloodlust?: number;
  entries: Array<PlayEvent & { currentRound: number | null; wolfPowerMode?: WolfMode; originalFinaleName?: string; intruderFinale?: string; intruderPower?: string; mortTokenPlaced?: boolean; mortTime?: number; mortTerror?: number }>;
  inactive: Set<string>;
}
const uuid =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const integer = (n: unknown, max = 999) =>
  typeof n === "number" && Number.isSafeInteger(n) && n >= 0 && n <= max;
export const DETAIL_FIELDS = [
  "text",
  "room",
  "cause",
  "victim",
  "mechanism",
  "terrorCard",
  "eventCard",
  "attacker",
  "detail",
  "killerCard",
] as const;
export function validPlayDetails(input: unknown): input is PlayDetails {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const e = input as PlayDetails;
  return DETAIL_FIELDS.every(
    (field) =>
      e[field] === undefined ||
      (field === "cause"
        ? DEATH_CAUSES.includes(e.cause!)
        : typeof e[field] === "string" && e[field]!.length <= 240),
  );
}
export function isPlayEvent(input: unknown): input is PlayEvent {
  if (!validPlayDetails(input)) return false;
  const e = input as PlayEvent;
  if (e.linkedModule?.module === ABBEY_MODULE) return false;
  if (e.abbeyAction !== undefined || e.moduleData?.module===ABBEY_MODULE) {
    if(e.kind!=='module'||e.moduleData?.module!==ABBEY_MODULE||!validModuleObservation(e.moduleData))return false;
    if(e.abbeyAction===undefined ? e.moduleData.changes.initialized!==true : !validAbbeyAction(e.abbeyAction))return false;
  }
  if (e.pesadillaAction !== undefined || e.moduleData?.module === PESADILLA_MODULE) {
    if (e.moduleData?.module !== PESADILLA_MODULE || !validModuleObservation(e.moduleData)) return false;
    const action = e.pesadillaAction;
    if (!action) {
      if (e.kind !== 'module' || e.moduleData.changes.initialized !== true) return false;
    } else {
      if (!validPesadillaAction(action)) return false;
      if (action.command === 'evacuate' && action.count) {
        if (e.kind !== 'saved' || e.quantity !== action.count) return false;
      } else if (e.kind !== 'module') return false;
    }
  }
  if(e.ultimateFace!==undefined && (!['Dakota','Alois','Lindi','Rita'].includes(e.ultimateFace) || e.kind!=='moment' || e.momentType!=='ultimate-unlocked')) return false;
  if(e.linkedModule?.module==='berith' || e.moduleData?.module==='berith' && (e.kind!=='module'||!validModuleObservation(e.moduleData)))return false;
  if(e.volkarCard!==undefined && (e.volkarCard!==true || !(e.kind==='details' && typeof e.killerCard==='string' || e.kind==='moment' && ['dark-power','finale'].includes(e.momentType??'')))) return false;
  if(e.moduleData?.module==='volkar' && (e.kind!=='module' || !validModuleObservation(e.moduleData) || Object.keys(e.moduleData.changes).length!==1)) return false;
  if(e.moduleData?.module==='volkar' && 'countdown' in e.moduleData.changes && (!e.target || !uuid.test(e.target))) return false;
  if (e.destinyAction !== undefined || e.moduleData?.module === DESTINY_MODULE) {
    if (!validModuleObservation(e.moduleData) || !validDestinyEvent(e)) return false;
  }
  if (e.moduleData?.module === 'podarchs') {
    if (!validModuleObservation(e.moduleData)) return false;
    const changes = Object.entries(e.moduleData.changes);
    if (changes.length !== 1 || (e.kind !== 'module' && !(e.kind === 'saved' && e.quantity === 1 && Object.prototype.hasOwnProperty.call(podarchMinorNames, changes[0][0]) && changes[0][1] === 'removed'))) return false;
  }
  if(e.mallReference!==undefined&&(e.kind!=='killed'||e.mallReference!==true))return false;
  if(e.mallAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!==MALL_MODULE||!validMallAction(e.mallAction)))return false;
  if(e.moduleData?.module===MALL_MODULE&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.mallAction&&!isInitialMall(e.moduleData.changes))))return false;
  if (e.falconwoodReference !== undefined && (e.kind !== "killed" || e.falconwoodReference !== true)) return false;
  if (e.falconwoodAction !== undefined && (e.kind !== "module" || e.moduleData?.module !== FALCONWOOD_MODULE || !validFalconwoodAction(e.falconwoodAction))) return false;
  if (e.moduleData?.module === FALCONWOOD_MODULE && (e.kind !== "module" || !validModuleObservation(e.moduleData))) return false;
  if (e.slayerReference !== undefined && (e.kind !== "killed" || e.slayerReference !== true)) return false;
  if (e.slayerAction !== undefined && (e.kind !== "module" || e.moduleData?.module !== SLAYER_MODULE || !validSlayerAction(e.slayerAction))) return false;
  if (e.moduleData?.module === SLAYER_MODULE && (e.kind !== "module" || !validModuleObservation(e.moduleData) || (!e.slayerAction && !validSlayerSetup(e.moduleData.changes.snapshot)))) return false;
  if (e.hunterReference !== undefined && (e.kind!=='killed'||e.hunterReference!==true))return false;
  if(e.hunterAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!==HUNTER_MODULE||!validHunterAction(e.hunterAction)))return false;
  if(e.moduleData?.module===HUNTER_MODULE&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.hunterAction&&e.moduleData.changes.snapshot!==initialHunter().snapshot)))return false;
  if (e.stationReference !== undefined && (e.kind !== 'killed' || e.stationReference !== true)) return false;
  if (e.stationAction !== undefined && (e.kind !== 'module' || e.moduleData?.module !== STATION_MODULE || !validStationAction(e.stationAction))) return false;
  if (e.moduleData?.module === STATION_MODULE && (e.kind !== 'module' || !validModuleObservation(e.moduleData) ||
      (!e.stationAction && !isInitialStation(e.moduleData.changes)))) return false;
  if (e.organismReference!==undefined&&(e.kind!=="killed"||e.organismReference!==true)) return false;
  if (e.organismAction!==undefined && (e.moduleData?.module!==ORGANISM_MODULE || !validOrganismAction(e.organismAction) ||
    (isOrganismCasualty(e.organismAction) ? e.kind!=="killed"||e.quantity!==1 : e.kind!=="module"))) return false;
  if (e.moduleData?.module===ORGANISM_MODULE && (!validModuleObservation(e.moduleData) ||
    (!e.organismAction && (e.kind!=="module" || !isInitialOrganism(e.moduleData.changes))))) return false;
  if (e.mortReference !== undefined && (e.mortReference !== true || e.kind !== 'killed')) return false;
  if (e.mortAction !== undefined && (e.moduleData?.module !== MORT_MODULE || !validMortAction(e.mortAction))) return false;
  if (e.moduleData?.module === MORT_MODULE) {
    if (!validModuleObservation(e.moduleData)) return false;
    if (e.mortAction) {
      if (e.moduleData.changes.recorded !== true || e.kind !== mortEventKind(e.mortAction) || (e.kind !== 'module' && e.quantity !== 1)) return false;
    } else if (e.kind !== 'module' || e.moduleData.changes.initialized !== true) return false;
  }
  if (e.intruderReference !== undefined && (e.kind !== 'killed' || e.intruderReference !== true)) return false;
  if (e.intruderAction !== undefined && (e.kind !== 'module' || e.moduleData?.module !== INTRUDER_MODULE || !validIntruderAction(e.intruderAction))) return false;
  if (e.moduleData?.module === INTRUDER_MODULE &&
      (e.kind !== 'module' || !validModuleObservation(e.moduleData) ||
       (!e.intruderAction && !sameIntruderChanges(e.moduleData.changes, initialIntruders())))) return false;
  if (e.woodsAction !== undefined && (e.kind !== "module" || e.moduleData?.module !== WOODS_MODULE || !validWoodsAction(e.woodsAction))) return false;
  if (e.moduleData?.module === WOODS_MODULE && (e.kind !== "module" || !validModuleObservation(e.moduleData) || (!e.woodsAction && !isInitialWoods(e.moduleData.changes)))) return false;
  if(e.wingardReference!==undefined && (e.kind!=='killed' || e.wingardReference!==true))return false;
  if(e.wingardAction!==undefined && (e.kind!=='module' || e.moduleData?.module!==WINGARD_MODULE || !validWingardAction(e.wingardAction)))return false;
  if(e.moduleData?.module===WINGARD_MODULE && (e.kind!=='module' || !validModuleObservation(e.moduleData) || (!e.wingardAction && !isInitialWingard(e.moduleData.changes))))return false;
  if(e.marrekAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!=='marrek'||!validMarrekAction(e.marrekAction)))return false;
  if (e.woodsReference !== undefined && (e.kind !== "killed" || e.woodsReference !== true)) return false;
  if (e.moduleData?.module === "big-bad-wolf" && e.kind !== "module") return false;
  if(e.moduleData?.module==='marrek'&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.marrekAction&&!isInitialMarrek(e.moduleData.changes))))return false;
  if(e.tormentorAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!=='tormentor'||!validTormentorAction(e.tormentorAction)))return false;
  if(e.moduleData?.module==='tormentor'&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.tormentorAction&&!isInitialTormentor(e.moduleData.changes))))return false;
  if(e.shadyAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!=='shady-acres'||!validShadyAction(e.shadyAction)))return false;
  if(e.moduleData?.module==='shady-acres'&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.shadyAction&&!isInitialShady(e.moduleData.changes))))return false;
  if(e.grimlashAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!=='grimlash'||!validGrimlashAction(e.grimlashAction)))return false;
  if(e.moduleData?.module==='grimlash'&&(e.kind!=='module'||!validModuleObservation(e.moduleData)||(!e.grimlashAction&&!isInitialGrimlash(e.moduleData.changes))))return false;
  if(e.konradAction!==undefined&&(e.kind!=="module"||e.moduleData?.module!=="konrad"||!validKonradAction(e.konradAction)))return false;
  if(e.moduleData?.module==="konrad"&&(e.kind!=="module"||!validKonradObservation(e.konradAction,e.moduleData.changes)))return false;
  if(e.evomorphAction!==undefined&&(e.kind!=='module'||e.moduleData?.module!=='evomorph'||!validEvomorphAction(e.evomorphAction)))return false;
  if(e.moduleData?.module==='evomorph'&&(e.kind!=='module'||!validEvomorphObservation(e.evomorphAction,e.moduleData.changes)))return false;
  if (e.linkedModule?.module === RAZORFACE_MODULE ||
      e.moduleData?.module === RAZORFACE_MODULE && (e.kind !== 'module' || !validModuleObservation(e.moduleData))) return false;
  if (e.birdsAction !== undefined || e.moduleData?.module === BIRDS_MODULE) {
    if (e.moduleData?.module !== BIRDS_MODULE || !validModuleObservation(e.moduleData)) return false;
    if (e.birdsAction === undefined) {
      const {required} = e.moduleData.changes;
      if (e.kind !== 'module' || !isBirdsTarget(required) || !sameBirdsChanges(e.moduleData.changes, initialBirds(required))) return false;
    } else if (!validBirdsAction(e.birdsAction) ||
      (e.birdsAction.command === 'save' ? e.kind !== 'saved' || e.quantity !== 1 : e.kind !== 'module')) return false;
  }
  if(e.moduleData?.module==='poltergeist' && (!validModuleObservation(e.moduleData)||!validPoltergeistObservation(e.poltergeistAction,e.moduleData.changes)))return false;
  if(e.poltergeistAction!==undefined && (e.kind!=='module'||e.moduleData?.module!=='poltergeist'||!validPoltergeistAction(e.poltergeistAction)))return false;
  if (e.grovesReference !== undefined && (e.grovesReference !== true || e.kind !== "moment" || e.momentType !== "finale")) return false;
  if (e.grovesAction !== undefined && (e.kind !== "module" || e.moduleData?.module !== "groves" || !validGrovesAction(e.grovesAction))) return false;
  if(e.creechAction!==undefined && (e.kind!=='module'||e.moduleData?.module!=='creech'||!validCreechAction(e.creechAction)))return false;
  if(e.moduleData?.module==='creech'&&(!validModuleObservation(e.moduleData)||!validCreechObservation(e.creechAction,e.moduleData.changes)))return false;
  const creechRescue=e.creechAction?.kind==='helicopter'&&e.creechAction.carolyn===true;
  if(creechRescue && (!e.linkedModule||e.linkedModule.module!=='poltergeist'||JSON.stringify(e.linkedModule.changes)!==JSON.stringify({carolyn:'rescued'})))return false;
  if(e.linkedModule!==undefined) {
    if(!validModuleObservation(e.linkedModule))return false;
    const grovesLink=e.kind==='module'&&e.moduleData?.module==='groves'&&e.grovesAction&&canLinkGrovesAction(e.grovesAction)&&e.linkedModule.module==='inkanyamba'&&Object.keys(e.linkedModule.changes).join()==='wrath';
    if(!grovesLink&&!creechRescue)return false;
  }
  if (e.inkanyambaReference !== undefined && (e.inkanyambaReference !== true || e.kind !== "moment" || !["dark-power", "finale"].includes(e.momentType!))) return false;
  if (e.wolfReference !== undefined && (e.wolfReference !== true || e.kind !== "killed")) return false;
  if (e.megabgconReference !== undefined && (e.megabgconReference !== true || e.kind !== "killed")) return false;
  if (e.megabgconAction !== undefined || e.moduleData?.module === MEGABGCON_MODULE) {
    if (e.moduleData?.module !== MEGABGCON_MODULE || !validModuleObservation(e.moduleData) || !validConAction(e.megabgconAction)) return false;
    const outcome = conOutcome(e.megabgconAction);
    if (outcome ? e.kind !== outcome.kind || e.quantity !== 1 || e.eventCard !== outcome.eventCard ||
        (e.kind === "killed" && (!e.megabgconReference || e.cause !== "event")) : e.kind !== "module") return false;
  }
  if (e.wolfeReference !== undefined && (e.wolfeReference !== true || e.kind !== 'killed')) return false;
  if (e.wolfeAction !== undefined && (e.moduleData?.module !== WOLFE_MODULE || !validWolfeAction(e.wolfeAction))) return false;
  if (e.moduleData?.module === WOLFE_MODULE) {
    if (!validModuleObservation(e.moduleData)) return false;
    const casualties = wolfeCasualties(e.wolfeAction);
    if (casualties ? e.kind !== 'killed' || e.quantity !== casualties || !e.wolfeReference || e.cause!=='event' || e.eventCard!=='Hospital Gurney' : e.kind !== 'module') return false;
    if (!e.wolfeAction && !isInitialWolfe(e.moduleData.changes)) return false;
  }
  if (e.moduleData?.module === RATCHET_MODULE && (e.kind !== 'module' || !validModuleObservation(e.moduleData))) return false;
  if (e.ratchetAction !== undefined && (!validRatchetAction(e.ratchetAction) || e.kind !== 'module' || e.moduleData?.module !== RATCHET_MODULE)) return false;
  if (e.ratchetHealth !== undefined && (e.ratchetHealth !== true || e.kind !== 'state' || e.field !== 'killerHealth' || !integer(e.value, RATCHET_HEALTH_STORAGE_MAX) || e.value! <= 99)) return false;
  if (e.ratchetReference !== undefined && (e.ratchetReference !== true || e.kind !== 'killed')) return false;
  if (e.permanent !== undefined && (e.permanent !== true || !isPermanentMoment(e))) return false;
  if (!uuid.test(e.id) || !integer(e.at, Number.MAX_SAFE_INTEGER)) return false;
  if (
    e.momentType !== undefined &&
    ![
      "item",
      "ultimate-unlocked",
      "ultimate-used",
      "escape",
      "turning-point",
      "girl-revived",
      "killer-revived",
      "dark-power",
      "finale",
      "other",
    ].includes(e.momentType)
  )
    return false;
  switch (e.kind) {
    case "start":
    case "adjust":
      return (
        integer(e.saved) &&
        integer(e.killed) &&
        (e.round === null || (integer(e.round) && e.round! >= 1))
      );
    case "saved":
    case "killed":
      return integer(e.quantity, 50) && e.quantity! >= 1;
    case "round":
      return true;
    case "state":
      return (
        STATE_FIELDS.includes(e.field!) &&
        (e.value === null ||
          (integer(e.value, e.ratchetHealth ? RATCHET_HEALTH_STORAGE_MAX : 99) &&
            (e.field !== "finalHorrorLevel" ||
              (e.value! >= 0 && e.value! <= 7))))
      );
    case "moment":
      return typeof e.text === "string" && e.text.trim().length > 0;
    case "module":
      return validModuleObservation(e.moduleData);
    case "death-count":
      return (e.delta === 1 || e.delta === -1) && typeof e.target === "string" && uuid.test(e.target);
    case "details":
    case "reduce":
    case "undo":
    case "restore":
      return typeof e.target === "string" && uuid.test(e.target);
    default:
      return false;
  }
}
export function validPlayLog(log: unknown): log is PlayEvent[] {
  return (
    Array.isArray(log) &&
    log.length <= 1000 &&
    log.every(isPlayEvent) &&
    validConHistory(log) && validMortHistory(log) && validWolfeHistory(log) && validRatchetHistory(log) && validStationHistory(log) && validFalconwoodHistory(log) && validMallHistory(log) && validSlayerHistory(log) && validHunterHistory(log) && validOrganismHistory(log) && validIntruderHistory(log) && validWoodsHistory(log) && validWingardHistory(log) && validMarrekHistory(log) && validTormentorHistory(log) && validEvomorphHistory(log) && validKonradHistory(log) && validGrimlashHistory(log) && validShadyHistory(log) &&
    validBerithHistory(log) && validAbbeyHistory(log) && validPesadillaHistory(log) && validDestinyHistory(log) && validBirdsHistory(log) && validRazorfaceHistory(log) && new Set(log.map((e) => e.id)).size === log.length
  );
}
export function canUndoAbbey(log: readonly PlayEvent[], event: PlayEvent, restore = false) {
  const action = event.abbeyAction;
  if (!action) return false;
  const summary = summarizePlay(log);
  return restore
    ? summary.inactive.has(event.id) && abbeyParent(summary.entries) === action.parent
    : !summary.inactive.has(event.id) && abbeyParent(summary.entries) === event.id;
}

function validAbbeyHistory(log: readonly PlayEvent[]) {
  const observations = new Map<string, PlayEvent>();
  return log.every((event, index) => {
    if (event.moduleData?.module === ABBEY_MODULE) {
      const a = event.abbeyAction;
      const {entries,finalHorrorLevel} = summarizePlay(log.slice(0,index));
      const changes = a && resolveAbbey(a, moduleState(entries, ABBEY_MODULE), finalHorrorLevel);
      if (a?.command !== 'review' && !entries.some(e => e.kind === 'start')) return false;
      if (a && (a.parent !== abbeyParent(entries) || !changes || !sameAbbeyFields(changes,event.moduleData.changes))) return false;
      if (!a && (observations.size || ![null,...ABBEY_EVENTS.map(c=>c.name)].some(name=>sameAbbeyFields(freshAbbey(null,name),event.moduleData!.changes)))) return false;
      observations.set(event.id,event);
    }
    const target = event.target && observations.get(event.target);
    if (target && (event.kind === 'undo' || event.kind === 'restore')) return canUndoAbbey(log.slice(0,index),target,event.kind==='restore');
    return true;
  });
}

export function canUndoPesadilla(log: readonly PlayEvent[], event: PlayEvent, restore = false) {
  const action = event.pesadillaAction;
  if (!action) return false;
  const summary = summarizePlay(log);
  return restore
    ? summary.inactive.has(event.id) && pesadillaParent(summary.entries) === action.parent
    : !summary.inactive.has(event.id) && pesadillaParent(summary.entries) === event.id;
}

function validPesadillaHistory(log: readonly PlayEvent[]) {
  const observations = new Map<string, PlayEvent>();
  return log.every((event, index) => {
    if (event.moduleData?.module === PESADILLA_MODULE) {
      const a = event.pesadillaAction;
      const entries = summarizePlay(log.slice(0,index)).entries;
      const changes = a && resolvePesadilla(a, moduleState(entries, PESADILLA_MODULE));
      if (a && (a.parent !== pesadillaParent(entries) || !changes || !samePesadillaFields(changes,event.moduleData.changes))) return false;
      if (!a && (observations.size || ![null,'Piranhas!','Heavy Rains','Get to the Choppa!','Cursed Temple','Twitchy Soldiers','Sgt. Weathers','Archeologist','Rebel Leader'].some(name=>samePesadillaFields(freshPesadilla(null,name),event.moduleData!.changes)))) return false;
      observations.set(event.id,event);
    }
    const target = event.target && observations.get(event.target);
    if (target && (event.kind === 'undo' || event.kind === 'restore')) return canUndoPesadilla(log.slice(0,index),target,event.kind==='restore');
    return true;
  });
}

export function canUndoRazorface(log: readonly PlayEvent[], target: string, restore = false) {
  const original = log.find(entry => entry.id === target);
  const action = original && razorfaceEntry(original);
  if (!action) return true;
  const summary = summarizePlay(log);
  if (restore) return summary.inactive.has(target) && razorfaceLegal(action, summary.entries, summary.killerHealth);
  return razorfaceLatest(summary.entries)?.id === target;
}

function validRazorfaceHistory(log: readonly PlayEvent[]) {
  const ids = new Set(log.filter(event => event.moduleData?.module === RAZORFACE_MODULE).map(event => event.id));
  if (!ids.size) return true;
  return log.every((event, index) => {
    if (event.target && ids.has(event.target)) {
      if (event.kind === 'undo' || event.kind === 'restore')
        return canUndoRazorface(log.slice(0, index), event.target, event.kind === 'restore');
      return false;
    }
    const action = razorfaceEntry(event);
    if (!action) return true;
    const summary = summarizePlay(log.slice(0, index));
    return (summary.tracked || action.kind === 'token') && razorfaceLegal(action, summary.entries, summary.killerHealth);
  });
}

export function canUndoDestiny(log:readonly PlayEvent[],target:string,restore=false) {
  const index=log.findIndex(e=>e.id===target);
  const original=log[index];
  if(!original?.destinyAction) return true;
  const {entries,inactive}=summarizePlay(log);
  if(inactive.has(target)!==restore) return false;
  const keys=Object.keys(original.moduleData!.changes);
  if(log.slice(index+1).some(e=>!inactive.has(e.id) && (
    (e.kind==='adjust' && original.kind!=='module') ||
    (e.destinyAction && keys.some(key=>key in e.moduleData!.changes))
  ))) return false;
  return !restore || canRecordDestiny(original.destinyAction,moduleState(entries,DESTINY_MODULE),entries);
}

function validDestinyHistory(log:readonly PlayEvent[]) {
  const records=new Map(log.filter(e=>e.destinyAction).map(e=>[e.id,e]));
  if(!records.size) return true;
  return log.every((e,i)=>{
    const original=e.target && records.get(e.target);
    if(original) {
      if(e.kind==='undo'||e.kind==='restore') return canUndoDestiny(log.slice(0,i),original.id,e.kind==='restore');
      if(e.kind==='details') return original.kind==='killed' && e.victim===original.victim;
      return false;
    }
    if(!e.destinyAction) return true;
    const {entries,tracked}=summarizePlay(log.slice(0,i));
    return tracked && canRecordDestiny(e.destinyAction,moduleState(entries,DESTINY_MODULE),entries);
  });
}

export function canUndoBirds(log: readonly PlayEvent[], target: string, restore = false) {
  const original = log.find(e => e.id === target);
  if (original?.moduleData?.module !== BIRDS_MODULE) return true;
  const action = original.birdsAction;
  if (!action || action.command === 'review') return false;
  const summary = summarizePlay(log);
  if (action.command === 'save' && log.slice(log.indexOf(original)+1)
      .some(e=>e.kind === 'adjust' && !summary.inactive.has(e.id))) return false;
  return restore
    ? summary.inactive.has(target) && birdsParent(summary.entries, action.command) === action.parent &&
      Boolean(resolveBirdsAction(action, summary.entries))
    : birdsLatest(summary.entries, action.command)?.id === target;
}

function validBirdsHistory(log: readonly PlayEvent[]) {
  const observations = new Set(log.filter(e => e.moduleData?.module === BIRDS_MODULE).map(e => e.id));
  if (!observations.size) return true;
  let seeded = false;
  return log.every((event, index) => {
    if (event.target && observations.has(event.target)) {
      if (event.kind === 'undo' || event.kind === 'restore') return canUndoBirds(log.slice(0, index), event.target, event.kind === 'restore');
      if (event.kind === 'reduce' || event.kind === 'death-count') return false;
    }
    if (event.moduleData?.module !== BIRDS_MODULE) return true;
    if (!event.birdsAction) {
      if (seeded || log.slice(0,index).some(e => e.birdsAction && e.birdsAction.command !== 'review')) return false;
      seeded = true;
      return true;
    }
    const {entries, tracked} = summarizePlay(log.slice(0, index));
    if (event.birdsAction.command === 'review' && (event.birdsAction.review.reason === 'abbey-loss') !== !!abbeyLoss(moduleState(entries, ABBEY_MODULE))) return false;
    const changes = resolveBirdsAction(event.birdsAction, entries);
    return Boolean((tracked || event.birdsAction.command === 'review') && changes && sameBirdsChanges(changes, event.moduleData.changes));
  });
}

export function canUndoCon(log: readonly PlayEvent[], target: string, restore = false) {
  const index = log.findIndex(e => e.id === target);
  const action = log[index]?.megabgconAction;
  if (!action) return true;
  const summary = summarizePlay(log);
  const fields = conTrackedFields(action);
  if (log.slice(index + 1).some(e => !summary.inactive.has(e.id) && (
    e.kind === "state" && e.field && fields.has(e.field) ||
    !!e.mortAction && fields.size > 0 ||
    e.kind === "adjust" && !!conOutcome(action)
  ))) return false;
  return restore
    ? summary.inactive.has(target) && canRecordCon(action, summary, true)
    : megabgconState(summary.entries).previous === target;
}

function validConHistory(log: readonly PlayEvent[]) {
  const observed = new Set(log.filter(e => e.megabgconAction).map(e => e.id));
  if (!observed.size) return true;
  return log.every((e, index) => {
    if (e.target && observed.has(e.target)) {
      if (e.kind === "death-count" || e.kind === "reduce") return false;
      if (e.kind === "undo" || e.kind === "restore") return canUndoCon(log.slice(0, index), e.target, e.kind === "restore");
    }
    return !e.megabgconAction || canRecordCon(e.megabgconAction, summarizePlay(log.slice(0, index)), true);
  });
}

export function canUndoMort(log:readonly PlayEvent[], target:string, restore=false) {
  const index = log.findIndex(event=>event.id===target);
  const event = log[index];
  if (event?.moduleData?.module!==MORT_MODULE) return true;
  if (!event.mortAction) return false;
  const summary = summarizePlay(log);
  const related = new Set<StateField>();
  if (event.mortAction.kind==='reveal') related.add('killerHealth');
  if (event.mortAction.kind==='reveal' || event.mortAction.kind==='clue') related.add('finalGirlHealth');
  if (event.mortAction.kind==='reveal' || event.mortAction.kind==='advance' || event.mortAction.kind==='informant') {
    related.add('bloodlust'); related.add('finalHorrorLevel');
  }
  if (log.slice(index+1).some(e=>e.kind==='state' && related.has(e.field!) && !summary.inactive.has(e.id))) return false;
  return restore ? summary.inactive.has(target) && canRecordMort(event.mortAction,mortState(summary.entries),summary.entries)
    : mortParent(summary.entries)===target;
}

function validMortHistory(log:readonly PlayEvent[]) {
  if (!log.some(e=>e.moduleData?.module===MORT_MODULE)) return true;
  const moduleIds = new Set(log.filter(e=>e.moduleData?.module===MORT_MODULE).map(e=>e.id));
  return log.every((event,i)=>{
    if (event.target && moduleIds.has(event.target)) {
      if (event.kind==='reduce'||event.kind==='death-count') return false;
      if (event.kind==='undo'||event.kind==='restore') return canUndoMort(log.slice(0,i),event.target,event.kind==='restore');
    }
    if (event.moduleData?.module!==MORT_MODULE) return true;
    const before=summarizePlay(log.slice(0,i));
    const state=mortState(before.entries);
    return event.mortAction ? canRecordMort(event.mortAction,state,before.entries) : mortParent(before.entries)==='root';
  });
}

export function canUndoWolfe(log:readonly PlayEvent[], target:string, restore=false) {
  const originalIndex=log.findIndex(event=>event.id===target);
  const original=log[originalIndex];
  if(original?.moduleData?.module!==WOLFE_MODULE) return true;
  if(!original.wolfeAction) return false;
  const summary=summarizePlay(log);
  if(original.moduleData.changes.gurney!==undefined) {
    const current=lastWolfeGurneyObservation(summary.entries)?.id;
    if(!restore) return current===target;
    if(!summary.inactive.has(target)) return false;
    const before=summarizePlay(log.slice(0,originalIndex));
    return current===lastWolfeGurneyObservation(before.entries)?.id;
  }
  return restore
    ? summary.inactive.has(target)&&wolfeParent(summary.entries)===original.wolfeAction.parent
    : wolfeParent(summary.entries)===target;
}
function validWolfeHistory(log:readonly PlayEvent[]) {
  const observations=new Map(log.filter(event=>event.moduleData?.module===WOLFE_MODULE).map(event=>[event.id,event]));
  if(!observations.size) return true;
  let seen=false;
  for(const [index,event] of log.entries()) {
    const target=event.target?observations.get(event.target):undefined;
    if(target&&['reduce','death-count'].includes(event.kind)) return false;
    if(wolfeCasualties(target?.wolfeAction)&&event.kind==='details'&&
      (event.cause!=='event'||event.eventCard!==undefined&&event.eventCard!=='Hospital Gurney')) return false;
    if(target&&(event.kind==='undo'||event.kind==='restore')) {
      if(!canUndoWolfe(log.slice(0,index),target.id,event.kind==='restore')) return false;
      continue;
    }
    const observation=observations.get(event.id);
    if(!observation) continue;
    const changes=observation.moduleData!.changes;
    if(!observation.wolfeAction) {
      if(seen||!isInitialWolfe(changes)) return false;
    } else {
      const entries=summarizePlay(log.slice(0,index)).entries;
      const expected=resolveWolfe(observation.wolfeAction,moduleState(entries,WOLFE_MODULE),entries);
      if(!expected||!sameWolfe(changes,expected)) return false;
    }
    seen=true;
  }
  return true;
}
function validRatchetHistory(log: readonly PlayEvent[]) {
  const observations = new Map(log.filter(event => event.moduleData?.module === RATCHET_MODULE).map(event => [event.id, event]));
  if (!observations.size) return true;
  let initialized = false;

  for (const [index, event] of log.entries()) {
    const undo = event.kind === 'undo';
    const restore = event.kind === 'restore';
    const target = undo || restore ? observations.get(event.target!) : undefined;
    const observation = target ?? observations.get(event.id);
    if (!observation) continue;
    const changes = observation.moduleData!.changes;
    if (!observation.ratchetAction) {
      if (typeof changes.maniacs !== 'number') {
        if (Object.keys(changes).length !== 1 || !Object.keys(changes)[0].startsWith('minor.')) return false;
        continue;
      }
      if (target || initialized || changes.maniacs !== 2 || Object.keys(changes).length !== 1 ||
          log.slice(0, index).some(entry => entry.moduleData?.module === RATCHET_MODULE)) return false;
      initialized = true;
      continue;
    }
    const prefix = log.slice(0, index);
    const summary = summarizePlay(prefix);
    if (target && !prefix.includes(target)) return false;
    if (undo) {
      if (ratchetParent(summary.entries) !== target!.id) return false;
      continue;
    }
    if (restore && !summary.inactive.has(target!.id)) return false;
    const expected = resolveRatchetAction(observation.ratchetAction, moduleState(summary.entries, RATCHET_MODULE), summary.entries);
    // A restored historical Hold effect retains its original reveal even if
    // the name was cleared after the effect was recorded.
    const finaleChanged = restore && observation.ratchetAction.command === 'hold' &&
      ratchetParent(summary.entries) === observation.ratchetAction.parent &&
      !moduleState(summary.entries, RATCHET_MODULE).calmRemoved &&
      summary.entries.some(entry => entry.id === (observation.ratchetAction as { reveal: string }).reveal && entry.momentType === 'finale');
    if (!finaleChanged && (!expected || Object.keys(expected).length !== Object.keys(changes).length ||
        !Object.entries(expected).every(([key, value]) => changes[key] === value))) return false;
  }
  return true;
}
function validStationHistory(log: readonly PlayEvent[]) {
  const observations = new Map(log.filter(e => e.moduleData?.module === STATION_MODULE).map(e => [e.id,e]));
  if (!observations.size) return true;
  let seeded = false;
  for (const [index,event] of log.entries()) {
    const isObservation = event.moduleData?.module === STATION_MODULE;
    const target = event.target ? observations.get(event.target) : undefined;
    if (!isObservation && !target) continue;
    const prefix = log.slice(0,index);
    const entries = summarizePlay(prefix).entries;
    if (target && (!prefix.includes(target) || !target.stationAction || !['undo','restore'].includes(event.kind))) return false;
    if (event.kind === 'undo') {
      if (!target || stationParent(entries) !== target.id) return false;
      continue;
    }
    if (target && entries.some(e => e.id === target.id)) return false;
    const observation = target ?? event;
    if (!observation.stationAction) {
      if (seeded || entries.some(e => e.moduleData?.module === STATION_MODULE) || !isInitialStation(observation.moduleData!.changes)) return false;
      seeded = true;
      continue;
    }
    const resolved = resolveStationAction(observation.stationAction,moduleState(entries,STATION_MODULE),entries);
    if (!resolved || resolved.snapshot !== observation.moduleData!.changes.snapshot) return false;
  }
  return true;
}
export function canUndoMall(log:readonly PlayEvent[],target:string) {
 const e=log.find(e=>e.id===target);
 return e?.moduleData?.module!==MALL_MODULE || !!e.mallAction&&mallParent(summarizePlay(log).entries)===target;
}
export function validMallHistory(log:readonly PlayEvent[]) {
 if(!log.some(e=>e.moduleData?.module===MALL_MODULE))return true;
 for(const [index,event] of log.entries()) {
  const prefix=log.slice(0,index);const target=(event.kind==='undo'||event.kind==='restore')?prefix.find(e=>e.id===event.target):undefined;
  if(event.moduleData?.module!==MALL_MODULE&&target?.moduleData?.module!==MALL_MODULE)continue;
  const entries=summarizePlay(prefix).entries;
  if(target) {
   if(!target.mallAction)return false;
   if(event.kind==='undo'&&!canUndoMall(prefix,target.id))return false;
   if(event.kind==='restore') {
    const expected=resolveMallAction(target.mallAction,moduleState(entries,MALL_MODULE),entries);
    if(!expected||!sameHunterChanges(expected,target.moduleData!.changes))return false;
   }
  } else if(!event.mallAction) {
   if(prefix.some(e=>e.moduleData?.module===MALL_MODULE)||!isInitialMall(event.moduleData!.changes))return false;
  } else {
   const expected=resolveMallAction(event.mallAction,moduleState(entries,MALL_MODULE),entries);
   if(!expected||!sameHunterChanges(expected,event.moduleData!.changes))return false;
  }
 }
 return true;
}
export function canUndoFalconwood(log: readonly PlayEvent[], target: string) {
  const original = log.find(event => event.id === target);
  return original?.moduleData?.module !== FALCONWOOD_MODULE ||
    !!original.falconwoodAction && falconwoodParent(summarizePlay(log).entries) === target;
}

function validFalconwoodHistory(log: readonly PlayEvent[]) {
  const observations = new Map(log.filter(event => event.moduleData?.module === FALCONWOOD_MODULE).map(event => [event.id, event]));
  if (!observations.size) return true;
  let initialized = false;
  for (const [index, event] of log.entries()) {
    const target = event.kind === "undo" || event.kind === "restore" ? observations.get(event.target!) : undefined;
    if (event.moduleData?.module !== FALCONWOOD_MODULE && !target) continue;
    if (target && (log.indexOf(target) >= index || !target.falconwoodAction)) return false;
    const entries = summarizePlay(log.slice(0, index)).entries;
    if (event.kind === "undo") {
      if (falconwoodParent(entries) !== target!.id) return false;
      continue;
    }
    const observation = target ?? event;
    const fields = observation.moduleData!.changes;
    if (observation.falconwoodAction) {
      const expected = resolveFalconwoodAction(observation.falconwoodAction, moduleState(entries, FALCONWOOD_MODULE), entries);
      if (expected?.snapshot !== fields.snapshot) return false;
    } else {
      const state = falconwoodState(fields);
      const activeEvent = Object.keys(state.people)[0] ??
        FALCONWOOD_EFFECTS.find(([id]) => state.effects[id])?.[1];
      if (initialized || fields.snapshot !== initialFalconwood(missionById(state.mission)?.name, activeEvent)?.snapshot) return false;
    }
    initialized = true;
  }
  return true;
}

export function canUndoSlayer(log: readonly PlayEvent[], target: string) {
  const original = log.find(e => e.id === target);
  return original?.moduleData?.module !== SLAYER_MODULE ||
    !!original.slayerAction && slayerParent(summarizePlay(log).entries) === target;
}
export function validSlayerHistory(log: readonly PlayEvent[]) {
  const observations = new Map(log.filter(e => e.moduleData?.module === SLAYER_MODULE).map(e => [e.id, e]));
  if (!observations.size) return true;
  let sawObservation = false;
  for (const [index, event] of log.entries()) {
    const target = event.kind === "undo" || event.kind === "restore" ? observations.get(event.target!) : undefined;
    if (event.moduleData?.module !== SLAYER_MODULE && !target) continue;
    if (target && (log.indexOf(target) >= index || !target.slayerAction)) return false;
    const entries = summarizePlay(log.slice(0, index)).entries;
    if (event.kind === "undo") {
      if (slayerParent(entries) !== target!.id) return false;
      continue;
    }
    const observation = target ?? event;
    if (observation.slayerAction) {
      const expected = resolveSlayerAction(observation.slayerAction, moduleState(entries, SLAYER_MODULE), entries);
      if (!expected || expected.snapshot !== observation.moduleData!.changes.snapshot) return false;
    } else if (sawObservation || !validSlayerSetup(observation.moduleData!.changes.snapshot)) {
      return false;
    }
    sawObservation = true;
  }
  return true;
}
export function canUndoHunter(log:readonly PlayEvent[],target:string,checkCurrentDependencies=true) {
 const e=log.find(e=>e.id===target);
 if(checkCurrentDependencies&&e?.hunterAction&&['countdown','force-mark-x'].includes(e.hunterAction.command)&&hunterState(e.moduleData!.changes).phase==='mark-x'&&log.slice(log.indexOf(e)+1).some(later=>later.kind==='state'&&later.field==='killerHealth'||later.kind==='moment'&&later.momentType==='killer-revived'||later.hunterReference))return false;
 return e?.moduleData?.module!==HUNTER_MODULE || !!e.hunterAction&&hunterParent(summarizePlay(log).entries)===target;
}
export function validHunterHistory(log:readonly PlayEvent[]) {
 if(!log.some(e=>e.moduleData?.module===HUNTER_MODULE))return true;
 for(const [index,event] of log.entries()) {
  const prefix=log.slice(0,index);const target=(event.kind==='undo'||event.kind==='restore')?prefix.find(e=>e.id===event.target):undefined;
  if(event.moduleData?.module!==HUNTER_MODULE&&target?.moduleData?.module!==HUNTER_MODULE)continue;
  const entries=summarizePlay(prefix).entries;
  if(target) {
   if(!target.hunterAction)return false;
   // Replay keeps previously accepted logs readable. The timeline and durable
   // append boundary apply today's additional arrival-dependency guard.
   if(event.kind==='undo'&&!canUndoHunter(prefix,target.id,false))return false;
   if(event.kind==='restore') {
    const expected=resolveHunterAction(target.hunterAction,moduleState(entries,HUNTER_MODULE),entries);
    if(!expected||!sameHunterChanges(expected,target.moduleData!.changes))return false;
   }
  } else if(!event.hunterAction) {
   if(prefix.some(e=>e.moduleData?.module===HUNTER_MODULE)||!sameHunterChanges(event.moduleData!.changes,initialHunter()))return false;
  } else {
   const expected=resolveHunterAction(event.hunterAction,moduleState(entries,HUNTER_MODULE),entries);
   if(!expected||!sameHunterChanges(expected,event.moduleData!.changes))return false;
  }
 }
 return true;
}
export function sameHunterChanges(a:Record<string,unknown>,b:Record<string,unknown>) {
 return Object.keys(a).length===Object.keys(b).length&&Object.entries(a).every(([k,v])=>v===b[k]);
}
function validOrganismHistory(log:readonly PlayEvent[]) {
  if(!log.some(event=>event.moduleData?.module===ORGANISM_MODULE)) return true;
  for(const [index,event] of log.entries()) {
    const target=event.kind==="undo"||event.kind==="restore"||event.kind==="reduce"||event.kind==="death-count"
      ? log.find(prior=>prior.id===event.target) : undefined;
    if(event.moduleData?.module!==ORGANISM_MODULE&&target?.moduleData?.module!==ORGANISM_MODULE) continue;
    const prefix=log.slice(0,index);
    const entries=summarizePlay(prefix).entries;
    if(target) {
      if(!prefix.includes(target)||!target.organismAction||event.kind==="reduce"||event.kind==="death-count") return false;
      if(event.kind==="undo") {
        if(organismParent(entries)!==target.id) return false;
        continue;
      }
    }
    const observation=target??event;
    if(!observation.organismAction) {
      if(prefix.some(prior=>prior.moduleData?.module===ORGANISM_MODULE)||
        !sameOrganismChanges(observation.moduleData!.changes,initialOrganism())) return false;
      continue;
    }
    const changes=resolveOrganismAction(observation.organismAction,moduleState(entries,ORGANISM_MODULE),entries);
    if(!changes||!sameOrganismChanges(changes,observation.moduleData!.changes)) return false;
  }
  return true;
}
export function canUndoIntruder(log:readonly PlayEvent[],target:string) {
  const original=log.find(e=>e.id===target);
  return original?.moduleData?.module!==INTRUDER_MODULE ||
    !!original.intruderAction && intruderParent(summarizePlay(log).entries)===target;
}
export function validIntruderHistory(log:readonly PlayEvent[]) {
  if (!log.some(e=>e.moduleData?.module===INTRUDER_MODULE)) return true;
  for (const [index,event] of log.entries()) {
    const target = event.kind==='undo'||event.kind==='restore' ? log.find(e=>e.id===event.target) : undefined;
    if (event.moduleData?.module!==INTRUDER_MODULE && target?.moduleData?.module!==INTRUDER_MODULE) continue;
    const prefix=log.slice(0,index);
    const entries=summarizePlay(prefix).entries;
    if (target) {
      if (!prefix.includes(target) || !target.intruderAction) return false;
      if (event.kind==='undo' && intruderParent(entries)!==target.id) return false;
      if (event.kind==='restore') {
        const restored=resolveIntruderAction(target.intruderAction,moduleState(entries,INTRUDER_MODULE),entries);
        if (!restored||!sameIntruderChanges(restored,target.moduleData!.changes)) return false;
      }
    } else if (!event.intruderAction) {
      if (prefix.some(e=>e.moduleData?.module===INTRUDER_MODULE) || !sameIntruderChanges(event.moduleData!.changes,initialIntruders())) return false;
    } else {
      const changes=resolveIntruderAction(event.intruderAction,moduleState(entries,INTRUDER_MODULE),entries);
      if (!changes || !sameIntruderChanges(changes,event.moduleData!.changes)) return false;
    }
  }
  return true;
}
function validWoodsHistory(log: readonly PlayEvent[]) {
  if (!log.some(event => event.moduleData?.module === WOODS_MODULE)) return true;
  for (const [index, event] of log.entries()) {
    const isWoods = event.moduleData?.module === WOODS_MODULE;
    const target = event.kind === "undo" || event.kind === "restore"
      ? log.slice(0, index).find(prior => prior.id === event.target) : undefined;
    if (!isWoods && target?.moduleData?.module !== WOODS_MODULE) continue;
    const prefix = log.slice(0, index);
    const entries = summarizePlay(prefix).entries;
    if (target) {
      const expected = event.kind === "undo" ? target.id : (target.woodsAction?.parent ?? "root");
      if (woodsParent(entries) !== expected) return false;
    } else if (!event.woodsAction) {
      if (prefix.some(prior => prior.moduleData?.module === WOODS_MODULE) || !isInitialWoods(event.moduleData!.changes)) return false;
    } else {
      const changes = resolveWoodsAction(event.woodsAction, moduleState(entries, WOODS_MODULE), entries);
      if (!changes || changes.snapshot !== event.moduleData!.changes.snapshot) return false;
    }
  }
  return true;
}
export function canUndoWingard(log:readonly PlayEvent[],target:string) {
  const entries=summarizePlay(log).entries;
  const event=entries.find(entry=>entry.id===target);
  return event?.moduleData?.module!==WINGARD_MODULE || (!!event.wingardAction && wingardParent(entries)===target);
}
function validWingardHistory(log:readonly PlayEvent[]) {
  if (!log.some(event=>event.moduleData?.module===WINGARD_MODULE)) return true;
  for (const [index,event] of log.entries()) {
    const prefix=log.slice(0,index);
    const target=event.kind==='undo'||event.kind==='restore' ? prefix.find(entry=>entry.id===event.target) : undefined;
    if(event.moduleData?.module!==WINGARD_MODULE && target?.moduleData?.module!==WINGARD_MODULE)continue;
    const entries=summarizePlay(prefix).entries;
    if(target) {
      if(!target.wingardAction)return false;
      const expected=event.kind==='undo'?target.id:target.wingardAction.parent;
      if(wingardParent(entries)!==expected)return false;
    } else if(!event.wingardAction) {
      if(prefix.some(entry=>entry.moduleData?.module===WINGARD_MODULE) || !isInitialWingard(event.moduleData!.changes))return false;
    } else if(resolveWingardAction(event.wingardAction,moduleState(entries,WINGARD_MODULE),entries)?.snapshot!==event.moduleData!.changes.snapshot) return false;
  }
  return true;
}
export function canUndoMarrek(log:readonly PlayEvent[],target:string):boolean {const entries=summarizePlay(log).entries;return entries.find(e=>e.id===target)?.moduleData?.module!=='marrek'||marrekParent(entries)===target;}
export function validMarrekHistory(log:readonly PlayEvent[]):boolean {
 for(let i=0;i<log.length;i++){const e=log[i],prefix=log.slice(0,i),entries=summarizePlay(prefix).entries;
 if(e.kind==='undo'&&!canUndoMarrek(prefix,e.target!))return false;
 if(e.kind==='restore'){const old=prefix.find(x=>x.id===e.target);if(old?.moduleData?.module==='marrek'&&marrekParent(entries)!==(old.marrekAction?.parent??'root'))return false;}
 if(e.tormentorAction&&['exit','clear-exit'].includes(e.tormentorAction.command)&&prefix.some(x=>x.moduleData?.module==='marrek'))return false;
 if(e.moduleData?.module!=='marrek')continue;
 if(!e.marrekAction){if(prefix.some(x=>x.moduleData?.module==='marrek')||!isInitialMarrek(e.moduleData.changes))return false;continue;}
 const changes=resolveMarrekAction(e.marrekAction,moduleState(entries,'marrek'),entries);
 if(!changes||changes.snapshot!==e.moduleData.changes.snapshot)return false;
 }return true;
}
export function canUndoTormentor(log:readonly PlayEvent[],target:string):boolean {const entries=summarizePlay(log).entries;return entries.find(e=>e.id===target)?.moduleData?.module!=='tormentor'||tormentorParent(entries)===target&&(!entries.some(e=>e.moduleData?.module==='marrek')||marrekParent(entries)===target);}
export function validTormentorHistory(log:readonly PlayEvent[]):boolean {
 for(let i=0;i<log.length;i++){const e=log[i],prefix=log.slice(0,i),entries=summarizePlay(prefix).entries;
 if(e.kind==='undo'&&!canUndoTormentor(prefix,e.target!))return false;
 if(e.kind==='restore'){const old=prefix.find(x=>x.id===e.target);if(old?.moduleData?.module==='tormentor'&&tormentorParent(entries)!==(old.tormentorAction?.parent??'root'))return false;}
 if(e.moduleData?.module!=='tormentor')continue;
 if(!e.tormentorAction){if(prefix.some(x=>x.moduleData?.module==='tormentor')||!isInitialTormentor(e.moduleData.changes))return false;continue;}
 const changes=resolveTormentorAction(e.tormentorAction,moduleState(entries,'tormentor'),entries);
 const actual=parseTormentor(e.moduleData.changes.snapshot);
 if(!changes||!actual||changes.snapshot!==serializeTormentor(actual))return false;
 }return true;
}
export function canUndoShady(log:readonly PlayEvent[],target:string):boolean {
 const entries=summarizePlay(log).entries,item=entries.find(e=>e.id===target);
 return item?.moduleData?.module!=='shady-acres'||shadyParent(entries)===target;
}
export function validShadyHistory(log:readonly PlayEvent[]):boolean {
 for(let i=0;i<log.length;i++){
  const e=log[i],prefix=log.slice(0,i),entries=summarizePlay(prefix).entries;
  if(e.kind==='undo'&&!canUndoShady(prefix,e.target!))return false;
  if(e.kind==='restore'){const old=prefix.find(x=>x.id===e.target);if(old?.moduleData?.module==='shady-acres'&&shadyParent(entries)!==(old.shadyAction?.parent??'root'))return false;}
  if(e.moduleData?.module!=='shady-acres')continue;
  if(!e.shadyAction){if(prefix.some(x=>x.moduleData?.module==='shady-acres')||!isInitialShady(e.moduleData.changes))return false;continue;}
  const changes=resolveShadyAction(e.shadyAction,moduleState(entries,'shady-acres'),entries);
  if(!changes||changes.snapshot!==e.moduleData.changes.snapshot)return false;
 }
 return true;
}
export function canUndoGrimlash(log:readonly PlayEvent[],target:string):boolean {
 const entries=summarizePlay(log).entries,item=entries.find(e=>e.id===target);
 return item?.moduleData?.module!=='grimlash'||grimlashParent(entries)===target;
}
export function validGrimlashHistory(log:readonly PlayEvent[]):boolean {
 for(let i=0;i<log.length;i++) {
  const e=log[i],prefix=log.slice(0,i),entries=summarizePlay(prefix).entries;
  if(e.kind==='undo'&&!canUndoGrimlash(prefix,e.target!))return false;
  if(e.kind==='restore'){const old=prefix.find(x=>x.id===e.target);if(old?.moduleData?.module==='grimlash'&&grimlashParent(entries)!==(old.grimlashAction?.parent??'root'))return false;}
  if(e.moduleData?.module!=='grimlash')continue;
  if(!e.grimlashAction){if(prefix.some(x=>x.moduleData?.module==='grimlash')||!isInitialGrimlash(e.moduleData.changes))return false;continue;}
  const changes=resolveGrimlashAction(e.grimlashAction,moduleState(entries,'grimlash'),entries);
  if(!changes||JSON.stringify(Object.entries(changes).sort())!==JSON.stringify(Object.entries(e.moduleData.changes).sort()))return false;
 }
 return true;
}
/** Replay canonical linked changes; key order is irrelevant after JSONB roundtrips. */
export function validKonradHistory(log: readonly PlayEvent[]): boolean {
  for(let i=0;i<log.length;i++) {
    const e=log[i],prefix=log.slice(0,i),entries=summarizePlay(prefix).entries;
    if(e.kind==='undo'&&!canUndoKonrad(prefix,e.target!))return false;
    if(e.kind==='restore') {const original=prefix.find(x=>x.id===e.target);if(original?.moduleData?.module==='konrad'&&konradParent(entries)!==(original.konradAction?.parent??'root'))return false;}
    if(e.moduleData?.module!=='konrad')continue;
    if(!e.konradAction){if(prefix.some(x=>x.moduleData?.module==='konrad')||!isInitialKonrad(e.moduleData.changes))return false;continue;}
    const changes=resolveKonradAction(e.konradAction,moduleState(entries,'konrad'),entries);
    if(!changes||JSON.stringify(JSON.parse(String(changes.snapshot)))!==JSON.stringify(JSON.parse(String(e.moduleData.changes.snapshot)))) {
      const canonical=(x:unknown):unknown=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,canonical(v)])):x;
      if(!changes||JSON.stringify(canonical(JSON.parse(String(changes.snapshot))))!==JSON.stringify(canonical(JSON.parse(String(e.moduleData.changes.snapshot)))))return false;
    }
  }
  return true;
}
export function canUndoKonrad(log:readonly PlayEvent[],target:string):boolean {
 const entries=summarizePlay(log).entries,item=entries.find(e=>e.id===target);
 return item?.moduleData?.module!=='konrad'||[...entries].reverse().find(e=>e.moduleData?.module==='konrad')?.id===target;
}
/** Validate only the added owner contract; legacy/non-Evomorph shapes remain stable. */
function validEvomorphHistory(log: readonly PlayEvent[]): boolean {
  if(!log.some(e=>e.moduleData?.module==='evomorph'))return true;
  for(let i=0;i<log.length;i++) {
    const e=log[i];
    if(e.kind==='undo'&&!canUndoEvomorph(log.slice(0,i),e.target!))return false;
    if(e.kind==='restore') {const original=log.slice(0,i).find(o=>o.id===e.target);if(original?.moduleData?.module==='evomorph') {const entries=summarizePlay(log.slice(0,i)).entries;const last=[...entries].reverse().find(o=>o.moduleData?.module==='evomorph')?.id??'root';if(last!==(original.evomorphAction?.parent??'root'))return false;}}
    if(e.moduleData?.module==='evomorph'&&!e.evomorphAction&&log.slice(0,i).some(o=>o.moduleData?.module==='evomorph'))return false;
    if(e.moduleData?.module!=='evomorph'||!e.evomorphAction)continue;
    const entries=summarizePlay(log.slice(0,i)).entries;
    const changes=resolveEvomorphAction(e.evomorphAction,moduleState(entries,'evomorph'),entries);
    if(!changes||JSON.stringify(Object.entries(changes).sort())!==JSON.stringify(Object.entries(e.moduleData.changes).sort()))return false;
  }
  return true;
}
export function canUndoEvomorph(log:readonly PlayEvent[],target:string):boolean {
  const entries=summarizePlay(log).entries;
  const item=entries.find(e=>e.id===target);
  if(item?.moduleData?.module!=='evomorph')return true;
  return [...entries].reverse().find(e=>e.moduleData?.module==='evomorph')?.id===target;
}
export function summarizePlay(log: readonly PlayEvent[] = []): PlaySummary {
  const inactive = new Set<string>();
  const targets = new Set(
    log
      .filter((e) => (!["undo", "restore", "details"].includes(e.kind) || e.volkarCard===true) && !isLockedPlayEvent(e))
      .map((e) => e.id),
  );
  for (const e of log) {
    if (e.kind === "undo" && targets.has(e.target!)) inactive.add(e.target!);
    if (e.kind === "restore") inactive.delete(e.target!);
  }
  // Project group quantities separately from the chronological tally. Legacy
  // reductions still correct the original observation. Once a group has a count
  // correction, subsequent reductions are chronological, just like that correction.
  // This preserves old signatures while allowing corrections after a totals baseline.
  const quantities = new Map<string, number>();
  const reductions = new Map<string, number>();
  const deltas = new Map<string, number>();
  const corrected = new Set<string>();
  for (const e of log) {
    if (inactive.has(e.id)) continue;
    if (e.kind === "killed" || e.kind === "saved") quantities.set(e.id, e.quantity!);
    if (e.kind !== "reduce" && e.kind !== "death-count") continue;
    const quantity = quantities.get(e.target!);
    const target = log.find(original => original.id === e.target);
    if (quantity === undefined || quantity < 1 ||
        (e.kind === "death-count" && (target?.kind !== "killed" || quantity + e.delta! < 1 || quantity + e.delta! > 50))) {
      inactive.add(e.id);
      continue;
    }
    const delta = e.kind === "reduce" ? -1 : e.delta!;
    quantities.set(e.target!, quantity + delta);
    if (e.kind === "death-count") corrected.add(e.target!);
    if (corrected.has(e.target!)) deltas.set(e.id, delta);
    else reductions.set(e.target!, (reductions.get(e.target!) ?? 0) + 1);
  }
  const milestones = new Set<MomentType>();
  const summary: PlaySummary = {
    tracked: false,
    saved: null,
    killed: null,
    round: null,
    entries: [],
    inactive,
  };
  let frightParent = "root";
  for (const original of log) {
    if (
      inactive.has(original.id) ||
      ["undo", "restore", "details"].includes(original.kind)
    )
      continue;
    if (original.kind === "module" && original.moduleData?.module === "fright") {
      const snapshot = parseFright(original.moduleData.changes.snapshot);
      if (!snapshot || snapshot.parent !== frightParent) { summary.inactive.add(original.id); continue; }
      frightParent = original.id;
    }
    if (original.moduleData?.module === WOODS_MODULE && original.woodsAction &&
        !resolveWoodsAction(original.woodsAction, moduleState(summary.entries, WOODS_MODULE), summary.entries)) {
      summary.inactive.add(original.id);
      continue;
    }
    if(original.moduleData?.module===WINGARD_MODULE && original.wingardAction &&
        !resolveWingardAction(original.wingardAction,moduleState(summary.entries,WINGARD_MODULE),summary.entries)) {
      summary.inactive.add(original.id);
      continue;
    }
    if(original.moduleData?.module==='marrek' &&original.marrekAction&&!resolveMarrekAction(original.marrekAction,moduleState(summary.entries,'marrek'),summary.entries)){summary.inactive.add(original.id);continue;}
    if(original.moduleData?.module==='tormentor'&&original.tormentorAction&&!resolveTormentorAction(original.tormentorAction,moduleState(summary.entries,'tormentor'),summary.entries)){summary.inactive.add(original.id);continue;}
    if(original.moduleData?.module==='konrad'&&original.konradAction&&!resolveKonradAction(original.konradAction,moduleState(summary.entries,'konrad'),summary.entries)){summary.inactive.add(original.id);continue;}
    if(original.moduleData?.module==='shady-acres'&&original.shadyAction&&!resolveShadyAction(original.shadyAction,moduleState(summary.entries,'shady-acres'),summary.entries)){summary.inactive.add(original.id);continue;}
    if(original.moduleData?.module==='grimlash'&&original.grimlashAction&&!resolveGrimlashAction(original.grimlashAction,moduleState(summary.entries,'grimlash'),summary.entries)){summary.inactive.add(original.id);continue;}
    if(original.moduleData?.module==='evomorph'&&original.evomorphAction&&!resolveEvomorphAction(original.evomorphAction,moduleState(summary.entries,'evomorph'),summary.entries)){summary.inactive.add(original.id);continue;}
    const e: PlaySummary['entries'][number] = { ...original, currentRound: summary.round };
    delete e.mortTokenPlaced;
    delete e.mortTime;
    delete e.mortTerror;
    if (e.mortAction && !canRecordMort(e.mortAction,mortState(summary.entries),summary.entries)) { summary.inactive.add(e.id); continue; }
    delete e.originalFinaleName;
    if(e.kind==='moment' && e.momentType==='finale' && e.killerCard) e.originalFinaleName=e.killerCard;
    delete e.intruderFinale;
    delete e.intruderPower;
    const intruderReveal = e.kind==='moment' && (e.momentType==='finale' ? 'intruderFinale' : e.momentType==='dark-power' ? 'intruderPower' : undefined);
    if (intruderReveal && e.killerCard) e[intruderReveal]=e.killerCard;
    // This field exists only in the derived summary. Read mode from card names,
    // even when an unversioned or externally supplied log carries extra fields.
    delete e.wolfPowerMode;
    const wolfReveal = e.kind === "moment" && e.momentType === "dark-power";
    const initialWolfMode = wolfReveal && e.killerCard ? wolfPowerMode(e.killerCard) : undefined;
    if (initialWolfMode) e.wolfPowerMode = initialWolfMode;
    if (e.kind === "killed" || e.kind === "saved") {
      e.quantity = quantities.get(e.id) ?? e.quantity!;
    }
    if (e.kind === "killed" || e.kind === "moment")
      for (const edit of log) {
        if (edit.kind === "details" && !inactive.has(edit.id) && edit.target === e.id) {
          if (e.kind === "killed")
            for (const field of DETAIL_FIELDS) {
              // Legacy details records replace these four fields, including clearing.
              if (
                field in edit ||
                ["room", "cause", "victim", "text"].includes(field)
              )
                Object.assign(e, { [field]: edit[field] });
            }
          else {
            if (edit.detail !== undefined) e.detail = edit.detail;
            if (edit.killerCard !== undefined) {
              e.killerCard = edit.killerCard;
              if (intruderReveal && edit.killerCard) e[intruderReveal]=edit.killerCard;
              // A clear changes the label alone. Retain the last known mode on
              // this reveal and recompute it from the accepted log on replay.
              if (wolfReveal && edit.killerCard) {
                const correctedMode = wolfPowerMode(edit.killerCard);
                if (correctedMode) e.wolfPowerMode = correctedMode;
                else delete e.wolfPowerMode;
              }
            }
          }
        }
      }
    if (e.kind === "start") {
      summary.tracked = true;
      summary.saved = e.saved!;
      summary.killed = e.killed!;
      summary.round = e.round ?? null;
    }
    if (!summary.tracked) {
      const result = razorfaceEntry(e);
      if (result?.kind === 'token' && result.result === 'defeated' || e.moduleData?.module==='berith' && e.moduleData.changes.fate) {
        summary.killerHealth = 0;
        summary.entries.push(e);
      } else if (e.birdsAction?.command === 'review' || e.abbeyAction?.command === 'review') summary.entries.push(e);
      continue;
    }
    if (isPermanentMoment(e)) {
      if (e.permanent && milestones.has(e.momentType!)) continue;
      milestones.add(e.momentType!);
    }
    if(e.moduleData?.module==='berith'){
      const {revived,fate}=e.moduleData.changes;
      if(typeof revived==='number')summary.killerHealth=revived;
      if(fate)summary.killerHealth=0;
    }
    const razorfaceAction = razorfaceEntry(e);
    if (razorfaceAction?.kind === 'purge') {
      if (razorfaceAction.girlHealth !== undefined) summary.finalGirlHealth = razorfaceAction.girlHealth;
      if (razorfaceAction.killerHealth !== undefined) summary.killerHealth = razorfaceAction.killerHealth;
      if (razorfaceAction.horror !== undefined) summary.finalHorrorLevel = razorfaceAction.horror;
    }
    if (razorfaceAction?.kind === 'token')
      summary.killerHealth = razorfaceAction.result === 'revived' ? razorfaceAction.health : 0;
    if (e.kind === "adjust") {
      summary.saved = e.saved!;
      summary.killed = e.killed!;
      summary.round = e.round ?? null;
    }
    if (e.kind === "saved")
      summary.saved = Math.min(999, summary.saved! + original.quantity! - (reductions.get(e.id) ?? 0));
    if (e.organismAction && isOrganismCasualty(e.organismAction) && summary.bloodlust!==undefined && summary.bloodlust<ORGANISM_MAX_BLOODLUST) summary.bloodlust++;
    if (e.kind === "killed")
      summary.killed = Math.min(999, summary.killed! + original.quantity! - (reductions.get(e.id) ?? 0));
    if (deltas.has(e.id)) summary.killed = Math.max(0, Math.min(999, summary.killed! + deltas.get(e.id)!));
    if (e.kind === "round")
      summary.round = Math.min(999, (summary.round ?? 0) + 1);
    if(e.abbeyAction?.command==='person' && e.abbeyAction.fromHorror!==undefined && summary.finalHorrorLevel===e.abbeyAction.fromHorror)summary.finalHorrorLevel+=3;
    const pesadilla = e.pesadillaAction;
    if (pesadilla?.command === 'person' && pesadilla.id === 'weathers' && pesadilla.resolve &&
        pesadilla.status === 'killed' && summary.finalHorrorLevel !== undefined && summary.finalHorrorLevel <= 5) {
      summary.finalHorrorLevel += 2;
    }
    if(e.kind==='module'&&e.mallAction?.command==='person'&&e.mallAction.id==='girl'&&e.mallAction.value==='killed'&&e.mallAction.resolve&&mallState(moduleState(summary.entries,MALL_MODULE)).people.girl==='present'&&summary.finalHorrorLevel!==undefined)summary.finalHorrorLevel=Math.min(6,summary.finalHorrorLevel+1);
    if(e.kind==='module'&&e.hunterAction) {
      const before=hunterState(moduleState(summary.entries,HUNTER_MODULE));
      const after=hunterState({...moduleState(summary.entries,HUNTER_MODULE),...e.moduleData!.changes});
      if(before.phase!=='mark-x'&&after.phase==='mark-x'&&['countdown','force-mark-x'].includes(e.hunterAction.command))summary.killerHealth=15;
      if(e.hunterAction.command==='countdown'&&summary.bloodlust!==undefined)summary.bloodlust=Math.min(10,summary.bloodlust+1);
      if(e.hunterAction.command==='countdown-back'&&summary.bloodlust!==undefined){const delta=hunterCountdownReversal(summary.entries)?.delta;if(delta!==undefined)summary.bloodlust=Math.max(0,summary.bloodlust-delta);}
      if(e.hunterAction.command==='reboot'&&before.phase==='mark-x'&&summary.killerHealth!==undefined)summary.killerHealth=Math.min(99,summary.killerHealth+4);
      if(e.hunterAction.command==='force-mark-x'&&before.phase==='mark-v')summary.bloodlust=10;
    }
    if (e.megabgconAction) {
      const { changes, token, time, terror } = conTrackerChanges(e.megabgconAction, summary);
      Object.assign(summary, changes);
      if (token) e.mortTokenPlaced = true;
      if (time) e.mortTime = time;
      if (terror) e.mortTerror = terror;
    }
    if(e.kind==='module'&&e.wolfeAction?.command==='eat') Object.assign(summary,wolfePillTrackers(e.wolfeAction,summary));
    if(e.kind==='module'&&e.creechAction?.kind==='hunter'&&e.creechAction.bloodlust!==undefined)summary.bloodlust=e.creechAction.bloodlust;
    if(e.kind==='module' && e.moduleData?.module==='evomorph' && (e.moduleData.changes.initialized===true || (e.evomorphAction?.command==='evolve'&&e.moduleData.changes.stage==='adult'))) {
      const visible=summary.killerHealthTracking ?? summary.killerHealth!==undefined;
      summary.killerHealth=e.moduleData.changes.initialized===true?4:10;
      summary.killerHealthTracking=visible;
    }
    if (e.mortAction) {
      const previous = mortState(summary.entries);
      const changes = mortTrackerChanges(e.mortAction,previous,summary);
      summary.bloodlust=changes.bloodlust;
      summary.finalHorrorLevel=changes.finalHorrorLevel;
      summary.finalGirlHealth=changes.finalGirlHealth;
      summary.killerHealth=changes.killerHealth;
      if (changes.horrorToken && !previous.horrorToken) e.mortTokenPlaced=true;
      if (changes.time) e.mortTime=changes.time;
      if (changes.terror) e.mortTerror=changes.terror;
    }
    if (e.kind === "state") {
      if(e.field==='killerHealth'&&summary.killerHealthTracking!==undefined)summary.killerHealthTracking=e.value!==null;
      if (e.value === null) delete summary[e.field!];
      else summary[e.field!] = e.value!;
    }
    if (!(e.kind === "killed" || e.kind === "saved") || e.quantity || e.pesadillaAction)
      summary.entries.push({ ...e, currentRound: summary.round });
  }
  return summary;
}
/** Relative taps use the latest durable state, including taps before React renders. */
export function canChangeDeathCount(log: readonly PlayEvent[], event: PlayEvent): boolean {
  if (event.kind !== "death-count" || !isPlayEvent(event)) return false;
  const summary = summarizePlay(log);
  const group = summary.entries.find(e => e.id === event.target && e.kind === "killed");
  return Boolean(group && !group.destinyAction && !group.megabgconAction && !group.mortAction && !wolfeCasualties(group.wolfeAction) && group.quantity! + event.delta! >= 1 && group.quantity! + event.delta! <= 50 &&
    summary.killed !== null && summary.killed + event.delta! >= 0 && summary.killed + event.delta! <= 999);
}
/** Correct the latest matching observation, never undo an unrelated action.
 * Partial correction of legacy group records preserves death identity. */
export function decrementPlay(
  log: readonly PlayEvent[],
  counter: "saved" | "killed" | "round",
): Omit<PlayEvent, "id" | "at"> | null {
  const s = summarizePlay(log),
    value = s[counter];
  if (value === null || value <= (counter === "round" ? 1 : 0)) return null;
  const baseline = [...s.entries]
    .reverse()
    .find((e) => e.kind === "start" || e.kind === "adjust");
  const baselineIndex = baseline ? s.entries.indexOf(baseline) : -1;
  const recent = s.entries.slice(baselineIndex + 1);
  const matching = [...recent].reverse().find((e) =>
    e.kind === counter && (counter === 'round' || !!e.quantity) || (counter === "killed" && e.kind === "death-count"));
  if (matching) {
    const group = matching.kind === "death-count"
      ? s.entries.find(e => e.id === matching.target && e.kind === "killed")
      : matching;
    if (group?.pesadillaAction?.command === 'evacuate') return { kind: 'reduce', target: group.id };
    if (group?.destinyAction) return canUndoDestiny(log, group.id) ? {kind:'undo',target:group.id} : null;
    if (group?.birdsAction) return canUndoBirds(log, group.id) ? {kind:'undo',target:group.id} : null;
    if (group?.mortAction) return canUndoMort(log,group.id)?{kind:'undo',target:group.id}:null;
    if (group?.megabgconAction) return canUndoCon(log, group.id) ? { kind: "undo", target: group.id } : null;
    if (group && wolfeCasualties(group.wolfeAction))
      return canUndoWolfe(log,group.id)?{kind:'undo',target:group.id}:null;
    if (group?.quantity && group.quantity > 1)
      return matching.kind === "death-count"
        ? { kind: "death-count", target: group.id, delta: -1 }
        : { kind: "reduce", target: group.id };
    // Undoing a pre-baseline death cannot change that manual baseline. If its
    // group is already one, correct the overall total instead of a no-op Undo.
    if (group && recent.some(e => e.id === group.id))
      return { kind: "undo", target: group.id };
  }
  return {
    kind: "adjust",
    saved: s.saved!,
    killed: s.killed!,
    round: s.round,
    [counter]: value - 1,
  };
}
export function describeEvent(e: PlayEvent): string {
  if(e.destinyAction && e.moduleData) {
    const prefix = e.destinyAction.op==='wrong' ? 'Wrong order · ' : e.destinyAction.op==='challenge' ? 'Challenge Fate · ' : e.destinyAction.op==='correct' ? 'Record corrected · ' : '';
    return prefix+destinyFacts(e.moduleData.changes);
  }
  if(e.mortAction) return describeMort(e.mortAction);
  if(e.abbeyAction) return describeAbbey(e.abbeyAction,e.moduleData!.changes);
  if(e.moduleData?.module===ABBEY_MODULE) return "L’Armes Abbey setup · 4 Malice";
  if (e.pesadillaAction) return describePesadilla(e.pesadillaAction,e.quantity);
  if (e.moduleData?.module === PESADILLA_MODULE) return 'Pesadilla Verde starting observations';
  if (e.megabgconAction) return conDescription(e.megabgconAction);
  switch (e.kind) {
    case "start":
      return `Tracking began: ${e.saved} saved, ${e.killed} killed${e.round ? `, round ${e.round}` : ""}`;
    case "saved":
      return `Saved ${e.quantity} victim${e.quantity === 1 ? "" : "s"}`;
    case "killed":
      return `${e.quantity} victim${e.quantity === 1 ? "" : "s"} killed${e.room ? ` at ${e.room}` : ""}${e.attacker ? ` by ${e.attacker}` : ""}${e.cause && e.cause !== "unspecified" ? ` (${e.cause})` : ""}${e.mechanism ? `, ${e.mechanism}` : ""}${e.victim ? `, ${e.victim}` : ""}${e.terrorCard ? `, Terror: ${e.terrorCard}` : ""}${e.eventCard ? `, Event: ${e.eventCard}` : ""}${e.text ? `: ${e.text}` : ""}`;
    case "round":
      return "Next round";
    case "adjust":
      return `Totals corrected: ${e.saved} saved, ${e.killed} killed${e.round ? `, round ${e.round}` : ""}`;
    case "death-count":
      return e.delta === 1 ? "Added one victim to a death" : "Removed one victim from a death";
    case "reduce":
      return "Corrected one victim from a group record";
    case "state":
      return `${{ finalGirlHealth: "Final Girl Health", killerHealth: "Killer Health", finalHorrorLevel: "Horror", bloodlust: "Bloodlust" }[e.field!]}: ${e.value === null ? "no longer tracked" : e.value}`;
    case "moment":
      return `${e.text}${e.killerCard ? `: ${e.killerCard}` : ""}${e.detail ? `${e.killerCard ? ". " : ": "}${e.detail}` : ""}`;
    case "module":
      if (e.moduleData?.module === 'podarchs' && e.moduleData.changes.assimilated) return 'A Victim was assimilated';
      if(e.wolfeAction?.command==='eat'||e.wolfeAction?.command==='spend') return 'Pills consumed';
      if(e.wolfeAction?.command==='ram') return 'Hospital Gurney ram recorded';
      if(e.wolfeAction?.command==='spent') return 'Hospital Gurney marked spent';
      if(e.wolfeAction?.command==='clear-gurney') return 'Hospital Gurney record cleared';
      if (e.ratchetAction?.command === 'calm') return `Calmed ${e.ratchetAction.amount} ${e.ratchetAction.amount === 1 ? 'Maniac' : 'Maniacs'}`;
      if (e.ratchetAction?.command === 'hold') return 'Hold Her Down effect recorded · Calm removed';
      if (e.ratchetAction?.command === 'correct-hold') return 'Calm removal corrected';
      if (e.moduleData?.module === STATION_MODULE) {
        const state = stationState(e.moduleData.changes);
        const action = e.stationAction;
        if (!action) return 'Station 2891 setup recorded';
        if (action.kind === 'confirm-rescue') return 'Station helicopter rescue effects resolved';
        if (action.kind === 'upkeep') return 'Skipped Frostbite clearing resolved';
        if (action.kind === 'breach') return action.status ? 'Station Lab wall updated' : 'Station Lab wall observation cleared';
        if (action.kind === 'role' || action.kind === 'ally') return 'Station roster updated';
        if (action.kind === 'frost' || action.kind === 'generator' || action.kind === 'storm') return 'Station weather observations updated';
        if (action.kind === 'skidozer' || action.kind === 'cache') return 'Station equipment observations updated';
        return stationSummary(state);
      }
      if(e.mallAction)return describeMallAction(e.mallAction);
      if (e.falconwoodAction?.command === 'complete' || e.falconwoodAction?.command === 'attest' ||
          e.falconwoodAction?.command === 'progress-count' && e.moduleData && falconwoodState(e.moduleData.changes).complete) {
        return 'Falconwood mission completed';
      }
      if (e.falconwoodAction?.command === 'found') return 'Best Friend found prone';
      if (e.falconwoodAction?.command === 'start') return 'Hunt started';
      if(e.slayerAction)return describeSlayerAction(e.slayerAction,e.moduleData!.changes);
      if(e.hunterAction)return describeHunterAction(e.hunterAction,e.moduleData!.changes);
      if (e.woodsAction) return describeWoodsAction(e.woodsAction);
      if (e.wingardAction) return describeWingardAction(e.wingardAction);
      return e.moduleData ? [describeModule(e.moduleData), e.linkedModule && describeModule(e.linkedModule)].filter(Boolean).join("; ") : "";
    case "details":
      return e.volkarCard ? (e.killerCard ? "Card identified as "+e.killerCard : "Card name cleared") : "";
    default:
      return "";
  }
}
export function playStoryBeats(
  log: readonly PlayEvent[],
  selection?: ModuleSelection,
): string {
  const s = summarizePlay(log);
  if (!s.tracked) return selection?.killer===BERITH ? moduleStoryBeats(selection,s.entries) : "";
  if (selection?.killer==='Destiny') {
    // Portrait corrections supersede earlier names. Keep the actual counters separate.
    s.entries=s.entries.filter(e=>e.field!=='killerHealth' && e.momentType!=='finale' && e.momentType!=='killer-revived');
  }
  const moduleFacts = selection ? fitStoryText(moduleStoryBeats(selection, s.entries).replace(/[—–]/g, ','), 900) : '';
  // Module facts keep their existing reserved budget and never lose space to routine taps.
  const itemFacts = selection ? fitStoryFacts(moduleItemBeats(selection,s.entries).replace(/[—–]/g, ',').split('\n'), Math.max(0,900-moduleFacts.length-1)) : '';
  const moduleBeats = [moduleFacts,itemFacts].filter(Boolean).join('\n');
  const suffix = moduleBeats ? `\nModule observations:\n${moduleBeats}` : '';
  const budget = 1800 - suffix.length;
  const priorities: Partial<Record<MomentType, number>> = {
    'girl-revived': 100, 'killer-revived': 100, 'turning-point': 95,
    'ultimate-used': 90, escape: 85, finale: 80, 'dark-power': 80,
    item: 75, 'ultimate-unlocked': 60, other: 55,
  };
  const lowHealth = s.entries.filter(e => e.kind === 'state' && e.field === 'finalGirlHealth' && e.value != null && e.value > 0 && e.value <= 2)
    .sort((a,b) => a.value! - b.value!)[0];
  const highHorror = s.entries.filter(e => e.kind === 'state' && e.field === 'finalHorrorLevel' && e.value != null && e.value >= 5)
    .sort((a,b) => b.value! - a.value!)[0];
  const deaths = new Set(s.entries.filter(e => e.kind === 'killed').slice(-3));
  const rescues = new Set(s.entries.filter(e => e.kind === 'saved').slice(-2));
  const candidates = s.entries.map((e, index) => {
    let priority = e.kind === 'moment' ? priorities[e.momentType ?? 'other'] ?? 55 : 0;
    if (deaths.has(e) || rescues.has(e)) priority = 70;
    if (e.kind === 'killed' && e.victim) priority = 92;
    if (e === lowHealth || e === highHorror) priority = 40;
    if (e.kind === 'module' && e.moduleData && Object.entries(e.moduleData.changes).some(([key,value]) =>
      (/^item\..+\.status$/.test(key) && value === 'carried') ||
      (/^buddy\..+\.status$/.test(key) && value === 'defeated') ||
      (/^victim\./.test(key) && value === 'killed'))) priority = 65;
    if(e.hunterAction&&(['repair','force-mark-x','destroy-ally'].includes(e.hunterAction.command)||e.hunterAction.command==='countdown'&&hunterState(e.moduleData!.changes).phase==='mark-x'||e.hunterAction.command==='ally-health'&&e.hunterAction.value===0))priority=65;
    const razorface = razorfaceEntry(e);
    if (razorface?.kind === 'exhausted' || razorface?.kind === 'token') priority = 90;
    if (razorface?.kind === 'purge' || razorface?.kind === 'replace') priority = 74;
    if (e.wolfeAction?.command === 'ram') priority=82;
    if (e.ratchetAction?.command === 'calm') priority = 65;
    if(e.organismAction?.command==="finale"||e.organismAction?.command==="assimilate") priority=85;
    if (e.slayerAction?.command === "collapse") priority = 90;
    if (e.slayerAction?.command === "cross" || e.slayerAction?.command === "pull") priority = 65;
    if(e.mallAction?.command==='record-card')priority=55;
    if(e.mallAction?.command==='observe-escape')priority=85;
    if(e.wingardAction && ['craft','trigger'].includes(e.wingardAction.command)) priority=65;
    if(e.wingardAction?.command==='person' && e.wingardAction.boatSaved)priority=75;
    if (e.destinyAction) priority=0; // Current fates are in moduleFacts.
    const text = describeEvent(e).replace(/[—–]/g, ',');
    // A late qualification can reverse a note's meaning. Include it whole or omit it.
    return { index, priority, line: `${e.currentRound ? `Round ${e.currentRound}: ` : ''}${text}` };
  }).filter(e => e.priority > 0);
  candidates.push(...storyTransitions(s.entries, selection));
  candidates.sort((a,b) => b.priority - a.priority || b.index - a.index);
  const chosen: typeof candidates = [];
  let used = 0;
  for (const candidate of candidates) {
    // Repeated routine observations cannot displace distinct turning points.
    if (chosen.some(e => e.line === candidate.line)) continue;
    const cost = candidate.line.length + (chosen.length ? 1 : 0);
    if (used + cost > budget) continue;
    chosen.push(candidate);
    used += cost;
  }
  // Importance chooses inclusion; chronological order tells the story. These are
  // observations, never inferred causality, totals, or proof of a character's fate.
  return chosen.sort((a,b) => a.index - b.index).map(e => e.line).join('\n') + suffix;
}
export function newPlayEvent(fields: Omit<PlayEvent, "id" | "at">): PlayEvent {
  const event = { ...fields, id: crypto.randomUUID(), at: Date.now() };
  if (!isPlayEvent(event))
    throw new Error("Check the recorded values and try again.");
  return event;
}
