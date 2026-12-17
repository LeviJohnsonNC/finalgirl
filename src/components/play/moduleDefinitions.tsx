import {ABBEY,ABBEY_MODULE} from '../../../supabase/functions/_shared/play/abbeyCatalog';
import {abbeyArt} from './abbeyArt';
import {abbeySummary} from './abbeySummary';
import {AbbeyControls} from './AbbeyControls';
import {BerithControls} from './BerithControls';
import {berithArt} from './berithArt';
import {BERITH,berithLabel} from '@/lib/play/berith';
import { PesadillaControls } from './PesadillaControls';
import { pesadillaArt } from './pesadillaArt';
import { PESADILLA, PESADILLA_MODULE } from '../../../supabase/functions/_shared/play/pesadillaCatalog';
import { freshPesadilla } from '../../../supabase/functions/_shared/play/pesadilla';
import { VolkarControls } from './VolkarControls';
import { volkarArt } from './volkarArt';
import { VOLKAR, huntLabel } from '../../../supabase/functions/_shared/play/volkar';
import { DESTINY, destinyOrder, destinySummary } from '@/lib/play/destiny';
import { destinyArt } from './destinyArt';
import { DestinyControls } from './DestinyControls';
import { HELLSCAPE, HELLSCAPE_MODULE, HELLSCAPE_PEOPLE } from "../../../supabase/functions/_shared/play/hellscape";
import { HellscapeControls } from "./HellscapeControls";
import hellscapeNexus from "@/assets/play/photos/hellscape/banner.webp";
import { RAZORFACE, RAZORFACE_MODULE, razorfaceState } from '../../../supabase/functions/_shared/play/razorface';
import { RazorfaceControls } from './RazorfaceControls';
import { razorfaceArt } from './razorfaceArt';
import { BIRDS, BIRDS_MODULE, birdsSummary, type BirdsTarget } from '../../../supabase/functions/_shared/play/birds';
import { BirdsControls } from './BirdsControls';
import { birdsArt } from './birdsArt';
import { PODARCHS, podarchBehavior } from '../../../supabase/functions/_shared/play/podarchs';
import { PodarchControls } from './PodarchControls';
import { podarchArt } from './podarchArt';
import '@/styles/podarchs.css';
import { MEGABGCON, MEGABGCON_MODULE } from "../../../supabase/functions/_shared/play/megabgconCatalog";
import { MegaBGConControls } from "./MegaBGConControls";
import { conArt } from "./megabgconArt";
import { MORT, MORT_MODULE, mortSummary } from '../../../supabase/functions/_shared/play/mort';
import { MortControls } from './MortControls';
import mortBanner from '@/assets/play/photos/mort/banner.webp';
import { WOLFE, WOLFE_MODULE } from '../../../supabase/functions/_shared/play/wolfeCatalog';
import { wolfeSummary } from '../../../supabase/functions/_shared/play/wolfe';
import { WolfeControls } from './WolfeControls';
import { wolfeArt } from './wolfeArt';
import { RATCHET_LADY, RATCHET_MODULE, ratchetCount } from '../../../supabase/functions/_shared/play/ratchetLady';
import { RatchetLadyControls } from './RatchetLadyControls';
import { ratchetLadyArt } from './ratchetLadyArt';
import { STATION, STATION_MODULE, initialStation, stationState, stationSummary } from '../../../supabase/functions/_shared/play/station';
import { StationControls } from './StationControls';
import { stationArt } from './stationArt';
import {OrganismCards} from "./OrganismControls";
import {organismArt} from "./organismArt";
import {ORGANISM, ORGANISM_MODULE, organismLiving, organismRoster} from "@/lib/play/organism";
import { SlayerControls } from './SlayerControls';
import { FALCONWOOD, FALCONWOOD_MODULE, falconwoodProgress, falconwoodState, missionById, missionByName } from '../../../supabase/functions/_shared/play/falconwood';
import { FalconwoodControls } from './FalconwoodControls';
import { falconwoodArt } from './falconwoodArt';
import { slayerArt } from './slayerArt';
import { SLAYER, SLAYER_MODULE, dimensionLabel, slayerState } from '@/lib/play/slayer';
import {MallControls} from './MallControls';
import {mallArt} from './mallArt';
import {MALL_MODULE,MALL,MALL_TRUST,mallState} from '@/lib/play/sunnydaze';
import { HunterControls } from './HunterControls';
import { hunterArt } from './hunterArt';
import { hunterState } from '@/lib/play/hunter';
import { WINGARD, WINGARD_MODULE } from '../../../supabase/functions/_shared/play/wingardCatalog';
import { wingardState } from '../../../supabase/functions/_shared/play/wingardCottage';
import { WingardControls } from './WingardControls';
import { wingardArt } from './wingardArt';
import { INTRUDERS, INTRUDER_MODULE, INTRUDER_MINORS, intruderMinorField } from "@/lib/play/intruders";
import { IntruderCards } from "./IntruderControls";
import { intruderArt } from "./intruderArt";
import { StorybookWoodsControls } from "./StorybookWoodsControls";
import { woodsArt } from "./woodsArt";
import { WOODS, WOODS_MODULE, woodsState, woodsBreadcrumbLabel } from "../../../supabase/functions/_shared/play/storybookWoods";
import { BigBadWolfControls } from "./BigBadWolfControls";
import { wolfArt } from "./wolfArt";
import { WOLF, WOLF_MINORS, wolfMinorField, wolfModeLabel } from "@/lib/play/bigBadWolf";
import {MarrekControls} from './MarrekControls';
import marrekBanner from '@/assets/play/banners/marrek.webp';
import {marrekState,marrekExits} from '@/lib/play/marrekWarehouse';
import {TormentorControls} from './TormentorControls';
import {tormentorState} from '@/lib/play/tormentor';
import tormentorBanner from '@/assets/play/banners/tormentor.webp';
import {ShadyAcresControls} from './ShadyAcresControls';
import {shadyArt} from './shadyAcresArt';
import {shadyState,shadyChildrenCount} from '@/lib/play/shadyAcres';
import { GrimlashControls } from './GrimlashControls';
import { grimlashArt } from './grimlashArt';
import { harvestLevel } from '@/lib/play/grimlash';
import { KonradControls } from './KonradControls';
import { konradArt } from './konradArt';
import { konradState, konradToggle, KONRAD_FUNCTIONS, KONRAD_SHAFTS } from '@/lib/play/konrad';
import { EvomorphControls } from './EvomorphControls';
import evomorphBanner from '@/assets/play/banners/evomorph.webp';
import { CreechControls } from './CreechControls';
import creechBanner from '@/assets/play/banners/creech.webp';
import { PoltergeistControls } from './PoltergeistControls';
import { moduleBanners } from "./moduleBanners";
import { GrovesControls } from "./GrovesControls";
import { InkanyambaControls } from "./InkanyambaControls";
import { MapleControls } from "./MapleControls";
import { MAPLE_HOUSES, MAPLE_EXITS, MAPLE_PEOPLE } from "../../../supabase/functions/_shared/play/maple";
import { CarnivalControls } from "./CarnivalControls";
import { carnivalSummary } from "@/lib/play/modules";
import { GeppettoControls } from "./GeppettoControls";
import { geppettoPuppetCounts } from "@/lib/play/modules";
import { summarizePlay, type PlayEvent } from "@/lib/play/events";
import { moduleState } from "@/lib/play/modules";
import {
  BUDDIES,
  SPECIAL_VICTIMS,
} from "../../../supabase/functions/_shared/play/buddyland";
import {
  CAMP_VICTIMS,
  HANS_MINOR_POWERS,
} from "../../../supabase/functions/_shared/play/camp";
import { BuddylandControls } from "./BuddylandControls";
import { CampControls } from "./CampControls";
import type { ModuleArt } from "./ModuleArtwork";
import { FrightControls } from "./FrightControls";

export interface ControlsProps {
  blocked?: boolean;
  birdsRequired?: BirdsTarget;
  destinyOrder?: string;
  mission?: string | null;
  falconwoodFresh?: boolean;
  stationFresh?: boolean;
  volkarFresh?: boolean;
  abbeyFresh?: boolean;
  onAbbeyFinish?: () => void;
  pesadillaFresh?: boolean;
  mortFresh?: boolean;
  razorfaceFresh?: boolean;
  setupScenario?: string | null;
  startingEvent?: string | null;
  killer: string;
  location: string;
  finalGirl: string;
  finalGirlStartingHealth?: number;
  events: PlayEvent[];
  onDeath?: (event:PlayEvent) => void;
  onEvent: (event: PlayEvent) => boolean;
}
type State = ReturnType<typeof moduleState>;
export type SharedControlCapability =
  | "objective"
  | "minor-effect"
  | "character"
  | "event"
  | "reveals"
  | "minor-power";
interface Definition {
  capabilities: readonly SharedControlCapability[];
  id: typeof ABBEY_MODULE | 'berith' | typeof PESADILLA_MODULE | 'volkar' | 'destiny' | 'podarchs' | typeof HELLSCAPE_MODULE | typeof RAZORFACE_MODULE | typeof BIRDS_MODULE | typeof MEGABGCON_MODULE | typeof MORT_MODULE | typeof WOLFE_MODULE | typeof RATCHET_MODULE | typeof STATION_MODULE | typeof ORGANISM_MODULE | typeof FALCONWOOD_MODULE | typeof SLAYER_MODULE | typeof MALL_MODULE | "hunter" | typeof WINGARD_MODULE | "intruders" | "storybook-woods" | "big-bad-wolf" | "marrek" | "tormentor" | "shady-acres" | "grimlash" | "konrad" | "evomorph" | "creech" | "poltergeist" | "groves" | "inkanyamba" | "billy" | "hans" | "buddyland" | "camp" | "geppetto" | "carnival" | "fright" | "maple";
  owner: "killer" | "location";
  match: string;
  title: string;
  art: ModuleArt;
  summary: (state: State, props?: ControlsProps) => string;
  Controls: (props: ControlsProps) => React.ReactNode;
}
const peopleSummary = (
  state: State,
  ids: readonly { id: string }[],
  prefix: string,
  active: string,
) => {
  const recorded = ids.filter(
    (person) => state[`${prefix}.${person.id}`] !== undefined,
  );
  if (!recorded.length) return "No people recorded";
  const count = recorded.filter(
    (person) => state[`${prefix}.${person.id}`] === active,
  ).length;
  return `${count} in play · ${recorded.length} recorded`;
};
// Adding a module registers its owner, artwork and controls here. Location
// never determines the killer's controls (and vice versa).
const stationDefinition: Definition = {id:STATION_MODULE,owner:'location',match:STATION,title:'Inside Station 2891',art:stationArt.banner,
  capabilities:['character','event'],Controls:StationControls,
  summary:(fields,props)=>stationSummary(stationState(!props.events.length&&props.stationFresh?initialStation(props.startingEvent):fields))};
export const moduleDefinitions: Definition[] = [
 stationDefinition,
 {id: HELLSCAPE_MODULE, owner: "location", match: HELLSCAPE, title: "Inside Hellscape",
  art: {src: hellscapeNexus, position: "50% 52%"}, capabilities: ["character"], Controls: HellscapeControls,
  summary: state => Object.keys(state).length
    ? peopleSummary(state, HELLSCAPE_PEOPLE, "person", "in-play")
    : "The Nexus"},
 {id:RAZORFACE_MODULE,owner:'killer',match:RAZORFACE,title:RAZORFACE,art:razorfaceArt('banner'),
  capabilities:['objective','reveals','minor-power'],Controls:RazorfaceControls,summary:(_fields,props)=>{
    const state = razorfaceState(summarizePlay(props.events).entries);
    if (state.result === 'exhausted') return 'Affliction deck exhausted';
    return state.active === undefined ? 'Afflictions unrecorded' : state.active.length ? `${state.active.length} Afflictions in play` : 'Afflictions cleared';
  }},
 {id:'berith',owner:'killer',match:BERITH,title:'Berith · The Fallen Angel',art:berithArt('banner'),capabilities:['objective','reveals','minor-power'],Controls:BerithControls,summary:berithLabel},
 {id:'volkar',owner:'killer',match:VOLKAR,title:VOLKAR,art:volkarArt('banner'),capabilities:['reveals','minor-power'],Controls:VolkarControls,summary:(state,props)=>huntLabel(state.hunt ?? (props?.volkarFresh && !props.events.length ? "concealed" : undefined))},
 {id:'destiny',owner:'killer',match:DESTINY,title:DESTINY,art:destinyArt('banner'),
  capabilities:['character','minor-effect','reveals'],Controls:DestinyControls,
  summary:(state, props) => [destinyOrder(props?.destinyOrder)?.name, destinySummary(state)].filter(Boolean).join(" · ")},
 {id:'podarchs', owner:'killer', match:PODARCHS, title:PODARCHS, art:podarchArt('banner'), capabilities:['objective','reveals','minor-effect'], Controls:PodarchControls,
  summary:(_fields,props)=>podarchBehavior(summarizePlay(props?.events ?? []).bloodlust)},
 {id:MORT_MODULE,owner:'killer',match:MORT,title:MORT,art:{src:mortBanner,position:'74% 36%'},capabilities:['reveals'],Controls:MortControls,
  summary:(_fields,props)=>mortSummary(summarizePlay(props?.events??[]).entries,props?.mortFresh === true && !props.events.length)},
 {id:RATCHET_MODULE, owner:'killer', match:RATCHET_LADY, title:RATCHET_LADY, art:ratchetLadyArt('banner'),
  capabilities:['reveals','minor-power'], Controls:RatchetLadyControls,
  summary:state=>ratchetCount(state.maniacs) ? `Maniacs ${state.maniacs}/6${state.calmRemoved ? ' · Calm removed' : ''}` :
    state.calmRemoved ? 'Maniacs unrecorded · Calm removed' : 'Maniacs unrecorded'},
 {id:FALCONWOOD_MODULE,owner:'location',match:FALCONWOOD,title:'Inside Falconwood',art:falconwoodArt('header'),
  capabilities:[],Controls:FalconwoodControls,summary:(fields,props)=>{
    const state=falconwoodState(fields);
    const mission=missionById(state.mission)??missionByName(props?.mission);
    return mission ? `${mission.name} · ${falconwoodProgress({...state,mission:mission.id})}` : falconwoodProgress(state);
 } },
 {id:ABBEY_MODULE,owner:'location',match:ABBEY,title:ABBEY,art:abbeyArt('header'),capabilities:['character','event'],Controls:AbbeyControls,summary:abbeySummary},
 {id:PESADILLA_MODULE,owner:'location',match:PESADILLA,title:PESADILLA,art:pesadillaArt('header'),capabilities:['character','event','minor-power'],Controls:PesadillaControls,summary:(state,props)=>{
   const current=props?.pesadillaFresh && !props.events.length ? freshPesadilla(props.killer,props.startingEvent) : state;
   return current.huey === true ? 'Huey in the Clearing' : current.huey === false ? 'Huey away' : 'Huey unrecorded';
 }},
 {id:MALL_MODULE,owner:'location',match:MALL,title:'Inside Sunnydaze Mall',art:mallArt('header'),capabilities:['character','event','minor-power'],Controls:MallControls,summary:f=>{const s=mallState(f);return `Savior ${s.savior==='present'?'in play':s.savior}${s.trust===null?'':` · ${MALL_TRUST[s.trust]}`}`;}},
 {id:ORGANISM_MODULE,owner:"killer",match:ORGANISM,title:ORGANISM,art:organismArt("header"),capabilities:["reveals","minor-power"],Controls:OrganismCards,
  summary:state=>{const roster=organismRoster(state);return roster.some(figure=>figure.status)?`${roster.filter(figure=>figure.status==="exposed").length} Exposed · ${organismLiving(state).length} revealed and active${roster.some(figure=>!figure.status)?" · Some unrecorded":""}`:"Roster unrecorded";}},
 {id:SLAYER_MODULE,owner:'killer',match:SLAYER,title:'Slayer',art:slayerArt('header'),capabilities:['reveals','minor-power'],Controls:SlayerControls,
  summary:fields=>{const s=slayerState(fields);return `Final Girl · ${dimensionLabel(s.girl)} / Slayer · ${dimensionLabel(s.slayer)}${s.collapsed ? ' · Rift Collapse recorded' : ''}`;}},
 {id:'hunter',owner:'killer',match:'The Hunter',title:'The Hunter',art:hunterArt('header'),capabilities:['reveals','minor-power'],Controls:HunterControls,summary:fields=>{const s=hunterState(fields);return s.phase==='unknown'?'Model not recorded':s.phase==='mark-v'?`Mark V · ${s.remaining??'?'} Parts`:s.phase==='countdown'?`Mark V shut down · Countdown ${s.countdown??'?'}`:`Mark X active · Mark V ${s.ally==='alive'?'Ally':s.ally}`;}},
  {id:WINGARD_MODULE,owner:'location',match:WINGARD,title:'Inside Wingard Cottage',
    art:wingardArt('header'),capabilities:['character','event'],Controls:WingardControls,
    summary:fields=>{
      const state=wingardState(fields);
      const crafted=Object.values(state.recipes).filter(item=>item.status==='crafted').length;
      const offers=Object.values(state.recipes).filter(item=>item.status==='offered').length;
      return crafted||offers ? `${offers} offers · ${crafted} crafted` : 'Workbench · Cottage Events';
    }},
  {id:INTRUDER_MODULE,owner:'killer',match:INTRUDERS,title:INTRUDERS,art:intruderArt('header'),
    capabilities:['reveals','minor-power'],
    summary:state=>{
      const count=INTRUDER_MINORS.filter(card=>Number(state[intruderMinorField(card.id)])>0).length;
      return count ? `${count} active Minor ${count===1?'Power':'Powers'}` : 'Minor Powers · Dark Power · Finale';
    }, Controls:IntruderCards},
  {id:WOODS_MODULE,owner:"location",match:WOODS,title:"Inside Storybook Woods",art:woodsArt("banner"),
    capabilities:["event","character"],summary:state=>{
      const woods=woodsState(state);
      const crossings=[woods.toll && "Toll Bridge",woods.raft && "Raft",woods.breadcrumb && woods.breadcrumb!=="absent" && woodsBreadcrumbLabel(woods.breadcrumb)].filter(Boolean);
      return crossings.join(" · ") || (Object.keys(woods).length ? "River and woodland paths" : "Crossings not recorded");
    },Controls:StorybookWoodsControls},
  {
    id: "big-bad-wolf",
    owner: "killer",
    match: WOLF,
    title: "The Big Bad Wolf",
    art: wolfArt("header"),
    capabilities: ["reveals", "minor-power"],
    summary: state => {
      const active = WOLF_MINORS.filter(card => Number(state[wolfMinorField(card.id)]) > 0).length;
      return `${wolfModeLabel(state.mode, state.powerRevealed)} · ${active} active Minor ${active === 1 ? "Power" : "Powers"}`;
    },
    Controls: BigBadWolfControls,
  },
 {id:'marrek',owner:'location',match:'Marrek Warehouse',title:'Inside Marrek Warehouse',art:{src:marrekBanner,fit:'slice',position:'50% 42%'},capabilities:['character','event'],summary:state=>{const s=marrekState(state),exits=Object.values(marrekExits(s));return `${exits.filter(v=>v===true).length}/3 locked · ${exits.some(v=>v===null)?'partly recorded':s.withZipp?'Zipp with you':'Physical locks'}`;},Controls:p=><MarrekControls {...p}/>},
 {id:'tormentor',owner:'killer',match:'The Tormentor',title:'The Tormentor',art:{src:tormentorBanner,fit:'slice',position:'70% 9%'},capabilities:['reveals'],summary:state=>{const s=tormentorState(state),active=Object.values(s.traps).filter(t=>t.status==='active');return `${s.presence==='unknown'?'Presence not recorded':s.presence==='on-board'?'On the board':'Unseen'} · ${s.pendingSetup?'Starting trap not recorded':!s.known?'Trap list incomplete':`${active.length} active trap${active.length===1?'':'s'}`}`;},Controls:p=><TormentorControls {...p}/>},
 {id:'shady-acres',owner:'location',match:'Shady Acres',title:'Inside Shady Acres',art:shadyArt('header'),capabilities:['character','event'],summary:state=>{const s=shadyState(state),n=shadyChildrenCount(s);return `${n===null?'Children not fully recorded':`${n}/3 Children on board`} · ${s.curses.length?s.curses.filter(c=>c.status==='active').length+' Curse'+(s.curses.filter(c=>c.status==='active').length===1?'':'s')+' in play':s.initialized?'No Curses revealed':'Curses not recorded'}`;},Controls:props=><ShadyAcresControls {...props}/>},
 {id:'grimlash',owner:'killer',match:'Grimlash',title:'Grimlash · The Old One',art:grimlashArt('header'),capabilities:['reveals','minor-power'],summary:s=>`Harvest Madness ${s.position===undefined?'not recorded':harvestLevel(s.position)===4?'Skull':`Level ${harvestLevel(s.position)} · ${s.position}/10`}`,Controls:p=><GrimlashControls {...p}/>},
 {id:"konrad",owner:"location",match:"USS Konrad",title:"Aboard USS Konrad",art:konradArt("header"),capabilities:["character","event","minor-power"],summary:state=>{const s=konradState(state);
 const describe=(keys:string[],noun:string)=>{const values=keys.map(key=>konradToggle(s,key)),known=values.filter(v=>v!==undefined);return known.length?`${known.filter(Boolean).length}/${known.length} ${noun}${known.length<keys.length?' (partly recorded)':''}`:`${noun.replace(/ (on|open)$/,'')} not recorded`;};
 return describe(KONRAD_FUNCTIONS.map(f=>`system:${f.id}`),'systems on')+' · '+describe(KONRAD_SHAFTS.map(id=>`shaft:${id}`),'shafts open');
},Controls:props=><KonradControls {...props}/>},
 {id:'evomorph',owner:'killer',match:'Evomorph',title:'The Evomorph',art:{src:evomorphBanner,fit:'slice',position:'65% center'},capabilities:['reveals','minor-power'],summary:state=>`${state.stage?String(state.stage).replace(/^./,s=>s.toUpperCase()):'Stage not recorded'} · ${state.presence==='vanished'?'Hidden':state.presence==='on-board'?'Visible':'Presence not recorded'}`,Controls:props=><EvomorphControls {...props}/>},
 {id:MEGABGCON_MODULE,owner:"location",match:MEGABGCON,title:"Inside MegaBGCon",art:conArt("banner"),capabilities:["character","event"],Controls:MegaBGConControls,
  summary:()=>""},
 {id:WOLFE_MODULE,owner:'location',match:WOLFE,title:'Inside Wolfe Asylum',art:wolfeArt('banner'),capabilities:['character','event'],summary:wolfeSummary,Controls:props=><WolfeControls {...props}/>},
 {id:'creech',owner:'location',match:'Creech Manor',title:'Inside Creech Manor',art:{src:creechBanner,fit:'slice',position:'70% center'},capabilities:['character','event'],summary:state=>`Ladder: ${state.ladder??'not recorded'} · Helicopter: ${state['helicopter.used']===true?'used':state['event.helicopter']==='active'?'available':'not recorded'}`,Controls:props=><CreechControls {...props}/>},
  {id:BIRDS_MODULE,owner:'killer',match:BIRDS,title:'Terror From Above',art:birdsArt('banner'),capabilities:['objective','minor-effect','reveals'],summary:(state,props)=>birdsSummary(state,props?.birdsRequired),Controls:BirdsControls},
  {id:'poltergeist',owner:'killer',match:'Poltergeist',title:'The Poltergeist',art:moduleBanners.poltergeist,capabilities:['objective','minor-effect','reveals'],summary:state=>`Carolyn: ${state.carolyn===undefined?'not recorded':String(state.carolyn).replace(/-/g,' ')} · Mr. Floppy: ${state.floppy===undefined?'not recorded':String(state.floppy).replace(/-/g,' ')}`,Controls:props=><PoltergeistControls {...props}/>},
  {id:"groves",owner:"location",match:"Sacred Groves",title:"Inside Sacred Groves",art: moduleBanners.groves,capabilities:["character","event"],summary:state=>`Divine Wrath ${typeof state.wrath === "number" ? `${state.wrath}/10` : "not recorded"}${state.finaleRevealed ? " · Finale active" : ""}`,Controls:props=><GrovesControls {...props}/>},
  {id:"inkanyamba",owner:"killer",match:"Inkanyamba",title:"Inkanyamba · The Avenger",art: moduleBanners.inkanyamba,capabilities:["reveals","minor-power"],summary:state=>`Killer Wrath ${typeof state.wrath === "number" ? `${state.wrath}/10` : "not recorded"}`,Controls:props=><InkanyambaControls {...props}/>},
  { id:"maple", owner:"location", match:"Maple Lane", title:"Inside Maple Lane", art: moduleBanners.maple, capabilities:["character","event"], summary:state=>{
    const known=MAPLE_HOUSES.filter(h=>typeof state[`house.${h.id}`]==="boolean");
    const searched=known.filter(h=>state[`house.${h.id}`]===true).length;
    const blocked=MAPLE_EXITS.filter(e=>state[`exit.${e}`]===true).length;
    const knownExits=MAPLE_EXITS.filter(e=>typeof state[`exit.${e}`]==="boolean").length;
    const present=MAPLE_PEOPLE.filter(p=>state[`person.${p.id}`]==="in-play").length;
    return `${known.length?`${searched}/${known.length} recorded Houses searched`:"House searches not recorded"} · ${knownExits?`${blocked} blocked Exits (${knownExits}/4 recorded)`:"Exit status not recorded"}${state.fire&&state.fire!=="none"?" · Fire active":""}${present?` · ${present} people in play`:""}`;
  },Controls:props=><MapleControls {...props}/> },
  {id:"fright",owner:"killer",match:"Dr. Fright",title:"Dr. Fright · The Dream Doctor",art: moduleBanners.fright,capabilities:["reveals","minor-power"],summary:state=>state.sleep?`${state.sleep === "unknown"?"Sleep state not recorded":state.sleep === "asleep"?"Asleep":"Awake"}${state.mode === "digital"?` · Boiler Room ${state.progress}/4`:" · Physical cards"}`:"Sleep state not recorded",Controls:props=><FrightControls {...props}/>},
  {
    id: "geppetto",
    capabilities: ["reveals", "minor-power"],
    owner: "killer",
    match: "Geppetto",
    title: "Geppetto & his Puppets",
    art: moduleBanners.geppetto,
    summary: (state) => {
      const c = geppettoPuppetCounts(state);
      return c.recorded
        ? `${c.onBoard} on board · ${c.ready} ready · ${c.exhausted} exhausted`
        : "Puppet tray not recorded";
    },
    Controls: (props) => <GeppettoControls {...props} />,
  },
  {
    id: "billy",
    capabilities: ["reveals", "minor-power"],
    owner: "killer",
    match: "Billy the Bear",
    title: "Billy & his Buddies",
    art: moduleBanners.billy,
    summary: (state) => {
      const active = BUDDIES.filter(
        (b) => state[`buddy.${b.id}.status`] === "active",
      ).length;
      const recorded = BUDDIES.filter(b => state[`buddy.${b.id}.status`] !== undefined).length;
      const sources = [1, 2, 3, 4, 5].filter((id) =>
        ["active", "inactive"].includes(String(state[`source.${id}.status`])),
      );
      const on = sources.filter(
        (id) => state[`source.${id}.status`] === "active",
      ).length;
      return `${recorded ? `${active} ${active === 1 ? "Buddy" : "Buddies"} in play (${recorded}/${BUDDIES.length} recorded)` : "Buddies not recorded"} · ${sources.length ? `${on}/${sources.length} sources on` : "Sources not recorded"}`;
    },
    Controls: (props) => (
      <BuddylandControls {...props} part="killer" embedded />
    ),
  },
  {
    id: "hans",
    capabilities: ["reveals", "minor-power"],
    owner: "killer",
    match: "Hans",
    title: "Hans the Butcher",
    art: moduleBanners.hans,
    summary: (state) =>
      HANS_MINOR_POWERS.map((power) => {
        const health = state[`minor.${power.id}.health`];
        return `${power.name}: ${health === undefined ? "not recorded" : `${health}/2`}`;
      }).join(" · "),
    Controls: (props) => <CampControls {...props} part="killer" />,
  },
  {
    id: "buddyland",
    capabilities: ["character"],
    owner: "location",
    match: "Buddyland",
    title: "Inside Buddyland",
    art: moduleBanners.buddyland,
    summary: (state) =>
      peopleSummary(state, SPECIAL_VICTIMS, "victim", "on-board"),
    Controls: (props) => (
      <BuddylandControls {...props} part="location" embedded />
    ),
  },
  {
    id: "camp",
    capabilities: ["character", "event"],
    owner: "location",
    match: "Camp Happy Trails",
    title: "Inside Camp Happy Trails",
    art: moduleBanners.camp,
    summary: (state) => {
      const active = Object.entries(state).filter(
        ([key, value]) => key.startsWith("event.") && value === "active",
      ).length;
      return `${peopleSummary(state, CAMP_VICTIMS, "victim", "in-play")} · ${active} active effects`;
    },
    Controls: (props) => <CampControls {...props} part="location" />,
  },
  {
    id: "carnival",
    capabilities: ["character", "event"],
    owner: "location",
    match: "Carnival of Blood",
    title: "Inside Carnival of Blood",
    art: moduleBanners.carnival,
    summary: carnivalSummary,
    Controls: (props) => <CarnivalControls {...props} />,
  },
];
