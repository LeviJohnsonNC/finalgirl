import { ABBEY, ABBEY_MODULE, ABBEY_ITEMS } from './abbeyCatalog.ts';
import {validAbbeyField,abbeyFacts} from './abbey.ts';
import {BERITH, BERITH_POWERS, BERITH_FINALES, berithLabel, berithFacts, validBerithChange} from './berith.ts';
import { PESADILLA, PESADILLA_MODULE, PESADILLA_ITEMS } from './pesadillaCatalog.ts';
import { pesadillaFacts, validPesadillaField } from './pesadilla.ts';
import { isVolkar, VOLKAR_MINORS, VOLKAR_POWERS, VOLKAR_FINALES, validVolkarField, huntLabel } from './volkar.ts';
import { DESTINY, DESTINY_GUIDANCE, DESTINY_MODULE, DESTINY_POWERS, destinyFacts, validDestinyField } from './destiny.ts';
import { HELLSCAPE, HELLSCAPE_MODULE, HELLSCAPE_PEOPLE, hellscapeFacts, hellscapePerson, validHellscapeObservation } from "./hellscape.ts";
import { podarchFacts, PODARCHS, PODARCH_MODULE, PODARCH_POWERS, PODARCH_FINALES, podarchMinorNames, validPodarchField } from './podarchs.ts';
import { MEGABGCON, MEGABGCON_MODULE, CON_VISUAL, CON_ITEMS } from "./megabgconCatalog.ts";
import { conFacts, type ConAction } from "./megabgcon.ts";
import { MORT, MORT_MODULE, mortFacts, type MortAction } from './mort.ts';
import { WOLFE, WOLFE_MODULE, WOLFE_ITEMS, WOLFE_VISUAL } from './wolfeCatalog.ts';
import { validWolfeField, wolfeFacts, type WolfeAction } from './wolfe.ts';
import { RATCHET_LADY, RATCHET_MODULE, RATCHET_POWERS, RATCHET_FINALES, validRatchetField } from './ratchetLady.ts';
import { STATION, STATION_MODULE, stationFacts, stationState, validStationField } from './station.ts';
import { ORGANISM, ORGANISM_MODULE, ORGANISM_FINALES, organismFacts, validOrganismField } from "./organism.ts";
import { FALCONWOOD, FALCONWOOD_MODULE, falconwoodState, falconwoodFacts, validFalconwoodField } from "./falconwood.ts";
import { MALL, MALL_MODULE, MALL_ITEMS, MALL_VISUAL, validMallField, mallFacts } from './sunnydaze.ts';
import { SLAYER, SLAYER_MODULE, SLAYER_POWERS, SLAYER_FINALES, slayerFacts, validSlayerField } from "./slayer.ts";
import { HUNTER, HUNTER_MODULE, HUNTER_POWERS, HUNTER_FINALES, validHunterField, hunterFacts } from './hunter.ts';
import { WINGARD, WINGARD_MODULE, WINGARD_ITEMS, WINGARD_VISUAL } from './wingardCatalog.ts';
import { wingardState, wingardFacts, validWingardField } from './wingardCottage.ts';
import { fitStoryText, storyVictimStatus } from './storyText.ts';
import { WOODS, WOODS_MODULE, WOODS_VISUAL, parseWoods, woodsFacts, woodsState } from "./storybookWoods.ts";
import { INTRUDERS, INTRUDER_MODULE, INTRUDER_POWERS, INTRUDER_FINALES, INTRUDER_MINORS, intruderFacts, intruderMode, validIntruderField } from "./intruders.ts";
import { WOLF, WOLF_MINORS, WOLF_POWERS, WOLF_FINALES, WOLF_VISUAL, validWolfField, wolfFacts, wolfMinorField, wolfModeLabel, wolfPowerMode, type WolfMode } from "./bigBadWolf.ts";
import {initialMarrek,validMarrekField,marrekState,marrekFacts,marrekExits,MARREK_EXITS,MARREK_VISUAL,MARREK_ITEMS} from './marrekWarehouse.ts';
import {TORMENTOR_POWERS,TORMENTOR_FINALES,TORMENTOR_TRAPS,initialTormentor,validTormentorField,tormentorState,tormentorFacts,serializeTormentor,tormentorCard} from './tormentor.ts';
import {SHADY_ITEMS,SHADY_PEOPLE,SHADY_CURSES,initialShady,validShadyField,shadyState,shadyFacts} from './shadyAcres.ts';
import { GRIMLASH_POWERS, GRIMLASH_FINALES, GRIMLASH_MINORS, GRIMLASH_HARVEST, initialGrimlash, validGrimlashField, grimlashFacts } from './grimlash.ts';
import { validKonradField, canonicalKonradSnapshot, initialKonrad, konradFacts } from './konrad.ts';
import { KONRAD_ITEMS } from './konradCatalog.ts';
import { EVOMORPH_POWERS, EVOMORPH_FINALES, EVOMORPH_AMBUSH, validEvomorphField, initialEvomorph, evomorphFacts } from './evomorph.ts';
import { validCreechField, creechFacts, creechStartingObservations, CREECH_EVENTS, CREECH_ITEMS, CREECH_PEOPLE } from './creech.ts';
import { RAZORFACE, RAZORFACE_MODULE, RAZORFACE_POWERS, RAZORFACE_FINALES, parseRazorfaceAction, describeRazorface, razorfaceFacts } from './razorface.ts';
import { BIRDS, BIRDS_MODULE, BIRDS_POWERS, BIRDS_FINALES, BIRD_WALL, birdsReview, birdsReviewText, birdsState, birdsSummary, validBirdsField } from './birds.ts';
import { POLTERGEIST_ITEMS, POLTERGEIST_POWERS, POLTERGEIST_FINALES, POLTERGEIST_MINORS, validPoltergeistField, poltergeistFacts, poltergeistPower } from './poltergeist.ts';
import { validGrovesField, grovesLabel, grovesValue, grovesFacts, GROVES_EVENTS, GROVES_ITEMS, GROVES_VISUAL, GROVES_PEOPLE } from "./groves.ts";
import { INKANYAMBA_POWERS, INKANYAMBA_FINALES, INKANYAMBA_MINOR_POWERS, validInkanyambaField, inkanyambaFacts } from "./inkanyamba.ts";
export { INKANYAMBA_POWERS, INKANYAMBA_FINALES, INKANYAMBA_MINOR_POWERS } from "./inkanyamba.ts";
import { MAPLE_EVENTS, MAPLE_PEOPLE, MAPLE_ITEMS, validMapleField, mapleLabel, mapleValue, mapleStoryFacts, mapleStartingObservations } from "./maple.ts";
import { FRIGHT_MINOR_POWERS, FRIGHT_CONDITIONS, FRIGHT_POWERS, FRIGHT_FINALES, validFrightChanges, parseFright, frightState, frightPublic, describeFright } from "./fright.ts";
export { FRIGHT_POWERS, FRIGHT_FINALES } from "./fright.ts";
import {
  CARNIVAL_EVENTS,
  CARNIVAL_TRAPS,
  CARNIVAL_ITEMS,
  CARNIVAL_ITEM_TRAPS,
  CARNIVAL_PEOPLE,
  validCarnivalField,
  carnivalStartingObservations,
  carnivalStoryFacts,
} from "./carnival.ts";
import {
  GEPPETTO_POWERS,
  GEPPETTO_FINALES,
  GEPPETTO_MINOR_POWERS,
  GEPPETTO_PUPPETS,
  validGeppettoField,
  initialGeppettoPuppets,
  geppettoPuppetCounts,
} from "./geppetto.ts";
import {
  BUDDIES,
  BILLY_FINALES,
  BILLY_POWERS,
  BUDDYLAND_EVENTS,
  BUDDYLAND_ITEMS,
  BUDDYLAND_TERRORS,
  SPECIAL_VICTIMS,
} from "./buddyland.ts";
import {
  CAMP_EVENTS,
  CAMP_ONGOING_EVENTS,
  CAMP_ITEMS,
  CAMP_TERRORS,
  CAMP_TUNNEL_ROOMS,
  CAMP_VICTIMS,
  HANS_FINALES,
  HANS_MINOR_POWERS,
  HANS_POWERS,
} from "./camp.ts";

export type ModuleValue = string | number | boolean | null;
export interface ModuleObservation {
  module: typeof ABBEY_MODULE | "berith" | typeof PESADILLA_MODULE | "volkar" | typeof DESTINY_MODULE | typeof PODARCH_MODULE | typeof HELLSCAPE_MODULE | typeof RAZORFACE_MODULE | typeof BIRDS_MODULE | typeof MEGABGCON_MODULE | typeof MORT_MODULE | typeof WOLFE_MODULE | typeof RATCHET_MODULE | typeof STATION_MODULE | typeof ORGANISM_MODULE | typeof FALCONWOOD_MODULE | typeof SLAYER_MODULE | typeof MALL_MODULE | "hunter" | typeof WINGARD_MODULE | "intruders" | "storybook-woods" | "big-bad-wolf" | "marrek" | "tormentor" | "shady-acres" | "grimlash" | "konrad" | "evomorph" | "creech" | "poltergeist" | "groves" | "inkanyamba" | "billy" | "buddyland" | "hans" | "camp" | "geppetto" | "carnival" | "fright" | "maple";
  changes: Record<string, ModuleValue>;
}
type ObservedEvent = {
  megabgconAction?: ConAction;
  mortAction?: MortAction;
  mortTokenPlaced?: boolean;
  wolfeAction?: WolfeAction;
  wolfPowerMode?: WolfMode;
  target?: string;
  originalFinaleName?: string;
  intruderFinale?: string;
  intruderPower?: string;
  inkanyambaReference?: true;
  grovesReference?: true;
  linkedModule?: ModuleObservation;
  id?: string;
  kind: string;
  moduleData?: ModuleObservation;
  momentType?: string;
  killerCard?: string;
  detail?: string;
  victim?: string;
  quantity?: number;
};

/** Only owner-verified catalogs. Other killers can still record an unnamed reveal. */
export function killerMomentCards(killer: string, type: string) {
  if (killer===BERITH) return type==='dark-power'?BERITH_POWERS:type==='finale'?BERITH_FINALES:[];
  if (isVolkar(killer)) return type==='dark-power' ? VOLKAR_POWERS : type==='finale' ? VOLKAR_FINALES : [];
  if (killer === DESTINY) return type==='dark-power' ? DESTINY_POWERS : [];
  if (killer === PODARCHS) return type === 'dark-power' ? PODARCH_POWERS : type === 'finale' ? PODARCH_FINALES : [];
  if (killer === RATCHET_LADY) return [...(type === "dark-power" ? RATCHET_POWERS : type === "finale" ? RATCHET_FINALES : [])].sort((a,b) => a.name.localeCompare(b.name));
  if (killer === SLAYER) return [...(type === "dark-power" ? SLAYER_POWERS : type === "finale" ? SLAYER_FINALES : [])].sort((a,b) => a.name.localeCompare(b.name));
  if (killer === HUNTER) return [...(type==="dark-power"?HUNTER_POWERS:type==="finale"?HUNTER_FINALES:[])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === ORGANISM) return type==="finale" ? [...ORGANISM_FINALES].sort((a,b)=>a.name.localeCompare(b.name)) : [];
  if (killer === INTRUDERS) return [...(type==="dark-power"?INTRUDER_POWERS:type==="finale"?INTRUDER_FINALES:[])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === WOLF) return [...(type === "dark-power" ? WOLF_POWERS : type === "finale" ? WOLF_FINALES : [])].sort((a,b) => a.name.localeCompare(b.name));
  if(killer==='The Tormentor')return [...(type==='dark-power'?TORMENTOR_POWERS:type==='finale'?TORMENTOR_FINALES:[])].sort((a,b)=>a.name.localeCompare(b.name));
  if(killer==='Grimlash')return [...(type==='dark-power'?GRIMLASH_POWERS:type==='finale'?GRIMLASH_FINALES:[])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === "Evomorph") return [...(type === "dark-power" ? EVOMORPH_POWERS : type === "finale" ? EVOMORPH_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === RAZORFACE) return [...(type === "dark-power" ? RAZORFACE_POWERS : type === "finale" ? RAZORFACE_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === BIRDS) return [...(type === "dark-power" ? BIRDS_POWERS : type === "finale" ? BIRDS_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === "Poltergeist") return [...(type === "dark-power" ? POLTERGEIST_POWERS : type === "finale" ? POLTERGEIST_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === "Inkanyamba") return [...(type === "dark-power" ? INKANYAMBA_POWERS : type === "finale" ? INKANYAMBA_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === "Dr. Fright") return [...(type === "dark-power" ? FRIGHT_POWERS : type === "finale" ? FRIGHT_FINALES : [])].sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === "Geppetto")
    return [
      ...(type === "dark-power"
        ? GEPPETTO_POWERS
        : type === "finale"
          ? GEPPETTO_FINALES
          : []),
    ].sort((a, b) => a.name.localeCompare(b.name));
  if (killer === "Hans")
    return (
      type === "dark-power"
        ? [...HANS_POWERS]
        : type === "finale"
          ? [...HANS_FINALES]
          : []
    ).sort((a, b) => a.name.localeCompare(b.name));
  const cards =
    killer !== "Billy the Bear"
      ? []
      : type === "dark-power"
        ? [...BILLY_POWERS]
        : type === "finale"
          ? [...BILLY_FINALES]
          : [];
  return cards.sort((a, b) => a.name.localeCompare(b.name));
}
export interface ModuleSelection {
  killer: string;
  location: string;
}
/** Verified starting observations only. Board choices and immediate effects stay manual. */
export function startingEventObservations(selection: {
  location: string;
  startingEvent?: string | null;
}): ModuleObservation[] {
  const { location, startingEvent } = selection;
  if (!startingEvent) return [];
  if (location === "Camp Happy Trails") {
    const victim = CAMP_VICTIMS.find(
      (victim) => victim.event === startingEvent,
    );
    if (victim)
      return [
        { module: "camp", changes: { [`victim.${victim.id}`]: "in-play" } },
      ];
    const event = CAMP_ONGOING_EVENTS.find(
      (event) => event.name === startingEvent,
    );
    if (event)
      return [{ module: "camp", changes: { [`event.${event.id}`]: "active" } }];
  }
  if (location === "Buddyland") {
    const victim = SPECIAL_VICTIMS.find(
      (victim) => victim.event === startingEvent,
    );
    if (victim)
      return [
        {
          module: "buddyland",
          changes: { [`victim.${victim.id}`]: "on-board" },
        },
      ];
  }
  return [];
}
export type ModuleState = Record<string, ModuleValue>;
const oneOf = (value: unknown, options: readonly unknown[]) =>
  value === null || options.includes(value);
const count = (value: unknown, max: number) =>
  value === null ||
  (typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= max);
const text = (value: unknown) =>
  value === null || (typeof value === "string" && value.length <= 240);
const member = (list: readonly { id: string }[], id: string) =>
  list.some((item) => item.id === id);
function validField(
  module: ModuleObservation["module"],
  key: string,
  value: unknown,
) {
  if (module === WOLFE_MODULE) return validWolfeField(key,value);
  if (module==='volkar') return validVolkarField(key,value);
  if (module === DESTINY_MODULE) return validDestinyField(key,value);
  if (module === PODARCH_MODULE) return validPodarchField(key,value);
  if (module === RATCHET_MODULE) return validRatchetField(key,value);
  if (module === ABBEY_MODULE) return validAbbeyField(key,value);
  if (module === PESADILLA_MODULE) return validPesadillaField(key, value);
  if (module === MALL_MODULE) return validMallField(key,value);
  if (module === FALCONWOOD_MODULE) return validFalconwoodField(key, value);
  if (module === STATION_MODULE) return validStationField(key,value);
  if (module === ORGANISM_MODULE) return validOrganismField(key,value);
  if (module === SLAYER_MODULE) return validSlayerField(key,value);
  if (module === HUNTER_MODULE) return validHunterField(key,value);
  if (module === INTRUDER_MODULE) return validIntruderField(key,value);
  if (module === "big-bad-wolf") return validWolfField(key, value);
  if (module === 'shady-acres') return validShadyField(key,value);
  if (module === WOODS_MODULE) return key === "snapshot" && parseWoods(value) !== null;
  if(module===WINGARD_MODULE)return validWingardField(key,value);
  if(module==='marrek')return validMarrekField(key,value);
  if(module==='tormentor')return validTormentorField(key,value);
  if (module === "grimlash") return validGrimlashField(key,value);
  if (module === "konrad") return validKonradField(key,value);
  if (module === "evomorph") return validEvomorphField(key,value);
  if (module === "creech") return validCreechField(key,value);
  if (module === BIRDS_MODULE) return validBirdsField(key,value);
  if (module === "poltergeist") return validPoltergeistField(key,value);
  if (module === "groves") return validGrovesField(key, value);
  if (module === "inkanyamba") return validInkanyambaField(key, value);
  if (module === "maple") return validMapleField(key, value);
  if (module === "carnival") return validCarnivalField(key, value);
  if (module === "geppetto") return validGeppettoField(key, value);
  const [group, id, field] = key.split(".");
  if (module === "hans") {
    if (key === "secondPower")
      return oneOf(
        value,
        HANS_POWERS.map((c) => c.name),
      );
    return (
      /^minor\.[a-z-]+\.health$/.test(key) &&
      member(HANS_MINOR_POWERS, id) &&
      count(value, 2)
    );
  }
  if (module === "camp") {
    if (/^tunnel\.(a|b)$/.test(key)) return oneOf(value, CAMP_TUNNEL_ROOMS);
    if (
      group === "victim" &&
      key.split(".").length === 2 &&
      member(CAMP_VICTIMS, id)
    )
      return oneOf(value, ["in-play", "saved", "killed", "untracked"]);
    if (
      group === "event" &&
      key.split(".").length === 2 &&
      member(CAMP_EVENTS, id)
    )
      return oneOf(value, ["active", "resolved"]);
    return false;
  }
  if (key === "lastTerror")
    return (
      value === null ||
      BUDDYLAND_TERRORS.some(
        (c) =>
          c.name === value &&
          (module === "billy" ? "killer" in c : "location" in c),
      )
    );
  if (module === "billy") {
    if (key === "powerSourcesReady") return value === true;
    if (key === "rosterComplete") return oneOf(value, [true, false]);
    if (key === "finale")
      return oneOf(
        value,
        BILLY_FINALES.map((c) => c.id),
      );
    if (key === "billyStatus") return oneOf(value, ["active", "defeated"]);
    if (/^bloodlust\.[1-6]$/.test(key)) return text(value);
    if (/^source\.[1-5]\.(status|room)$/.test(key))
      return field === "room"
        ? text(value)
        : oneOf(value, ["active", "inactive", "set-aside"]);
    if (
      group === "buddy" &&
      member(BUDDIES, id) &&
      key.split(".").length === 3
    ) {
      if (field === "health") return count(value, 99);
      if (field === "status")
        return oneOf(value, ["active", "defeated", "removed"]);
      if (field === "withBilly" || field === "waiting")
        return oneOf(value, [true, false]);
      if (field === "room") return text(value);
    }
    if (
      group === "power" &&
      member(BILLY_POWERS, id) &&
      key.split(".").length === 3
    ) {
      if (field === "active" || field === "revealed")
        return oneOf(value, [true, false]);
      const power = BILLY_POWERS.find((p) => p.id === id);
      if (field === "health" && power && "health" in power)
        return count(value, power.health);
    }
  } else {
    if (key === "collapseRoom") return text(value);
    if (
      group === "event" &&
      key.split(".").length === 2 &&
      member(BUDDYLAND_EVENTS, id)
    )
      return oneOf(value, ["active", "resolved"]);
    if (
      group === "victim" &&
      key.split(".").length === 2 &&
      member(SPECIAL_VICTIMS, id)
    )
      return oneOf(value, ["on-board", "saved", "killed", "away"]);
    if (
      group === "item" &&
      member(BUDDYLAND_ITEMS, id) &&
      key.split(".").length === 3
    ) {
      if (field === "status") return oneOf(value, ["carried", "discarded"]);
      if (field === "room") return text(value);
      const item = BUDDYLAND_ITEMS.find((i) => i.id === id);
      if (field === "uses" && item && "uses" in item)
        return count(value, item.uses);
    }
  }
  return false;
}
export function validModuleObservation(
  input: unknown,
): input is ModuleObservation {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const m = input as ModuleObservation;
  if (
    ![ABBEY_MODULE, "berith", PESADILLA_MODULE, "volkar", DESTINY_MODULE, PODARCH_MODULE, HELLSCAPE_MODULE, RAZORFACE_MODULE, BIRDS_MODULE, MEGABGCON_MODULE, MORT_MODULE, WOLFE_MODULE, RATCHET_MODULE, STATION_MODULE, ORGANISM_MODULE, FALCONWOOD_MODULE, SLAYER_MODULE, MALL_MODULE, HUNTER_MODULE, WINGARD_MODULE, "intruders", "storybook-woods", "big-bad-wolf", "marrek", "tormentor", "shady-acres", "grimlash", "konrad", "evomorph", "creech", "poltergeist", "groves", "inkanyamba", "billy", "buddyland", "hans", "camp", "geppetto", "carnival", "fright", "maple"].includes(
      m.module,
    ) ||
    !m.changes ||
    typeof m.changes !== "object" ||
    Array.isArray(m.changes)
  )
    return false;
  const entries = Object.entries(m.changes);
  if(m.module==='berith') return validBerithChange(m.changes);
  if (m.module === HELLSCAPE_MODULE) return validHellscapeObservation(m.changes);
  if (m.module === RAZORFACE_MODULE) return entries.length === 1 && parseRazorfaceAction(m.changes.action) !== null;
  if (m.module === MEGABGCON_MODULE) return entries.length === 1 && m.changes.recorded === true;
  if (m.module === MORT_MODULE) return entries.length === 1 && (m.changes.recorded === true || m.changes.initialized === true);
  if (m.module === "fright") return validFrightChanges(m.changes);
  return (
    entries.length > 0 &&
    entries.length <= 20 &&
    entries.every(([key, value]) => validField(m.module, key, value))
  );
}
/** Pass already reduced entries so undo/restore uses the same semantics everywhere. */
export function moduleState(
  entries: readonly ObservedEvent[],
  module: ModuleObservation["module"],
): ModuleState {
  if (module === BIRDS_MODULE) return birdsState(entries);
  if (module === "fright") { const state=frightState(entries); if(!state) return {}; const {eventId:_id,...snapshot}=state; return {snapshot:JSON.stringify(snapshot),sleep:state.sleep,mode:state.mode,progress:state.path.length,...frightPublic(entries)}; }
  const state: ModuleState = {};
  if (module === INTRUDER_MODULE || module === ORGANISM_MODULE) {
    for (const event of entries) {
      if (event.moduleData?.module !== module) continue;
      for (const [key,value] of Object.entries(event.moduleData.changes)) {
        if (value===null) delete state[key];
        else state[key]=value;
      }
    }
    if (module === ORGANISM_MODULE) return state;
    const finale=entries.find(e=>e.kind==='moment'&&e.momentType==='finale');
    const power=entries.find(e=>e.kind==='moment'&&e.momentType==='dark-power');
    if (finale || Object.keys(state).length) state.mode=intruderMode(entries);
    if (INTRUDER_FINALES.some(c=>c.name===finale?.killerCard)) state.finale=finale!.killerCard!;
    if (INTRUDER_POWERS.some(c=>c.name===power?.killerCard)) state.power=power!.killerCard!;
    return state;
  }
  if (module === "big-bad-wolf") {
    for (const event of entries) {
      if (event.moduleData?.module !== module) continue;
      for (const [key, value] of Object.entries(event.moduleData.changes)) {
        if (value === null) delete state[key];
        else state[key] = value;
      }
    }
    const reveal = entries.find(e => e.kind === "moment" && e.momentType === "dark-power");
    const finale = entries.find(e => e.kind === "moment" && e.momentType === "finale");
    if (reveal) {
      state.powerRevealed = true;
      const namedMode = reveal.wolfPowerMode ?? wolfPowerMode(reveal.killerCard ?? "");
      if (namedMode) state.mode = namedMode;
      else if (state.mode === "track") delete state.mode;
      const power = WOLF_POWERS.find(card => card.name === reveal.killerCard);
      if (power) state.power = power.name;
    }
    const knownFinale = WOLF_FINALES.find(card => card.name === finale?.killerCard);
    if (knownFinale) state.finale = knownFinale.name;
    return state;
  }
  for (const e of entries) {
    if (module === PESADILLA_MODULE && (
      e.moduleData?.module === 'poltergeist' && e.moduleData.changes.minorsRemoved === true ||
      e.moduleData?.module === RAZORFACE_MODULE && parseRazorfaceAction(e.moduleData.changes.action)?.kind === 'purge'
    ) && state.minor !== undefined) state.minor = 0;
    if (module==='volkar' && e.kind==='moment' && e.momentType==='finale' &&
        e.originalFinaleName===e.killerCard && (e.killerCard==='Rampage' || e.killerCard==='Self-Destruct')) {
      state.hunt='visible';
      if (e.killerCard==='Self-Destruct') state.countdown=3;
    }
    if (module === PODARCH_MODULE && e.kind === 'moment' && e.momentType === 'finale') {
      for (const id of Object.keys(podarchMinorNames)) if (state[id] === 'active') state[id] = 'removed';
    }
    if(module==='grimlash'&&e.kind==='moment') {if(e.momentType==='dark-power') {state.powerRevealed=true;state.power=GRIMLASH_POWERS.find(c=>c.name===e.killerCard)?.id??null;} if(e.momentType==='finale') {state.finaleRevealed=true;state.finale=GRIMLASH_FINALES.find(c=>c.name===e.killerCard)?.id??null;}}
    if(module === "evomorph" && e.kind === "moment") {if(e.momentType === "dark-power") {state.powerRevealed=true; state.power=EVOMORPH_POWERS.find(c=>c.name===e.killerCard)?.id??null;}if(e.momentType === "finale") {state.finaleRevealed=true;state.finale=EVOMORPH_FINALES.find(c=>c.name===e.killerCard)?.id??null;}}
    if (module === "groves" && e.kind === "moment" && e.momentType === "finale") state.finaleRevealed = true;
    if (module === "inkanyamba" && e.kind === "moment") {
      if (e.momentType === "dark-power") { state.powerRevealed = true; state.power = INKANYAMBA_POWERS.find(c => c.name === e.killerCard)?.id ?? null; }
      if (e.momentType === "finale") { state.finaleRevealed = true; state.finale = INKANYAMBA_FINALES.find(c => c.name === e.killerCard)?.id ?? null; }
    }
    if (module === "geppetto" && e.kind === "moment") {
      if (e.momentType === "finale") {
        state.finaleRevealed = true;
        const card = GEPPETTO_FINALES.find((c) => c.name === e.killerCard);
        if (card) state.finale = card.id;
      }
      if (e.momentType === "dark-power") {
        state.powerRevealed = true;
        const card = GEPPETTO_POWERS.find((c) => c.name === e.killerCard);
        if (card) state.power = card.id;
      }
    }
    if (module === "hans" && e.kind === "moment" && e.killerCard) {
      if (
        e.momentType === "dark-power" &&
        HANS_POWERS.some((c) => c.name === e.killerCard)
      )
        state.power = e.killerCard;
      if (
        e.momentType === "finale" &&
        HANS_FINALES.some((c) => c.name === e.killerCard)
      )
        state.finale = e.killerCard;
    }
    // Moment details have already been reduced with undo/restore and corrections.
    // A remembered reveal is evidence of a reveal, not proof the power is still active.
    if (module === "billy" && e.kind === "moment" && e.killerCard) {
      if (e.momentType === "finale") {
        const finale = BILLY_FINALES.find((c) => c.name === e.killerCard);
        if (finale) state.finale = finale.id;
      } else if (e.momentType === "dark-power") {
        const power = BILLY_POWERS.find((c) => c.name === e.killerCard);
        if (power) state[`power.${power.id}.revealed`] = true;
      }
    }
    const observation = e.moduleData?.module === module ? e.moduleData : ["groves","creech"].includes(e.moduleData?.module ?? "") && e.linkedModule?.module === module ? e.linkedModule : undefined;
    if ((e.kind !== "module" && !(module===DESTINY_MODULE && (e.kind==="saved" || e.kind==="killed")) && !([PODARCH_MODULE, PESADILLA_MODULE].includes(module) && e.kind==="saved") && !(module===WOLFE_MODULE&&e.kind==='killed'&&e.wolfeAction?.command==='ram')) || !validModuleObservation(observation)) continue;
    if(module==='volkar' && 'countdown' in observation.changes &&
        !entries.some(reveal=>reveal.id===e.target && reveal.kind==='moment' && reveal.momentType==='finale' && reveal.killerCard==='Self-Destruct')) continue;
    if (module === PODARCH_MODULE && typeof observation.changes.leader === "number" && observation.changes.leader > 0) delete state.leaderFinal;
    for (const [key, value] of Object.entries(observation.changes)) {
      if (value === null) delete state[key];
      else state[key] = value;
    }
  }
  return state;
}
function fieldLabel(module: ModuleObservation["module"], key: string) {
  if(module==='volkar') return ({hunt:'Hunt',shield:'Energy Shield Health',collector:'Collector Health',evasion:'Evasion Health',countdown:'Countdown remaining'})[key] ?? key;
  if (module === "creech") return key.replace(/\./g," ");
  if (module === "poltergeist") return key === "carolyn" ? "Carolyn" : key === "floppy" ? "Mr. Floppy" : POLTERGEIST_MINORS.find(p=>key===`minor.${p.id}`)?.name ?? key;
  if (module === "groves") return grovesLabel(key);
  if (module === "inkanyamba") return key === "wrath" ? "Killer Wrath" : key === "miracleResolved" ? "We Need a Miracle Wrath recorded" : `${INKANYAMBA_MINOR_POWERS.find(p => key === `minor.${p.id}.health`)?.name ?? key} Health`;
  if (module === "maple") return mapleLabel(key);
  if (module === "carnival") {
    const [group, id, field] = key.split(".");
    if (group === "trap")
      return `${CARNIVAL_TRAPS.find((t) => t.id === id)?.name ?? id}${field === "space" ? " space" : ""}`;
    if (group === "event")
      return CARNIVAL_EVENTS.find((e) => e.id === id)?.name ?? key;
    if (group === "person")
      return CARNIVAL_PEOPLE.find((p) => p.id === id)?.name ?? key;
    if (group === "condition")
      return `${CARNIVAL_ITEM_TRAPS.find((t) => t.id === id)?.name ?? id} attached`;
    return (
      (
        {
          werewolf: "Werewolf",
          zappo: "Zappo",
          cart: "Golf Cart",
          searchPenalty: "Lasting Search penalty",
          lastTerrorTrap: "Terror Trap card",
          terrorTrapOutcome: "Terror Trap outcome",
          lastEncounter: "Item Trap encountered",
          encounterOutcome: "Encounter outcome",
        } as Record<string, string>
      )[key] ?? key
    );
  }
  if (module === "geppetto") {
    const [, id, field] = key.split(".");
    if (key.startsWith("minor."))
      return `${GEPPETTO_MINOR_POWERS.find((p) => p.id === id)?.name ?? id} Health`;
    return `Puppet ${id}${field === "protectionUsed" ? " first-hit protection used" : ""}`;
  }
  if (module === "hans")
    return key === "secondPower"
      ? "Second Dark Power revealed"
      : `${HANS_MINOR_POWERS.find((c) => key === `minor.${c.id}.health`)?.name ?? key} Health`;
  if (module === "camp") {
    const [group, id] = key.split(".");
    return group === "victim"
      ? (CAMP_VICTIMS.find((c) => c.id === id)?.name ?? key)
      : group === "event"
        ? (CAMP_EVENTS.find((c) => c.id === id)?.name ?? key)
        : `Secret Tunnel endpoint ${id.toUpperCase()}`;
  }
  if (key === "powerSourcesReady") return "Power sources initialized";
  const [group, id, field] = key.split(".");
  if (group === "source")
    return `Power Source ${id}${field === "room" ? " location" : ""}`;
  if (group === "bloodlust") return `Revealed Bloodlust token ${id}`;
  if (group === "buddy")
    return `${BUDDIES.find((b) => b.id === id)?.name ?? id} ${field === "withBilly" ? "shares Billy’s space" : field === "waiting" ? "awaits activation" : field}`;
  if (group === "power")
    return `${BILLY_POWERS.find((c) => c.id === id)?.name ?? id} ${field === "health" ? "Health" : ""}`.trim();
  if (group === "event")
    return BUDDYLAND_EVENTS.find((c) => c.id === id)?.name ?? id;
  if (group === "item")
    return `${BUDDYLAND_ITEMS.find((c) => c.id === id)?.name ?? id} ${field === "uses" ? "uses remaining" : field}`;
  if (group === "victim")
    return SPECIAL_VICTIMS.find((v) => v.id === id)?.name ?? id;
  return key === "rosterComplete"
    ? "Buddy roster complete"
    : key === "lastTerror"
      ? "Terror drawn"
      : key === "finale"
        ? "Revealed Finale"
        : key === "billyStatus"
          ? "Billy"
          : "Broken token location";
}
function valueLabel(key: string, value: ModuleValue) {
  if (value === null) return "unrecorded";
  if (key === "lastTerrorTrap")
    return CARNIVAL_TRAPS.find((t) => t.id === value)?.name ?? String(value);
  if (key === "terrorTrapOutcome" || key === "encounterOutcome")
    return (
      (
        {
          "canceled-footage": "canceled with Found Footage",
          "avoided-zappo": "avoided using Zappo",
          resolved: "effects resolved",
          placed: "token placed",
        } as Record<string, string>
      )[String(value)] ?? String(value)
    );
  if (key === "finale")
    return BILLY_FINALES.find((c) => c.id === value)?.name ?? String(value);
  if (typeof value === "boolean") return value ? "yes" : "no";
  return String(value);
}
export function describeModule(observation: ModuleObservation) {
  if (observation.module === INTRUDER_MODULE) {
    const names:Record<string,string>={trish:'Trish',baghead:'Baghead',zeke:'Zeke',none:'None'};
    return Object.entries(observation.changes).map(([key,value])=>{
      if (key==='active') return `Active Killer: ${names[String(value)] ?? 'unrecorded'}`;
      if (key==='spent') return 'Won’t Stay Down used';
      const [id,field]=key.split('.');
      const minor=INTRUDER_MINORS.find(card=>card.id===field);
      return minor?`${minor.name}: ${value??'unrecorded'} Health`:`${names[id]} ${field}: ${value??'unrecorded'}`;
    }).join(' · ');
  }
  if (observation.module === FALCONWOOD_MODULE) return falconwoodFacts(falconwoodState(observation.changes)) || "Falconwood updated";
  if (observation.module === SLAYER_MODULE) return slayerFacts(observation.changes) || "Dimension Tracker recorded";
  if (observation.module === ABBEY_MODULE) return abbeyFacts(observation.changes);
  if (observation.module === PESADILLA_MODULE) return pesadillaFacts(observation.changes);
  if (observation.module === MALL_MODULE) return mallFacts(observation.changes);
  if (observation.module === HUNTER_MODULE) {
    return observation.changes.snapshot ? hunterFacts(observation.changes) : Object.entries(observation.changes).map(([key,value])=>`${key}: ${value??'unrecorded'}`).join('; ');
  }
  if (observation.module === "big-bad-wolf") {
    return Object.entries(observation.changes).map(([key, value]) => {
      if (key === "mode") return wolfModeLabel(value);
      const card = WOLF_MINORS.find(p => wolfMinorField(p.id) === key);
      return `${card?.name ?? key} · ${value === null ? "health unrecorded" : `${value}/2 Health`}`;
    }).join(", ");
  }
  if (observation.module === WOODS_MODULE) return woodsFacts(woodsState(observation.changes)).join(" ") || "Storybook Woods observations recorded";
  if(observation.module===WINGARD_MODULE)return wingardFacts(wingardState(observation.changes)).join(' ') || 'Cottage workbench updated';
  if(observation.module==='marrek')return marrekFacts(marrekState(observation.changes)).join(' ');
  if(observation.module==='tormentor')return tormentorFacts(tormentorState(observation.changes));
  if(observation.module==='shady-acres')return shadyFacts(shadyState(observation.changes)).join(' ')||'Shady Acres observations recorded';
  if(observation.module==='grimlash')return Object.entries(observation.changes).filter(([k])=>k!=='initialized').map(([k,v])=>`${k.replace(/\./g,' ')}: ${GRIMLASH_HARVEST.find(c=>c.id===v)?.name??v??'not recorded'}`).join('; ');
  if(observation.module === "konrad") return konradFacts(observation.changes).join(" ") || "USS Konrad state recorded";
  if(observation.module === "evomorph") return evomorphFacts(observation.changes);
  if(observation.module==='creech')return creechFacts(observation.changes).join(' ') || Object.entries(observation.changes).filter(([k])=>k!=='initialized').map(([k,v])=>`${k.replace(/\./g,' ')}: ${v??'not recorded'}`).join('; ');
  if (observation.module === HELLSCAPE_MODULE) {
    return hellscapeFacts(observation.changes) ||
      `${hellscapePerson(Object.keys(observation.changes)[0])?.name ?? HELLSCAPE} record cleared`;
  }
  if(observation.module==='berith'){
    const c=observation.changes;
    if(c.revived)return 'Possessed Ursula revived with '+c.revived+' Health';
    if(c.count!==undefined && !c.side)return 'Divine Blessings · '+c.count+'/7';
    if(c.fate || c.side)return berithLabel(c);
    return berithFacts(c) || 'Minor Power record cleared';
  }
  if (observation.module === RAZORFACE_MODULE) {
    const action = parseRazorfaceAction(observation.changes.action);
    return action ? describeRazorface(action) : 'Razorface observation';
  }
  if (observation.module === DESTINY_MODULE) return destinyFacts(observation.changes);
  if (observation.module === BIRDS_MODULE) {
    const review = birdsReview(observation.changes);
    if (review) return birdsReviewText(review);
    if (observation.changes.wall !== undefined) return typeof observation.changes.wall === 'number' ? `Bird Wall: ${observation.changes.wall}/5` : 'Bird Wall updated';
    return 'Special Victim progress updated';
  }
  if(observation.module==='poltergeist')return Object.entries(observation.changes).filter(([k])=>!['initialized','minorsRemoved'].includes(k)).map(([k,v])=>`${fieldLabel('poltergeist',k)}: ${v===null?'not recorded':String(v).replace(/-/g,' ')}`).join('; ');
  if (observation.module === "groves") return Object.entries(observation.changes).map(([key,value])=>`${grovesLabel(key)}: ${grovesValue(key,value)}`).join("; ");
  if (observation.module === "maple") return Object.entries(observation.changes).map(([key,value])=>`${mapleLabel(key)}: ${mapleValue(key,value)}`).join("; ");
  if (observation.module === "fright") { const s=parseFright(observation.changes.snapshot); return s ? describeFright(s) : "Dr. Fright observation"; }
  return Object.entries(observation.changes)
    .map(
      ([key, value]) =>
        `${fieldLabel(observation.module, key)}: ${valueLabel(key, value)}`,
    )
    .join("; ");
}
export function moduleContext(
  selection: ModuleSelection,
  entries: readonly ObservedEvent[],
  includeWolf = true,
  includeWolfe = true,
) {
  const context: Record<string, ModuleState> = {};
  if(selection.killer===BERITH){
    const facts=berithFacts(moduleState(entries,'berith'));
    if(facts)context.berith={facts};
  }
  if (isVolkar(selection.killer)) {
    const state=moduleState(entries,'volkar');
    for(const reveal of entries.filter(e=>e.kind==='moment' && e.killerCard && ['dark-power','finale'].includes(e.momentType ?? ''))) {
      if(killerMomentCards(selection.killer,reveal.momentType!).some(card=>card.name===reveal.killerCard)) state[reveal.momentType!]=reveal.killerCard!;
    }
    if(Object.keys(state).length) context.volkar=state;
  }
  if (selection.killer === DESTINY) {
    const fields=moduleState(entries,DESTINY_MODULE);
    if (Object.keys(fields).length) context.destiny=fields;
  }
  if (selection.killer === PODARCHS) {
    const fields = moduleState(entries,PODARCH_MODULE);
    if (Object.keys(fields).length) context[PODARCH_MODULE] = fields;
  }
  if (selection.location === MEGABGCON) {
    const facts = conFacts(entries);
    if (facts) context[MEGABGCON_MODULE] = { facts };
  }
  if(includeWolfe && selection.location===WOLFE) {
    const facts=wolfeFacts(moduleState(entries,WOLFE_MODULE));
    if(facts) context[WOLFE_MODULE]={facts};
  }
  if (selection.location===ABBEY && entries.some(e=>e.moduleData?.module===ABBEY_MODULE)) context[ABBEY_MODULE]={facts:abbeyFacts(moduleState(entries,ABBEY_MODULE))};
  if (selection.location===PESADILLA && entries.some(e=>e.moduleData?.module===PESADILLA_MODULE)) context[PESADILLA_MODULE]={facts:pesadillaFacts(moduleState(entries,PESADILLA_MODULE))};
  if (selection.location===MALL && entries.some(e=>e.moduleData?.module===MALL_MODULE)) context[MALL_MODULE]={facts:mallFacts(moduleState(entries,MALL_MODULE))};
  if (selection.killer === MORT && mortFacts(entries)) context.mort = {facts:mortFacts(entries)};
  if (selection.killer === SLAYER && entries.some(e => e.moduleData?.module === SLAYER_MODULE)) {
    context.slayer = { facts: slayerFacts(moduleState(entries, SLAYER_MODULE)) };
  }
  if (selection.killer === HUNTER && entries.some(e=>e.moduleData?.module===HUNTER_MODULE)) {
    context.hunter={facts:hunterFacts(moduleState(entries,HUNTER_MODULE),entries)};
  }
  if (includeWolf && selection.killer === WOLF) {
    const wolf = moduleState(entries, "big-bad-wolf");
    if (Object.keys(wolf).length) context["big-bad-wolf"] = wolf;
  }
  if (selection.location === WOODS && entries.some(entry => entry.moduleData?.module === WOODS_MODULE)) {
    context[WOODS_MODULE] = moduleState(entries, WOODS_MODULE);
  }
  if(selection.location==='Marrek Warehouse'&&entries.some(e=>e.moduleData?.module==='marrek')){const s=marrekState(moduleState(entries,'marrek'));s.exits=marrekExits(s,entries);delete s.initialized;context.marrek={snapshot:JSON.stringify(s)};}
  if(selection.killer==='The Tormentor'&&entries.some(e=>e.moduleData?.module==='tormentor'))context.tormentor={snapshot:serializeTormentor(tormentorState(moduleState(entries,'tormentor'))),power:tormentorCard(entries,'dark-power')??null,finale:tormentorCard(entries,'finale')??null};
  if(context.marrek&&context.tormentor){const t=tormentorState(context.tormentor),locks=marrekExits(marrekState(context.marrek));t.exits=Object.fromEntries(MARREK_EXITS.map(e=>[e.name,locks[e.id]]));context.tormentor.snapshot=serializeTormentor(t);}
  if(selection.location==='Shady Acres'&&entries.some(e=>e.moduleData?.module==='shady-acres')) {const s=shadyState(moduleState(entries,'shady-acres'));delete s.initialized;context.shady={snapshot:JSON.stringify(s)};}
  if(selection.killer==='Grimlash'&&entries.some(e=>e.moduleData?.module==='grimlash')) {const s=moduleState(entries,'grimlash');delete s.initialized;context.grimlash=s;}
  if(selection.location === "USS Konrad" && entries.some(e=>e.moduleData?.module === "konrad")) context.konrad={snapshot:canonicalKonradSnapshot(moduleState(entries,"konrad").snapshot)!};
  if(selection.killer === "Evomorph" && entries.some(e=>e.moduleData?.module === "evomorph")) {const s=moduleState(entries,"evomorph");delete s.initialized;context.evomorph=s;}
  if (selection.killer === "Dr. Fright") { const facts=frightPublic(entries); if(facts) context.fright=facts; }
  if (selection.killer === RAZORFACE) {
    const facts = razorfaceFacts(entries.filter((entry): entry is typeof entry & {id:string} => typeof entry.id === 'string'));
    if (facts) context.razorface = {facts};
  }
  for (const module of [
    "creech",
    "poltergeist",
    BIRDS_MODULE,
    "groves",
    "inkanyamba",
    "billy",
    "buddyland",
    "hans",
    "camp",
    "geppetto",
    "carnival",
    "maple",
  ] as const) {
    const applies =
      module === BIRDS_MODULE ? selection.killer === BIRDS : module === "creech" ? selection.location === "Creech Manor" : module === "poltergeist" ? selection.killer === "Poltergeist" : module === "groves" ? selection.location === "Sacred Groves" : module === "inkanyamba" ? selection.killer === "Inkanyamba" : module === "maple" ? selection.location === "Maple Lane" : module === "carnival"
        ? selection.location === "Carnival of Blood"
        : module === "geppetto"
          ? selection.killer === "Geppetto"
          : module === "billy"
            ? selection.killer === "Billy the Bear"
            : module === "hans"
              ? selection.killer === "Hans"
              : module === "camp"
                ? selection.location === "Camp Happy Trails"
                : selection.location === "Buddyland";
    if (!applies) continue;
    // Older generic Inkanyamba reveals had no module context. Do not change
    // historical death fingerprints until an explicit owner observation exists.
    if (module === "inkanyamba" && !entries.some(e => (e.kind === "module" && (e.moduleData?.module === "inkanyamba" || e.linkedModule?.module === "inkanyamba")) || e.inkanyambaReference === true)) continue;
    if (module === "groves" && !entries.some(e => (e.kind === "module" && e.moduleData?.module === "groves") || e.grovesReference === true)) continue;
    if (module === "creech" && !entries.some(e=>e.kind==="module"&&e.moduleData?.module==="creech")) continue;
    if (module === "poltergeist" && !entries.some(e=>e.kind==='module'&&(e.moduleData?.module==='poltergeist'||e.linkedModule?.module==='poltergeist'))) continue;
    const state = moduleState(entries, module);
    if (module === 'creech') delete state.initialized;
    if (module === 'poltergeist') { delete state.initialized; const power=poltergeistPower(entries);state.powerKnown=power.known;state.epicRequired=power.known?power.epic:null; }
    if (module === "groves") { delete state.holyManProvisional; }
    // A UI initialization marker is not a game fact or part of a death fingerprint.
    delete state.powerSourcesReady;
    if (module === "inkanyamba") delete state.miracleResolved;
    if (
      module === "hans" &&
      (state.finale !== "Dark, Darker, Darkest" ||
        state.secondPower === state.power)
    )
      delete state.secondPower;
    if (module === "camp" && state["event.secret-tunnel"] !== "active") {
      delete state["tunnel.a"];
      delete state["tunnel.b"];
    }
    if (module === "camp" && state["tunnel.a"] === state["tunnel.b"])
      delete state["tunnel.b"];
    if (module === "carnival")
      for (const trap of CARNIVAL_TRAPS)
        if (state[`trap.${trap.id}.status`] !== "placed")
          delete state[`trap.${trap.id}.space`];
    if (Object.keys(state).length) context[module] = state;
  }
  if (selection.location === HELLSCAPE && selection.killer !== BIRDS) {
    const state = moduleState(entries, HELLSCAPE_MODULE);
    if (Object.keys(state).length) context[HELLSCAPE_MODULE] = state;
  }
  return Object.keys(context).length ? context : undefined;
}
export function moduleStoryBeats(
  selection: ModuleSelection,
  entries: readonly ObservedEvent[],
): string {
  if (selection.location === HELLSCAPE) {
    const people = selection.killer === BIRDS ? "" : hellscapeFacts(moduleState(entries, HELLSCAPE_MODULE));
    const killer = moduleStoryBeats({ ...selection, location: "" }, entries);
    return [people, fitStoryText(killer, 885 - people.length)].filter(Boolean).join("\n");
  }
  if (selection.location === MEGABGCON) {
    const place = conFacts(entries);
    const threat = moduleStoryBeats({ ...selection, location: "" }, entries);
    return [fitStoryText(place, threat ? 485 : 880), fitStoryText(threat, place ? 395 : 880)].filter(Boolean).join("\n");
  }
  if (selection.killer === MORT) {
    const threat = mortFacts(entries);
    const place = moduleStoryBeats({...selection,killer:""}, entries);
    return [threat, fitStoryText(place, 895-threat.length)].filter(Boolean).join("\n");
  }
  if (selection.location === WOLFE) {
    const place=wolfeFacts(moduleState(entries,WOLFE_MODULE));
    const threat=moduleStoryBeats({...selection,location:''},entries);
    return [fitStoryText(place,threat?490:895),fitStoryText(threat,place?400:895)].filter(Boolean).join('\n');
  }
  if (selection.location === FALCONWOOD) {
    const threat = moduleStoryBeats({...selection,location:''}, entries);
    const town = falconwoodFacts(falconwoodState(moduleState(entries,FALCONWOOD_MODULE)));
    return [fitStoryText(town,threat ? 510 : 895), fitStoryText(threat,town ? 375 : 895)].filter(Boolean).join("\n");
  }
  if(selection.location===ABBEY){const threat=moduleStoryBeats({...selection,location:""},entries);const place=abbeyFacts(moduleState(entries,ABBEY_MODULE));return [fitStoryText(place,threat?500:890),fitStoryText(threat,380)].filter(Boolean).join("\n");}
  if(selection.location===PESADILLA){const threat=moduleStoryBeats({...selection,location:""},entries);const place=pesadillaFacts(moduleState(entries,PESADILLA_MODULE));return [fitStoryText(place,threat?500:890),fitStoryText(threat,380)].filter(Boolean).join("\n");}
  if(selection.location===MALL){const threat=moduleStoryBeats({...selection,location:''},entries);const place=mallFacts(moduleState(entries,MALL_MODULE));return [fitStoryText(place,threat?520:895),fitStoryText(threat,370)].filter(Boolean).join('\n');}
  if(selection.killer===HUNTER) {
    const fields=moduleState(entries,HUNTER_MODULE);
    const threat=hunterFacts(fields,entries);
    const place=moduleStoryBeats({...selection,killer:''},entries);
    return [fitStoryText(threat,place?440:880),fitStoryText(place,440)].filter(Boolean).join('\n');
  }
  if (selection.location === STATION) {
    const place = stationFacts(stationState(moduleState(entries, STATION_MODULE)));
    const threat = moduleStoryBeats({...selection, location:''}, entries);
    return [fitStoryText(place, threat ? 490 : 895), fitStoryText(threat, place ? 400 : 895)].filter(Boolean).join('\n');
  }
  if(selection.location===WINGARD){
    const threat = moduleStoryBeats({...selection,location:''},entries);
    const cottage = wingardFacts(wingardState(moduleState(entries,WINGARD_MODULE))).join(' ');
    return [fitStoryText(cottage,threat?520:895),fitStoryText(threat,370)].filter(Boolean).join('\n');
  }
  if (selection.killer === SLAYER) {
    const threat = slayerFacts(moduleState(entries, SLAYER_MODULE), false);
    const place = moduleStoryBeats({...selection, killer: ""}, entries);
    return [threat, fitStoryText(place, 895 - threat.length)].filter(Boolean).join("\n");
  }
  if (selection.killer===BERITH) {
    const cards = ['dark-power','finale'].map(type=>{
      const name = entries.find(e=>e.kind==='moment' && e.momentType===type)?.killerCard;
      return killerMomentCards(BERITH,type).find(card=>card.name===name)?.name;
    });
    const threat = [berithFacts(moduleState(entries,'berith')),...cards].filter(Boolean).join(' ');
    const place = moduleStoryBeats({...selection,killer:''},entries);
    return [threat,fitStoryText(place,895-threat.length)].filter(Boolean).join('\n');
  }
  if (isVolkar(selection.killer)) {
    const state=moduleState(entries,'volkar');
    const finale=entries.find(e=>e.momentType==='finale')?.killerCard;
    const darkPower = entries.find(e => e.momentType === 'dark-power')?.killerCard;
    const facts = [
      state.hunt && huntLabel(state.hunt),
      VOLKAR_POWERS.find(card => card.name === darkPower)?.name,
      VOLKAR_FINALES.find(card => card.name === finale)?.name,
      finale === 'Self-Destruct' && typeof state.countdown === 'number' && ('Countdown remaining: ' + state.countdown),
      ...VOLKAR_MINORS.filter(card => typeof state[card.id] === 'number').map(card => card.name + ' Health ' + state[card.id]),
    ];
    const place=moduleStoryBeats({...selection,killer:''},entries);
    return [facts.filter(Boolean).join('. '),place].filter(Boolean).join('\n').slice(0,895);
  }
  if (selection.killer === DESTINY) {
    const place = moduleStoryBeats({...selection,killer:''},entries);
    const facts = destinyFacts(moduleState(entries,DESTINY_MODULE));
    return [fitStoryText(facts,400),fitStoryText(place,facts?490:895)].filter(Boolean).join('\n');
  }
  if (selection.killer === PODARCHS) {
    const place = moduleStoryBeats({...selection,killer:''},entries);
    const facts = podarchFacts(moduleState(entries,PODARCH_MODULE), entries.find(e=>e.momentType==='finale')?.killerCard);
    return [fitStoryText(facts,place?400:895),fitStoryText(place,facts?490:895)].filter(Boolean).join('\n');
  }
  if (selection.killer===ORGANISM) {
    const threat=organismFacts(moduleState(entries,ORGANISM_MODULE),entries);
    const place=moduleStoryBeats({...selection,killer:""},entries);
    return [fitStoryText(threat,place?400:895),fitStoryText(place,threat?490:895)].filter(Boolean).join("\n");
  }
  if (selection.killer===INTRUDERS) {
    const state=moduleState(entries,INTRUDER_MODULE);
    const threat=Object.keys(state).length ? intruderFacts(state) : '';
    const place=moduleStoryBeats({...selection,killer:''},entries);
    return [threat,fitStoryText(place,895-threat.length)].filter(Boolean).join('\n');
  }
  const context = moduleContext(selection, entries);
  if (context?.[WOODS_MODULE]) {
    const place = woodsFacts(woodsState(context[WOODS_MODULE])).join(" ");
    const threat = moduleStoryBeats({...selection,location:""},entries).trim();
    const room = 895 - place.length;
    const boundary = threat.lastIndexOf(". ", room - 2);
    const boundedThreat = threat.length <= room ? threat : boundary > 0 ? threat.slice(0,boundary + 1) : "";
    return [place, boundedThreat].filter(Boolean).join("\n");
  }
  if(context?.marrek){const killer=moduleStoryBeats({...selection,location:''},entries);let place='';for(const fact of marrekFacts(marrekState(context.marrek)))if(place.length+fact.length+1<=(killer?535:875))place+=fact+' ';let threat='';for(const fact of killer.split(/(?<=\.)\s+/))if(threat.length+fact.length+1<=335)threat+=fact+' ';return [place.trim(),threat.trim()].filter(Boolean).join('\n');}
  if(context?.tormentor){const place=moduleStoryBeats({...selection,killer:''},entries);let threat='';for(const fact of tormentorFacts(tormentorState(context.tormentor),entries).split(/(?<=\.)\s+/))if(threat.length+fact.length+1<=(place?340:870))threat+=fact+' ';return [threat.trim(),fitStoryText(place,535)].filter(Boolean).join('\n');}
  if (!context) return "";
  if (context["big-bad-wolf"]) {
    const location = moduleStoryBeats({ ...selection, killer: "" }, entries);
    const wolf = wolfFacts(context["big-bad-wolf"]);
    return [wolf, fitStoryText(location, 895 - wolf.length)].filter(Boolean).join("\n");
  }

  // Preserve the established output for every other location. Each owner gets
  // room inside the existing 900-character module budget for Carnival mixes.
  if(context.shady) {
    const killer=moduleStoryBeats({...selection,location:''},entries);
    const facts=shadyFacts(shadyState(context.shady));
    let location='';for(const fact of facts)if(location.length+fact.length+1<=(killer?530:875))location+=fact+' ';
    let k='';for(const fact of killer.split(/(?<=\.)\s+/))if(k.length+fact.length+1<=335)k+=fact+' ';
    return [location&&`Shady Acres: ${location.trim()}`,k&&`Killer: ${k.trim()}`].filter(Boolean).join('\n');
  }
  if(context.konrad) {
    const killer=moduleStoryBeats({...selection,location:""},entries);
    let location="";for(const fact of konradFacts(context.konrad))if(location.length+fact.length+1<=(killer?535:880))location+=fact+" ";
    let priority=killer;
    if(selection.killer==='Evomorph'&&context.evomorph){const e=context.evomorph,card=EVOMORPH_AMBUSH.find(c=>c.id===e.ambushId);priority=`Evomorph stage: ${e.stage??'unknown'}; presence: ${e.presence??'unknown'}. ${card&&(e.ambushFace==='youngling'||e.ambushFace==='adult')?`Recorded Ambush face ${e.ambushFace}, Danger ${card[e.ambushFace]}; preserve drawn face across evolution. `:''}${e.stage==='hatchling'?'Only Hatchling-kill Bloodlust; other increases become Time. ':''}`;}
    let k="";for(const fact of priority.split(/(?<=\.)\s+/))if(k.length+fact.length+1<=340)k+=fact+" ";
    return [location&&`USS Konrad: ${location.trim()}`,k&&`Killer: ${k.trim()}`].filter(Boolean).join("\n");
  }
  if (context.creech) {
    const killer = moduleStoryBeats({...selection,location:""},entries);
    const budget = killer ? 535 : 880;
    let location = "";
    for(const fact of creechFacts(context.creech)) if(location.length+fact.length+1<=budget)location+=fact+" ";
    // Objective comes first in the existing Poltergeist facts; whole sentences only.
    let killerFacts="";
    for(const fact of killer.split(/(?<=\.)\s+/))if(killerFacts.length+fact.length+1<=340)killerFacts+=fact+" ";
    return [location&&`Creech Manor: ${location.trim()}`,killerFacts&&`Killer: ${killerFacts.trim()}`].filter(Boolean).join("\n");
  }
  if(context.grimlash&&!context.konrad&&!context.creech&&!context.groves&&!context.maple&&!context.carnival) {const location=moduleStoryBeats({...selection,killer:''},entries);const budget=location?440:870;let killer='';for(const fact of grimlashFacts(context.grimlash).split(/(?<=\.)\s+/))if(killer.length+fact.length+1<=budget)killer+=fact+' ';return [killer.trim(),fitStoryText(location,440)].filter(Boolean).join('\n');}
  if (context.groves) {
    const killer = moduleStoryBeats({ ...selection, location: "" }, entries);
    const facts = grovesFacts(context.groves);
    return [`Sacred Groves: ${fitStoryText(facts,killer ? 525 : 875)}`, killer && `Killer: ${fitStoryText(killer,340)}`].filter(Boolean).join("\n");
  }
  if (context.maple) {
    const killer = moduleStoryBeats({ ...selection, location: "" }, entries);
    const facts = mapleStoryFacts(context.maple);
    // Reserve both owners' space before composing the bounded ending context.
    const budget = killer ? 535 : 880;
    let location = "";
    for (const fact of facts) if (location.length + fact.length + 1 <= budget) location += `${fact} `;
    return [location && `Maple Lane: ${location.trim()}`,killer && `Killer: ${fitStoryText(killer,340)}`].filter(Boolean).join("\n");
  }
  if (context.carnival) {
    const killer = moduleStoryBeats({ ...selection, location: "" }, entries);
    const carnival = carnivalStoryFacts(context.carnival).join(" ");
    return [
      carnival && `Carnival: ${fitStoryText(carnival, killer ? 535 : 880)}`,
      killer && `Killer: ${fitStoryText(killer, 340)}`,
    ]
      .filter(Boolean)
      .join("\n");
  }
  const lines: string[] = [];

  if (typeof context.razorface?.facts === 'string') lines.push(context.razorface.facts);
  if(context.evomorph) {const s=context.evomorph;lines.push(`Evomorph ${s.stage??'stage unknown'}, ${s.presence??'presence unknown'}${s.ambushId?`; Ambush face ${s.ambushFace??'unknown'} / ${s.ambushId}`:''}.`);lines.push(evomorphFacts(s,entries));}
  if (context.destiny) lines.push(destinyFacts(context.destiny));
  if (context.birds) {
    const review = birdsReview(context.birds);
    lines.push(review ? birdsReviewText(review) : birdsSummary(context.birds));
  }
  if(context.poltergeist) lines.push(poltergeistFacts(context.poltergeist,poltergeistPower(entries)));
  if (context.inkanyamba) lines.push(...inkanyambaFacts(context.inkanyamba));
  if (context.fright) {
    const s=context.fright;
    const recorded = FRIGHT_MINOR_POWERS.filter(p => s[`minor.${p.id}.health`] !== undefined).map(p => `${p.name} ${s[`minor.${p.id}.health`]}/${p.health}${s[`minor.${p.id}.health`] === 0 ? " removed" : ""}`);
    const conditions = FRIGHT_CONDITIONS.filter(c => s[`condition.${c.id}`] === true).map(c => c.name);
    if (recorded.length || conditions.length) lines.push(`Dr. Fright: Final Girl ${s.sleep}. ${recorded.join("; ")}${conditions.length ? "; Active: " + conditions.join(", ") : ""}.`);
    else lines.push(`Dr. Fright: Final Girl ${s.sleep}. ${s.sleep === "asleep" ? "She may attack him normally but cannot save Victims or have them follow. Ordinary Victims remain in the physical Location." : "Awake normally prevents attacks between her and Dr. Fright; apply only recorded card exceptions."}`);
    if(s.boilerCardsResolved !== undefined) lines.push(`Boiler Room: ${s.boilerCardsResolved}/4 cards resolved${s.attackPending?", an attack awaits physical defense":""}. A revealed attack does not establish damage.`);
    if(s.power) lines.push(`Power: ${FRIGHT_POWERS.find(c=>c.id===s.power)?.name}.`);
    if(s.finale) lines.push(`Finale: ${FRIGHT_FINALES.find(c=>c.id===s.finale)?.name}.`);
  }
  const geppetto = context.geppetto;
  if (geppetto) {
    const count = geppettoPuppetCounts(geppetto);
    if (geppetto.finaleRevealed)
      lines.push(
        `Geppetto Finale revealed: ${GEPPETTO_FINALES.find((c) => c.id === geppetto.finale)?.name ?? "card not specified"}.`,
      );
    if (geppetto.powerRevealed)
      lines.push(
        `Geppetto Dark Power revealed: ${GEPPETTO_POWERS.find((c) => c.id === geppetto.power)?.name ?? "card not specified"}.`,
      );
    lines.push(
      count.recorded
        ? `Puppets: ${count.onBoard} on board, ${count.ready} Ready, ${count.exhausted} Exhausted. Exhausted is reusable, not permanent death; no victim deaths inferred.`
        : "Puppet tray incompletely recorded.",
    );
    for (const p of GEPPETTO_MINOR_POWERS)
      if (typeof geppetto[`minor.${p.id}.health`] === "number")
        lines.push(
          `${p.name}: ${geppetto[`minor.${p.id}.health`]}/2 Health${geppetto[`minor.${p.id}.health`] === 0 ? ", removed" : ""}.`,
        );
  }
  const billy = context.billy;
  if (billy) {
    if (billy.finale)
      lines.push(
        `Revealed Finale: ${BILLY_FINALES.find((f) => f.id === billy.finale)?.name}`,
      );
    if (billy.billyStatus) lines.push(`Billy: ${billy.billyStatus}`);
    if (billy.rosterComplete === true)
      lines.push("Buddy roster confirmed complete.");
    if (billy.lastTerror)
      lines.push(`Last recorded Billy Terror: ${billy.lastTerror}`);
    for (const b of BUDDIES) {
      const prefix = `buddy.${b.id}`;
      if (billy[`${prefix}.status`] !== undefined)
        lines.push(
          `${b.name}: ${billy[`${prefix}.status`]}${billy[`${prefix}.health`] !== undefined ? `, Health ${billy[`${prefix}.health`]}` : ""}`,
        );
    }
    const sources = [1, 2, 3, 4, 5].filter(
      (i) => billy[`source.${i}.status`] !== undefined,
    );
    if (sources.length)
      lines.push(
        `Power Sources (${sources.length}/5 recorded): ${sources.map((i) => `${i} ${billy[`source.${i}.status`]}`).join(", ")}`,
      );
    for (const p of BILLY_POWERS)
      if (billy[`power.${p.id}.active`] !== undefined)
        lines.push(
          `${p.name}: ${billy[`power.${p.id}.active`] ? "active" : "removed"}`,
        );
      else if (billy[`power.${p.id}.revealed`] === true)
        lines.push(
          `${p.name}: revealed earlier; current active status untracked`,
        );
    for (const i of [1, 2, 3, 4, 5, 6])
      if (billy[`bloodlust.${i}`])
        lines.push(
          `Revealed token ${i}: ${String(billy[`bloodlust.${i}`]).slice(0, 100)}`,
        );
  }
  const venue = context.buddyland;
  if (venue) {
    if (venue.lastTerror)
      lines.push(`Last recorded Location Terror: ${venue.lastTerror}`);
    for (const v of SPECIAL_VICTIMS)
      if (venue[`victim.${v.id}`])
        lines.push(`${v.name}: ${storyVictimStatus(v.name, String(venue[`victim.${v.id}`]), "buddyland", `victim.${v.id}`, entries)}`);
    if (venue.collapseRoom) lines.push(`Broken token: ${venue.collapseRoom}`);
    for (const e of BUDDYLAND_EVENTS)
      if (venue[`event.${e.id}`])
        lines.push(`${e.name}: ${venue[`event.${e.id}`]}`);
    for (const i of BUDDYLAND_ITEMS)
      if (venue[`item.${i.id}.status`])
        lines.push(
          `${i.name}: ${venue[`item.${i.id}.status`]}${venue[`item.${i.id}.uses`] !== undefined ? `, ${venue[`item.${i.id}.uses`]} uses` : ""}`,
        );
  }
  const hans = context.hans;
  if (hans) {
    if (hans.power) lines.push(`Hans Dark Power revealed: ${hans.power}.`);
    if (hans.finale) lines.push(`Hans Finale revealed: ${hans.finale}.`);
    if (hans.secondPower)
      lines.push(`Second Dark Power revealed: ${hans.secondPower}.`);
    for (const p of HANS_MINOR_POWERS)
      if (hans[`minor.${p.id}.health`] !== undefined)
        lines.push(
          `${p.name}: ${hans[`minor.${p.id}.health`]} Health remaining${hans[`minor.${p.id}.health`] === 0 ? ", removed" : ""}.`,
        );
  }
  const camp = context.camp;
  if (camp) {
    for (const v of CAMP_VICTIMS)
      if (camp[`victim.${v.id}`])
        lines.push(`${v.name}: ${storyVictimStatus(v.name, String(camp[`victim.${v.id}`]), "camp", `victim.${v.id}`, entries)}.`);
    for (const e of CAMP_EVENTS)
      if (camp[`event.${e.id}`])
        lines.push(`Camp Event ${e.name}: ${camp[`event.${e.id}`]}.`);
    if (camp["tunnel.a"] || camp["tunnel.b"])
      lines.push(
        `Secret Tunnel endpoints recorded: ${[camp["tunnel.a"], camp["tunnel.b"]].filter(Boolean).join(" / ")}.`,
      );
  }
  return lines.join("\n");
}
export function buddylandReferences(
  selection: ModuleSelection,
  context?: Record<string, ModuleState>,
  attacker?: string,
) {
  const refs: { name: string; effect: string }[] = [];
  if (selection.killer === WOLF) {
    refs.push({ name: WOLF, effect: WOLF_VISUAL });
    const wolf = context?.["big-bad-wolf"];
    if (wolf) refs.push({ name: "Wolf observations", effect: wolfFacts(wolf) });
  }
  if (selection.location === WOODS) {
    refs.push({name:WOODS,effect:WOODS_VISUAL});
    const state = context?.[WOODS_MODULE];
    if (state) refs.push({name:"Storybook Woods observations",effect:woodsFacts(woodsState(state)).join(" ")});
  }
  if(selection.location===ABBEY){refs.push({name:ABBEY,effect:"Cloister, courtyard and sanctuary. Malice alone establishes no death. A revealed Event alone establishes no exposure, victim identity or cause of death."}); const facts=context?.[ABBEY_MODULE]?.facts; if(typeof facts==="string" && facts) refs.push({name:"Location observations",effect:facts});}
  if(selection.location===PESADILLA){refs.push({name:PESADILLA,effect:"Humid forest and isolated river reaches. A revealed Event alone establishes no exposure, victim identity or cause of death."}); const facts=context?.[PESADILLA_MODULE]?.facts; if(typeof facts==="string" && facts) refs.push({name:"Location observations",effect:facts});}
  if(selection.location===MALL){refs.push({name:MALL,effect:MALL_VISUAL});if(typeof context?.[MALL_MODULE]?.facts==='string')refs.push({name:'Mall observations',effect:context[MALL_MODULE].facts as string});}
  if(selection.location===WINGARD) refs.push({name:WINGARD,effect:WINGARD_VISUAL});
  if(selection.location===WOLFE) {
    refs.push({name:WOLFE,effect:WOLFE_VISUAL});
    if(typeof context?.wolfe?.facts==='string') refs.push({name:'Wolfe Asylum observations',effect:context.wolfe.facts});
  }
  if (selection.location === MEGABGCON) {
    refs.push({ name: MEGABGCON, effect: CON_VISUAL });
    if (context?.[MEGABGCON_MODULE]?.facts) refs.push({ name: "Observed convention events", effect: String(context[MEGABGCON_MODULE].facts).slice(0, 500) });
  }
  if(selection.location==='Marrek Warehouse'){refs.push({name:'Marrek Warehouse',effect:MARREK_VISUAL});if(context?.marrek)refs.push({name:'Warehouse observations',effect:marrekFacts(marrekState(context.marrek)).join(' ')});}
  if(selection.killer===BERITH && typeof context?.berith?.facts==='string')refs.push({name:'Ursula',effect:context.berith.facts});
  if(isVolkar(selection.killer) && context?.volkar) {
    const state=context.volkar;
    if(state.hunt) refs.push({name:'Observed hunt',effect:huntLabel(state.hunt)+'. This alone establishes no injury or casualty.'});
    for(const card of [...VOLKAR_POWERS,...VOLKAR_FINALES]) if(card.name===state['dark-power'] || card.name===state.finale) refs.push({name:card.name,effect:card.effect});
  }
  if(selection.killer===PODARCHS && context?.podarchs?.assimilated) refs.push({name:'Observed assimilation', effect:'A Victim was replaced by an Assimilated person. This did not count as a casualty.'});
  if(selection.killer===ORGANISM && typeof context?.organism?.facts==="string") refs.push({name:"Organism observations",effect:context.organism.facts});
  if(selection.killer===MORT && typeof context?.mort?.facts==='string') refs.push({name:'Mort investigation',effect:context.mort.facts});
  if(selection.killer===INTRUDERS && context?.intruders) refs.push({name:'Intruder observations',effect:intruderFacts(context.intruders)});
  if(selection.killer==='The Tormentor'&&context?.tormentor){refs.push({name:'Tormentor observations',effect:tormentorFacts(tormentorState(context.tormentor))});for(const card of [...TORMENTOR_POWERS,...TORMENTOR_FINALES])if(card.name===context.tormentor.power||card.name===context.tormentor.finale)refs.push({name:card.name,effect:card.effect+' Recording the reveal does not prove its actions or consequences occurred.'});}
  if (selection.location === "Sacred Groves") {
    refs.push({name:"Sacred Groves",effect:GROVES_VISUAL});
    for(const e of GROVES_EVENTS) if(context?.groves?.[`event.${e.id}`] === "active") refs.push({name:e.name,effect:`${e.effect} Activation alone does not prove any conditional effect occurred.`});
  }
  if (selection.killer === 'Evomorph' && context?.evomorph) refs.push({name:'Evomorph observations',effect:evomorphFacts(context.evomorph)});
  if (selection.killer === RAZORFACE && typeof context?.razorface?.facts === 'string')
    refs.push({name:'Razorface observations', effect:context.razorface.facts});
  if (selection.killer === BIRDS && context?.birds) {
    const wall = context.birds.wall;
    if (typeof wall === 'number' && wall < 5) refs.push({name:BIRD_WALL.name,effect:BIRD_WALL.effect});
  }
  if (selection.killer === "Poltergeist" && context?.poltergeist) {
    const state=context.poltergeist;
    if(attacker==='Clown Doll'||attacker==='Behemoth') refs.push({name:attacker,effect:'A temporary Terror-card apparition. It disappears after the encounter. It is not an ordinary Victim or a permanent Minion. Its presence alone establishes no killing.'});
    refs.push({name:'Poltergeist objective',effect:poltergeistFacts(state)+' The spirit cannot be attacked, damaged or killed. Finding is not escape; only recorded outcomes happened.'});
    for(const p of POLTERGEIST_MINORS) if(state[`minor.${p.id}`]==='active') refs.push({name:p.name,effect:p.effect});
  }
  if(selection.location==='Shady Acres'&&context?.shady){const s=shadyState(context.shady);for(const c of s.curses.filter(c=>c.status==='active')){const card=SHADY_CURSES.find(x=>x.id===c.card);if(card)refs.push({name:card.name,effect:card.effect+' Presence does not prove resolution.'});}for(const fact of shadyFacts(s))refs.push({name:'Shady Acres observation',effect:fact});}
  if(selection.killer==='Grimlash') {const s=context?.grimlash??{};refs.push({name:'Grimlash',effect:grimlashFacts(s)});for(const c of [...GRIMLASH_POWERS,...GRIMLASH_FINALES])if(c.id===s.power||c.id===s.finale)refs.push({name:c.name,effect:c.effect+' Revelation does not prove resolution.'});for(const c of GRIMLASH_MINORS)if(typeof s[`minor.${c.id}.health`]==='number')refs.push({name:c.name,effect:s[`minor.${c.id}.health`]===0?'Removed; no longer active.':c.effect});}
  if (selection.killer === "Inkanyamba") {
    const state = context?.inkanyamba ?? {};
    refs.push({name:"Inkanyamba the Avenger", effect:"A masked human-shaped avenger with paired curved weapons in the selected Location; never a serpent or weather-controlled creature. Wrath is recorded anger, not proof of an Unleash, injury, movement or extra casualty."});
    for (const c of [...INKANYAMBA_POWERS, ...INKANYAMBA_FINALES]) if(c.id === state.power || c.id === state.finale) refs.push({name:c.name,effect:`${c.effect} A reveal does not establish that its conditional effects occurred.`});
    for (const p of INKANYAMBA_MINOR_POWERS) { const h=state[`minor.${p.id}.health`]; if(typeof h === "number") refs.push({name:p.name,effect:h === 0 ? "Recorded removed; no longer active." : `${p.effect} ${h}/3 separate Health. Do not infer unrecorded rolls or outcomes.`}); }
  }
  if (selection.killer === "Billy the Bear") {
    const state = context?.billy ?? {};
    for (const p of BILLY_POWERS)
      if (state[`power.${p.id}.active`] === true)
        refs.push({ name: p.name, effect: p.effect });
      else if (state[`power.${p.id}.revealed`] === true)
        refs.push({
          name: p.name,
          effect: `${p.effect} The player recorded its reveal, not whether it remains active. Do not assume it caused this death.`,
        });
    const finale = BILLY_FINALES.find((f) => f.id === state.finale);
    if (finale) refs.push({ name: finale.name, effect: finale.effect });
    const buddy = BUDDIES.find(
      (b) => b.name.toLowerCase() === attacker?.toLowerCase(),
    );
    if (buddy)
      refs.push({
        name: buddy.name,
        effect: `Animatronic Buddy, Attack ${buddy.attack}, Movement ${buddy.movement}, Initiative ${buddy.initiative}. ${buddy.ability}`,
      });
  }
  if (selection.location === "Buddyland") {
    for (const event of BUDDYLAND_EVENTS)
      if (context?.buddyland?.[`event.${event.id}`] === "active")
        refs.push({ name: event.name, effect: event.effect });
  }
  if(selection.location==='Creech Manor') {
    const state=context?.creech??{};
    for(const e of CREECH_EVENTS)if(state[`event.${e.id}`]==='active')refs.push({name:e.name,effect:e.effect+' Activation establishes no additional casualties.'});
    for(const h of CREECH_PEOPLE)if(state[`hunter.${h.id}`])refs.push({name:h.name,effect:`Recorded hunter status: ${state[`hunter.${h.id}`]??'unknown'}. Only an explicit death-specific victim field identifies the victim of this death. No additional casualty is implied.`});
    for(const fact of creechFacts(state))refs.push({name:'Creech Manor observation',effect:fact});
  }
  return refs;
}

/** Read only the applicable module's recorded observations. Never trigger effects. */
export function moduleReferences(
  selection: ModuleSelection,
  context?: Record<string, ModuleState>,
  attacker?: string,
  victim?: string,
  mechanism?: string,
) {
  const refs = buddylandReferences(selection, context, attacker);
  if (selection.killer === DESTINY) {
    refs.push({name: DESTINY, effect:DESTINY_GUIDANCE});
    if(context?.destiny) refs.push({name:'Fated Victims and Minor Powers',effect:destinyFacts(context.destiny)});
  }
  if (selection.location === HELLSCAPE) {
    const state = context?.[HELLSCAPE_MODULE];
    const facts = state && hellscapeFacts(state);
    if (facts) refs.push({name: "Hellscape observations before this scene", effect: facts});
    const person = selection.killer === BIRDS ? undefined : HELLSCAPE_PEOPLE.find(role => role.name === victim);
    if (person) refs.push({name: person.name, effect: `${person.effect} The death record identifies this Victim. It does not establish any reward or other casualty.`});
  }
  if (selection.location === FALCONWOOD && typeof context?.falconwood?.facts === "string") {
    refs.push({name:"Falconwood mission observations",effect:context.falconwood.facts});
    if (attacker === 'Agent') refs.push({name:'Agent',effect:'A human agent on the Hunt, separate from ordinary Victims and Minions. Only the explicit death record establishes a casualty.'});
  }
  if (selection.killer === SLAYER && typeof context?.slayer?.facts === "string") refs.push({name:"Slayer dimension observations",effect:context.slayer.facts});
  if(selection.location===MALL){refs.push({name:'Mall people and hazard boundary',effect:'The Savior is a separate Ally, never an ordinary Victim. Bart/Girl status does not identify the victim of this scene unless the death-specific victim field explicitly selects that role. Infer no extra casualty from a card, decorative picture, or other person’s status.'});if(mechanism==='Railing fall')refs.push({name:mechanism,effect:'A voluntary jump lands safely on 5–6; on 1–4 the jumper loses one Health. Taking damage in a Railing space knocks that figure into the Food Court below and causes one additional Health loss. Only this scene’s explicit observation establishes what happened.'});if(mechanism==='Store wall knockback')refs.push({name:mechanism,effect:'Store damage knocks a figure through an eligible unbroken wall into the newly adjacent space, causes one additional Health loss and leaves a Destroyed Wall. No eligible wall means no special knockback. Do not invent a chain of extra casualties.'});}
  if(selection.killer===HUNTER&&typeof context?.hunter?.facts==='string')refs.push({name:'Hunter model and Ally observations',effect:context.hunter.facts});
    if(selection.killer==='The Tormentor'){const trap=TORMENTOR_TRAPS.find(c=>c.name===mechanism);if(trap)refs.push({name:trap.name,effect:`${trap.deck==='girl'?'Final Girl':'Victim'} Death Trap. Tasks: ${trap.tasks.join('; ')}. Progress: ${trap.checkpoints.join(' → ')}. ${trap.fail} Only this recorded death is established; costs and other casualties are not inferred.`});}
  if(selection.location === "USS Konrad" && context?.konrad) for(const effect of konradFacts(context.konrad)) refs.push({name:"USS Konrad observation",effect});
  if (selection.location === "Sacred Groves") {
    const state=context?.groves ?? {};
    for(const person of GROVES_PEOPLE) if(state[`person.${person.id}`] || victim === person.name) refs.push({name:person.name,effect:`${victim === person.name ? "Explicit scene victim." : "Not established as this scene's victim."} Recorded role status: ${state[`person.${person.id}`] ?? "unknown"}. The role identifies an existing Victim; the Holy Man's ritual removal is not a kill.`});
    const facts=grovesFacts(state);if(facts)refs.push({name:"Sacred Groves observations",effect:facts});
  }
  if (selection.location === "Maple Lane") {
    const state = context?.maple ?? {};
    for (const person of MAPLE_PEOPLE) if (state[`person.${person.id}`] || victim === person.name) refs.push({name:person.name,effect:`${victim === person.name ? "Explicit scene victim." : "Not established as this scene’s victim."} Recorded status: ${state[`person.${person.id}`] ?? "unknown"}. ${MAPLE_EVENTS.find(e=>e.id===person.event)!.effect}`});
    for (const event of MAPLE_EVENTS) if (state[`event.${event.id}`] === "active") refs.push({name:event.name,effect:`${event.effect} Card activation is not proof of physical effects or extra casualties.`});
    for (const fact of mapleStoryFacts(state)) refs.push({name:"Maple Lane observation",effect:fact});
    if (mechanism === "Fire") refs.push({name:"Fire",effect:MAPLE_EVENTS.find(e=>e.id==="fire")!.effect});
    if (mechanism === "Booby Trap") refs.push({name:"Booby Trap",effect:MAPLE_ITEMS.find(i=>i.id==="odds")!.effect+" Its printed target is an Enemy. Do not infer an ordinary Victim death from an armed trap."});
    if (mechanism === "Street traffic") refs.push({name:"Street traffic",effect:"Only the explicit death details establish a traffic casualty; the Cop Car's presence does not establish an attacker."});
  }
  if (selection.killer === "Dr. Fright") {
    const state=context?.fright;
    for (const p of FRIGHT_MINOR_POWERS) {
      const health = state?.[`minor.${p.id}.health`];
      if (typeof health === "number") refs.push({ name: p.name, effect: health === 0 ? "Recorded as removed, no longer active." : `${p.effect} ${health}/${p.health} separate Health remaining. Infer no extra damage or deaths.` });
    }
    for (const c of FRIGHT_CONDITIONS) if (state?.[`condition.${c.id}`] === true) refs.push({name:c.name,effect:c.effect});
    for(const card of [...FRIGHT_POWERS,...FRIGHT_FINALES]) if(card.id === state?.power || card.id === state?.finale) refs.push({name:card.name,effect:card.effect});
    refs.push({name:"Dr. Fright — Awake and Asleep",effect:"Awake normally prevents attacks between the Final Girl and Dr. Fright, except a recorded applicable Power or temporary card effect. Asleep permits normal combat but Victims cannot follow or be saved. The tracked Boiler Room attacks target only the Final Girl; never infer damage or transport Victims into her sequence. Victims can experience their own private nightmares while their bodies remain at the selected Location. Her sleep status is not theirs."});
  }
  if (selection.location === "Carnival of Blood") {
    const state = context?.carnival ?? {};
    for (const e of CARNIVAL_EVENTS)
      if (state[`event.${e.id}`] === "active")
        refs.push({
          name: e.name,
          effect: `${e.effect} Reference only; infer no extra casualties or stat changes.`,
        });
    for (const t of CARNIVAL_TRAPS)
      if (state[`trap.${t.id}.status`] === "placed" || mechanism === t.name)
        refs.push({
          name: t.name,
          effect: `${t.effect} Persistent board token: kills Victims there or entering; all Enemies ignore it. A token's presence alone does not establish the cause of this death.`,
        });
    for (const t of CARNIVAL_ITEM_TRAPS)
      if (state[`condition.${t.id}`] === "active" || mechanism === t.name)
        refs.push({ name: t.name, effect: t.effect });
    if (state.searchPenalty === true)
      refs.push({
        name: "So Much Junk lasting penalty",
        effect:
          "Search rolls use one fewer die, minimum one, for the rest of the game. Zappo may have been regained; this penalty remains recorded.",
      });
    for (const p of CARNIVAL_PEOPLE)
      if (state[`person.${p.id}`] || victim === p.name)
        refs.push({
          name: p.name,
          effect: `Recorded status: ${state[`person.${p.id}`] ?? "unrecorded"}. Only a matching death-specific victim field identifies this scene’s victim.`,
        });
    if (state.werewolf === "in-play")
      refs.push({
        name: "Werewolf",
        effect:
          "Full Moon’s transformed performer cannot be targeted, saved or killed; its presence does not establish that it caused this death.",
      });
    if (state.zappo)
      refs.push({
        name: "Zappo",
        effect: `Small carnival monkey, current state ${state.zappo}; fleeing or being discarded is not a Victim death.`,
      });
  }
  if (selection.killer === "Geppetto") {
    const state = context?.geppetto ?? {};
    if (
      attacker === "Puppet" ||
      GEPPETTO_PUPPETS.some((p) => p.name === attacker)
    )
      refs.push({
        name: attacker!,
        effect:
          "Geppetto’s humanlike marionette Minion, normally one Health and one damage, with movement matching Geppetto. Two-space tether applies unless the recorded Finale changes it. A selected attacker establishes this scene’s attacker only. Never substitute Buddyland animatronics.",
      });
    for (const c of [...GEPPETTO_POWERS, ...GEPPETTO_FINALES])
      if (state.power === c.id || state.finale === c.id)
        refs.push({
          name: c.name,
          effect: `${c.effect} Reference only: a reveal does not establish that this effect caused the recorded death.`,
        });
    for (const p of GEPPETTO_MINOR_POWERS) {
      const health = state[`minor.${p.id}.health`];
      if (typeof health === "number")
        refs.push({
          name: p.name,
          effect:
            health === 0
              ? "Recorded as removed, no longer active."
              : `${p.effect} ${health}/2 separate Health remaining. Do not infer extra damage or deaths.`,
        });
    }
  }
  if (selection.killer === "Hans" && context?.hans) {
    const state = context.hans;
    for (const p of HANS_POWERS)
      if (state.power === p.name || state.secondPower === p.name)
        refs.push({
          name: p.name,
          effect: `${p.effect} Its reveal was recorded; do not assume it caused this death.`,
        });
    const finale = HANS_FINALES.find((c) => c.name === state.finale);
    if (finale) refs.push({ name: finale.name, effect: finale.effect });
    for (const p of HANS_MINOR_POWERS) {
      const health = state[`minor.${p.id}.health`];
      if (typeof health === "number")
        refs.push({
          name: p.name,
          effect:
            health === 0
              ? "Recorded as removed, no longer active."
              : `${p.effect} ${health} Health remaining. Do not add this Health to Hans’s general Health.`,
        });
    }
  }
  if (selection.location === "Camp Happy Trails") {
    const state = context?.camp ?? {};
    for (const e of CAMP_EVENTS)
      if (state[`event.${e.id}`] === "active")
        refs.push({
          name: e.name,
          effect: `${e.effect} This recorded ongoing effect does not establish an additional death or rescue.`,
        });
    for (const v of CAMP_VICTIMS)
      if (state[`victim.${v.id}`] || v.name === victim) {
        const event = CAMP_EVENTS.find((e) => e.name === v.event)!;
        refs.push({
          name: v.name,
          effect: `${v.name === victim ? "Explicitly selected as this scene’s victim." : `Recorded status: ${state[`victim.${v.id}`]}.`} ${event.effect} Do not infer this person is the victim of this scene without a matching death-specific victim field. No additional Health, Horror, Time or Bloodlust change is established.`,
        });
      }
    const hazard =
      CAMP_EVENTS.find((c) => c.name === mechanism) ??
      CAMP_TERRORS.find((c) => c.name === "Fire!" && mechanism === "Fire");
    if (hazard && !refs.some((r) => r.name === hazard.name))
      refs.push({
        name: hazard.name,
        effect: `${hazard.effect} The explicitly recorded mechanism applies to this death only, not proof of an ongoing hazard or extra casualties.`,
      });
  }
  if(selection.location==='Creech Manor') {
    const state=context?.creech??{};
    for(const e of CREECH_EVENTS)if(state[`event.${e.id}`]==='active')refs.push({name:e.name,effect:e.effect+' Activation establishes no additional casualties.'});
    for(const h of CREECH_PEOPLE)if(state[`hunter.${h.id}`]||h.name===victim)refs.push({name:h.name,effect:`Recorded hunter status: ${state[`hunter.${h.id}`]??'unknown'}. Only an explicit death-specific victim field identifies the victim of this death. No additional casualty is implied.`});
    for(const fact of creechFacts(state))refs.push({name:'Creech Manor observation',effect:fact});
  }
  return refs;
}

/** A remembered find establishes possession at that moment, never later use. */
export function moduleItemBeats(
  selection: ModuleSelection,
  entries: readonly ObservedEvent[],
) {
  const locationCatalog =
    selection.location === ABBEY ? ABBEY_ITEMS : selection.location === PESADILLA ? PESADILLA_ITEMS : selection.location === MEGABGCON ? CON_ITEMS : selection.location === WOLFE ? WOLFE_ITEMS : selection.location === MALL ? MALL_ITEMS : selection.location === WINGARD ? WINGARD_ITEMS : selection.location === "Marrek Warehouse" ? MARREK_ITEMS : selection.location === "Shady Acres" ? SHADY_ITEMS : selection.location === "USS Konrad" ? KONRAD_ITEMS : selection.location === "Creech Manor" ? CREECH_ITEMS : selection.location === "Sacred Groves" ? GROVES_ITEMS : selection.location === "Maple Lane" ? MAPLE_ITEMS : selection.location === "Camp Happy Trails"
      ? CAMP_ITEMS
      : selection.location === "Carnival of Blood"
        ? CARNIVAL_ITEMS
        : selection.location === "Buddyland"
          ? BUDDYLAND_ITEMS
        : [];
  const catalog=[...locationCatalog,...(selection.killer==='Poltergeist'?POLTERGEIST_ITEMS:[])];
  return entries
    .filter((e) => e.kind === "moment" && e.momentType === "item" && e.detail)
    .slice(-2)
    .flatMap((e) => {
      const item = catalog.find(
        (c) =>
          c.name.toLowerCase().replace(/’/g, "'") ===
          e.detail!.trim().toLowerCase().replace(/’/g, "'"),
      );
      return item
        ? [
            `Found ${item.name}: ${item.effect} Finding does not establish use, charges remaining or current inventory.`,
          ]
        : [];
    })
    .join("\n");
}

/** Called only for a brand-new log, persisted with its first observation. */
export function initialModuleObservations(
  selection: {
    killer: string;
    location: string;
    startingEvent?: string | null;
    setupScenario?: string | null;
  },
  initializeKiller: boolean,
  initializeCarnival = false,
  initializeBilly = false,
  initializeMaple = false,
  initializeInkanyamba = false,
  initializeGroves = false,
  initializePoltergeist = false,
  initializeCreech = false,
  initializeEvomorph = false,
  initializeKonrad = false,
  initializeGrimlash = false,
  initializeShady = false,
  initializeTormentor = false,
  initializeMarrek = false,
): ModuleObservation[] {
  return [
    ...(initializeMarrek && selection.location==='Marrek Warehouse' ? [{module:'marrek' as const,changes:initialMarrek(selection.startingEvent)}] : []),
    ...(initializeTormentor && selection.killer==='The Tormentor' ? [{module:'tormentor' as const,changes:initialTormentor()}] : []),
    ...(initializeShady && selection.location==='Shady Acres' ? [{module:'shady-acres' as const,changes:initialShady(selection.startingEvent)}] : []),
    ...(initializeGrimlash && selection.killer==='Grimlash' ? [{module:'grimlash' as const,changes:initialGrimlash()}] : []),
    ...(initializeKonrad && selection.location === "USS Konrad" ? [{module:"konrad" as const,changes:initialKonrad(selection.setupScenario,selection.startingEvent)}] : []),
    ...(initializeEvomorph && selection.killer==='Evomorph' ? [{module:'evomorph' as const,changes:initialEvomorph()}] : []),
    ...(initializeCreech && selection.location==='Creech Manor' ? [{module:'creech' as const,changes:creechStartingObservations(selection.startingEvent)}] : []),
    ...(initializePoltergeist && selection.killer==='Poltergeist' ? [{module:'poltergeist' as const,changes:{initialized:true,carolyn:'hidden',floppy:'hidden','minor.psychic-confusion':'inactive','minor.unseen-forces':'inactive',minorsRemoved:false}}] : []),
    ...(initializeGroves && selection.location === "Sacred Groves" ? [{module:"groves" as const,changes:{wrath:2,closed:"none",fire:"none",hallowed:"none","sign.1":"none","sign.2":"none"}}] : []),
    ...(initializeInkanyamba && selection.killer === "Inkanyamba" ? [{module:"inkanyamba" as const,changes:{wrath:2}}] : []),
    ...(initializeBilly && selection.killer === "Billy the Bear" ? [{ module:"billy" as const, changes:{
      powerSourcesReady:true, ...Object.fromEntries([1,2,3,4,5].map(id => [`source.${id}.status`,id === 5 ? "set-aside" : "active"])),
    } }] : []),
    ...(initializeKiller && selection.killer === "Geppetto"
      ? [{ module: "geppetto" as const, changes: initialGeppettoPuppets() }]
      : []),
    ...(initializeCarnival && selection.location === "Carnival of Blood"
      ? [
          {
            module: "carnival" as const,
            changes: carnivalStartingObservations(selection.startingEvent),
          },
        ]
      : []),
    ...(initializeMaple && selection.location === "Maple Lane" ? mapleStartingObservations(selection.startingEvent).map(changes=>({module:"maple" as const,changes})) : []),
    ...startingEventObservations(selection),
  ];
}
