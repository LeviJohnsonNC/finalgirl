import {ABBEY,ABBEY_MODULE} from '../../supabase/functions/_shared/play/abbeyCatalog';
import {abbeyOwnsLog,freshAbbey,abbeyParent} from '../../supabase/functions/_shared/play/abbey';
import {BERITH, BERITH_MAX, berithOwnsLog} from '@/lib/play/berith';
import { freshPesadilla, pesadillaOwnsLog, pesadillaParent, resolvePesadilla } from '../../supabase/functions/_shared/play/pesadilla';
import { PESADILLA, PESADILLA_MODULE } from '../../supabase/functions/_shared/play/pesadillaCatalog';
import {volkarOwnsLog} from '../../supabase/functions/_shared/play/volkar';
import { DESTINY_MAX } from '@/lib/play/destiny';
import { HELLSCAPE, HELLSCAPE_MODULE } from "../../supabase/functions/_shared/play/hellscape";
import { MEGABGCON } from "../../supabase/functions/_shared/play/megabgconCatalog";
import { conOwnsLog } from "../../supabase/functions/_shared/play/megabgcon";
import { MORT, MORT_MODULE, canRecordMort, mortOwnsLog, mortParent, mortState } from '../../supabase/functions/_shared/play/mort';
import { WOLFE, WOLFE_MODULE } from '../../supabase/functions/_shared/play/wolfeCatalog';
import { initialWolfe, resolveWolfe, wolfeOwnsLog, wolfeParent } from '../../supabase/functions/_shared/play/wolfe';
import { RATCHET_LADY, RATCHET_MODULE, RATCHET_INITIAL, RATCHET_MAX_BLOODLUST, ratchetLogBelongsTo } from '../../supabase/functions/_shared/play/ratchetLady';
import { STATION, STATION_MODULE, initialStation, resolveStationAction, stationParent } from '../../supabase/functions/_shared/play/station';
import {MALL,MALL_MODULE,initialMall,resolveMallAction,mallParent} from '@/lib/play/sunnydaze';
import { FALCONWOOD, FALCONWOOD_MODULE, initialFalconwood, falconwoodParent, missionByName, resolveFalconwoodAction } from "../../supabase/functions/_shared/play/falconwood";
import { ORGANISM, ORGANISM_MODULE, ORGANISM_MAX_BLOODLUST, initialOrganism, organismParent, resolveOrganismAction, sameOrganismChanges } from "@/lib/play/organism";
import { SLAYER, SLAYER_MODULE, initialSlayer, resolveSlayerAction, slayerParent } from "@/lib/play/slayer";
import { HUNTER, HUNTER_MODULE, initialHunter, resolveHunterAction, hunterParent, hunterState } from '@/lib/play/hunter';
import { canUndoHunter, sameHunterChanges } from '@/lib/play/events';
import { WINGARD, WINGARD_MODULE } from '../../supabase/functions/_shared/play/wingardCatalog';
import { initialWingard, resolveWingardAction, wingardParent } from '../../supabase/functions/_shared/play/wingardCottage';
import { WOODS, WOODS_MODULE, initialWoods, resolveWoodsAction, woodsParent } from "../../supabase/functions/_shared/play/storybookWoods";
import { INTRUDERS, INTRUDER_MODULE, initialIntruders, intruderParent, resolveIntruderAction, sameIntruderChanges } from "@/lib/play/intruders";
import { canUndoIntruder, validIntruderHistory } from "@/lib/play/events";
import { WOLF } from '@/lib/play/bigBadWolf';
import {marrekParent,resolveMarrekAction} from '@/lib/play/marrekWarehouse';
import {tormentorParent,resolveTormentorAction} from '@/lib/play/tormentor';
import {shadyParent,resolveShadyAction} from '@/lib/play/shadyAcres';
import { grimlashParent, resolveGrimlashAction } from '@/lib/play/grimlash';
import { konradParent, resolveKonradAction } from '../../supabase/functions/_shared/play/konrad';
import { evomorphParent, resolveEvomorphAction } from '../../supabase/functions/_shared/play/evomorph';
import { RAZORFACE, RAZORFACE_MODULE, RAZORFACE_MAX_BLOODLUST, razorfaceEntry } from '../../supabase/functions/_shared/play/razorface';
import { PODARCHS, PODARCH_MAX, podarchOwnsLog } from '../../supabase/functions/_shared/play/podarchs';
import { BIRDS, BIRDS_MODULE, BIRDS_MAX_BLOODLUST, birdsLogBelongsTo, initialBirds, isBirdsTarget, resolveBirdsAction, sameBirdsChanges } from '../../supabase/functions/_shared/play/birds';
import { poltergeistParent, resolvePoltergeistAction } from '../../supabase/functions/_shared/play/poltergeist';
import { resolveGrovesAction } from "../../supabase/functions/_shared/play/groves";
import { useCallback } from 'react';
import { toast } from 'sonner';
import { useAuth } from './useAuth';
import { readStoredValue, useLocalStorage } from './useLocalStorage';
import { canUndoMort, validPlayLog, canUndoFalconwood, canUndoWingard, canUndoMarrek, canUndoTormentor, canUndoShady, canUndoGrimlash, canUndoKonrad, canUndoEvomorph, canChangeDeathCount, isPlayEvent, isPermanentMoment, newPlayEvent, summarizePlay, type PlayEvent } from '@/lib/play/events';
import { ActiveGame, isActiveGame } from '@/lib/activeGame';
import { resolveCreechAction } from '../../supabase/functions/_shared/play/creech';
import { mapleLinkedChange } from '../../supabase/functions/_shared/play/maple';
import { initialModuleObservations, moduleState } from '@/lib/play/modules';
import { frightState, parseFright, initialFright, validFrightSuccessor } from '../../supabase/functions/_shared/play/fright';
import { discardedGamesKey, isGameDiscarded } from '@/lib/discardedGames';
import { playStartingValues } from '@/lib/play/defaults';

export function useActiveGame() {
  const { user, isAuthReady } = useAuth();
  const key = `final-girl-active-game-v1:${user?.id ?? 'guest'}`;
  const owner = user?.id ?? 'guest';
  useLocalStorage(discardedGamesKey(owner), {});
  const [stored, setStored] = useLocalStorage<ActiveGame | null>(key, null);
  const activeGame = isAuthReady && isActiveGame(stored) && !isGameDiscarded(owner, stored.id) ? stored : null;
  const save = useCallback((game: ActiveGame | null) => {
    if (game && isGameDiscarded(owner, game.id)) return false;
    const ok = setStored(game);
    if (!ok) toast.error('This device could not save your game progress. Free browser storage and try again.');
    return ok;
  }, [setStored, owner]);
  const checkpoint = useCallback((id: string, updates: Partial<ActiveGame>) => {
    if (isGameDiscarded(owner, id)) return false;
    const ok = setStored(previous => previous?.id === id ? { ...previous, ...updates, ...(updates.playDrafts && {playDrafts: {...previous.playDrafts, ...updates.playDrafts}}), id, version: 1 } : previous);
    if (!ok) toast.error('Your latest progress could not be saved on this device. Please keep this page open.');
    return ok;
  }, [setStored, owner]);
  const updateFormDraft = useCallback((id: string, fields: Record<string, unknown>) => {
    if (isGameDiscarded(owner, id)) return false;
    const ok = setStored(previous => previous?.id === id ? { ...previous, formDraft: { ...previous.formDraft, ...fields } } : previous);
    if (!ok) toast.error('This device could not save the form. Free browser storage and try again.');
    return ok;
  }, [setStored, owner]);
  const appendPlayEvent = useCallback((id: string, event: PlayEvent) => {
    if (isGameDiscarded(owner, id)) return false;
    if (!isPlayEvent(event)) return false;
    let applied = false;
    const ok = setStored(previous => {
      if (previous?.id !== id || (previous.playEvents?.length ?? 0) >= 1000 || previous.playEvents?.some(e => e.id === event.id)) return previous;
      if (event.kind === 'start' && summarizePlay(previous.playEvents).tracked) return previous;
      // Shared reveal controls can be reached from two places. The durable log
      // owns uniqueness, including two taps arriving before React renders.
      if (isPermanentMoment(event) && summarizePlay(previous.playEvents).entries.some(entry => entry.kind === 'moment' && entry.momentType === event.momentType)) return previous;
      const log = previous.playEvents ?? [];
      const isBirds = previous.selection.killer === BIRDS;
      const destiny = previous.selection.killer === 'Destiny';
      if (event.destinyAction && !destiny) return previous;
      if (destiny && event.megabgconAction?.kind==='buggy' && event.megabgconAction.target==='killer') return previous;
      if (destiny && (
        event.kind==='state' && (event.field==='killerHealth' || event.field==='bloodlust' && Number(event.value)>DESTINY_MAX) ||
        event.kind==='moment' && (event.momentType==='finale' || event.momentType==='killer-revived')
      )) return previous;
      const firstPlayWrite = isBirds ? log.every(e => e.birdsAction?.command === 'review') : log.length === 0;
      const isBerith=previous.selection.killer===BERITH;
      if(!berithOwnsLog(previous.selection.killer,[event]))return previous;
      if(isBerith && event.kind==='state' && event.field==='killerHealth' && moduleState(summarizePlay(log).entries,'berith').fate)return previous;
      if(isBerith && (event.momentType==='killer-revived'||event.field==='bloodlust' && typeof event.value==='number' && event.value>BERITH_MAX))return previous;
      if(event.abbeyAction?.command==='review'&&!summarizePlay(log).tracked&&(!previous.playMode||previous.result)){
        const next=[...log,event];
        if(!abbeyOwnsLog(previous.selection,next)||!validPlayLog(next))return previous;
        applied=true;
        return {...previous,playEvents:next};
      }
      if(isBerith && event.moduleData?.module==='berith' && event.moduleData.changes.fate && !summarizePlay(log).tracked){
        const next=[...log,event];
        if(!validPlayLog(next))return previous;
        applied=true;
        return {...previous,playEvents:next};
      }
      const isRazorface = previous.selection.killer === RAZORFACE;
      if (event.moduleData?.module === RAZORFACE_MODULE && !isRazorface) return previous;
      if (isRazorface && event.kind === 'state' && event.field === 'bloodlust' &&
          typeof event.value === 'number' && event.value > RAZORFACE_MAX_BLOODLUST) return previous;
      const razorfaceAction = razorfaceEntry(event);
      if (razorfaceAction?.kind === 'token' && razorfaceAction.result === 'defeated' &&
          razorfaceAction.tabletop && !summarizePlay(log).tracked) {
        const next = [...log,event];
        if (!validPlayLog(next)) return previous;
        applied = true;
        return {...previous, playEvents:next};
      }
      if (!birdsLogBelongsTo(previous.selection.killer, [event])) return previous;
      if (isBirds && (event.kind === 'state' && (event.field === 'killerHealth' ||
          event.field === 'bloodlust' && typeof event.value === 'number' && event.value > BIRDS_MAX_BLOODLUST) ||
          event.kind === 'moment' && event.momentType === 'killer-revived')) return previous;
      if (event.birdsAction?.command === 'review') {
        // A physical result can be recorded without starting a digital Play log.
        const next = [...log, event];
        if (!validPlayLog(next)) return previous;
        applied = true;
        return {...previous, playEvents:next};
      }
      if (event.moduleData?.module === BIRDS_MODULE && !event.birdsAction) return previous;
      const isMort = previous.selection.killer===MORT;
      if (!mortOwnsLog(previous.selection.killer,[event],previous.selection.location) || event.kind==='undo' && !canUndoMort(log,event.target!) || event.kind==='restore' && !canUndoMort(log,event.target!,true)) return previous;
      if (isMort) {
        const state=mortState(summarizePlay(log).entries);
        if (event.kind==='moment' && (event.momentType==='finale'||event.momentType==='dark-power'||event.momentType==='killer-revived'&&!state.reveal)) return previous;
        if (event.kind==='state' && (event.field==='killerHealth' && (!state.reveal || Number(event.value)>26) || event.field==='bloodlust' && Number(event.value)>DESTINY_MAX)) return previous;
        if (event.kind==='reduce' && log.some(e=>e.id===event.target&&e.mortAction)) return previous;
      }
      if(event.kind==='undo'&&!canUndoWingard(log,event.target!))return previous;
      if (event.moduleData?.module === PESADILLA_MODULE && (!event.pesadillaAction || !pesadillaOwnsLog(previous.selection,[event]))) return previous;
      if((event.moduleData?.module===MALL_MODULE&&(!event.mallAction||previous.selection.location!==MALL))||(event.mallReference&&previous.selection.location!==MALL))return previous;
      const isStation = previous.selection.location === STATION;
      if ((event.moduleData?.module === STATION_MODULE && (!isStation || !event.stationAction)) ||
          (event.stationReference && !isStation)) return previous;
      const isFalconwood = previous.selection.location === FALCONWOOD;
      if (event.moduleData?.module === FALCONWOOD_MODULE && (!isFalconwood || !event.falconwoodAction) || event.falconwoodReference && !isFalconwood) return previous;
      if (event.falconwoodAction && missionByName(previous.selection.mission) && event.falconwoodAction.mission !== missionByName(previous.selection.mission)?.id) return previous;
      if (event.kind === "undo" && !canUndoFalconwood(log, event.target!)) return previous;
      if(event.moduleData?.module===WINGARD_MODULE && (previous.selection.location!==WINGARD || !event.wingardAction))return previous;
      if(event.wingardReference && previous.selection.location!==WINGARD)return previous;
      if(event.kind==='undo'&&!canUndoMarrek(log,event.target!))return previous;
      if (event.moduleData?.module === WOODS_MODULE && (previous.selection.location !== WOODS || !event.woodsAction)) return previous;
      if (event.woodsReference && previous.selection.location !== WOODS) return previous;
      if(event.moduleData?.module==='marrek'&&(previous.selection.location!=='Marrek Warehouse'||!event.marrekAction))return previous;
      if(previous.selection.location==='Marrek Warehouse'&&event.tormentorAction&&['exit','clear-exit'].includes(event.tormentorAction.command))return previous;
      if(event.kind==='undo'&&!canUndoTormentor(log,event.target!))return previous;
      if(event.moduleData?.module==='tormentor'&&(previous.selection.killer!=='The Tormentor'||!event.tormentorAction))return previous;
      if(event.kind==='undo'&&!canUndoShady(log,event.target!))return previous;
      if(event.moduleData?.module==='shady-acres'&&(previous.selection.location!=='Shady Acres'||!event.shadyAction))return previous;
      if(event.kind==='undo'&&!canUndoGrimlash(log,event.target!))return previous;
      if(event.moduleData?.module==='grimlash'&&(previous.selection.killer!=='Grimlash'||!event.grimlashAction))return previous;
      if(event.kind==='undo'&&!canUndoKonrad(log,event.target!))return previous;
      if(event.moduleData?.module==='konrad'&&(previous.selection.location!=='USS Konrad'||!event.konradAction))return previous;
      if(event.kind==='undo'&&!canUndoEvomorph(log,event.target!))return previous;
      if (event.kind === 'death-count' && !canChangeDeathCount(log, event)) return previous;
      if (!volkarOwnsLog(previous.selection.killer,[event],previous.selection.finalGirl) || !podarchOwnsLog(previous.selection.killer, [event], previous.selection.location)) return previous;
      if ([PODARCHS,"The Volk'ar"].includes(previous.selection.killer) && event.kind === 'state' && event.field === 'bloodlust' &&
          typeof event.value === 'number' && event.value > PODARCH_MAX) return previous;
      const isRatchetLady = previous.selection.killer === RATCHET_LADY;
      if (event.moduleData?.module===WOLFE_MODULE&&!event.wolfeAction) return previous;
      if (!conOwnsLog(previous.selection.location, previous.selection.killer, [event])) return previous;
      if (!wolfeOwnsLog(previous.selection.location,[event]) || !ratchetLogBelongsTo(previous.selection.killer, [event])) return previous;
      if (isRatchetLady && event.kind === 'state' && event.field === 'bloodlust' &&
          typeof event.value === 'number' && event.value > RATCHET_MAX_BLOODLUST) return previous;
      if (event.moduleData?.module === RATCHET_MODULE && !event.ratchetAction &&
          typeof event.moduleData.changes.maniacs === 'number') return previous;
      const isOrganism = previous.selection.killer===ORGANISM;
      if((event.moduleData?.module===ORGANISM_MODULE&&(!isOrganism||!event.organismAction))||(event.organismReference&&!isOrganism)) return previous;
      if(isOrganism&&((event.kind==="state"&&(event.field==="killerHealth"||event.field==="bloodlust"&&typeof event.value==="number"&&event.value>ORGANISM_MAX_BLOODLUST))||
        event.kind==="moment"&&["killer-revived","dark-power"].includes(event.momentType??""))) return previous;
      const isSlayer = previous.selection.killer === SLAYER;
      if ((event.moduleData?.module === SLAYER_MODULE && (!isSlayer || !event.slayerAction)) || (event.slayerReference && !isSlayer)) return previous;
      const isHunter=previous.selection.killer===HUNTER;
      if(event.moduleData?.module===HUNTER_MODULE&&(!isHunter||!event.hunterAction))return previous;
      if(event.hunterReference&&!isHunter)return previous;
      if(isHunter&&['mark-v','countdown'].includes(hunterState(moduleState(summarizePlay(log).entries,HUNTER_MODULE)).phase)&&((event.kind==='state'&&event.field==='killerHealth')||(event.kind==='moment'&&event.momentType==='killer-revived')))return previous;
      if(event.kind==='undo'&&!canUndoHunter(log,event.target!))return previous;
      const isIntruders=previous.selection.killer===INTRUDERS;
      if (event.intruderReference && !isIntruders) return previous;
      if (event.moduleData?.module===INTRUDER_MODULE && (!isIntruders || !event.intruderAction)) return previous;
      if (isIntruders && event.kind==='undo' && !canUndoIntruder(log,event.target!)) return previous;
      if (isIntruders && (event.kind==='state' && event.field==='killerHealth' ||
          event.kind==='moment' && event.momentType==='killer-revived')) return previous;
      if (isIntruders && event.kind==='state' && event.field==='bloodlust' && typeof event.value==='number' && event.value>10) return previous;
      const isWolf = previous.selection.killer === WOLF;
      if (!isWolf && (event.moduleData?.module === "big-bad-wolf" || event.wolfReference)) return previous;
      if (event.moduleData?.module === "big-bad-wolf") {
        const state = moduleState(summarizePlay(log).entries, "big-bad-wolf");
        const changes = event.moduleData.changes;
        if (changes.mode === "track" && state.powerRevealed) return previous;
        if (Object.entries(changes).every(([key, value]) => state[key] === (value ?? undefined))) return previous;
      }
      let accepted = event.kind === "killed"
        ? {...event,...(isMort && {mortReference:true as const}),...(isRatchetLady && {ratchetReference:true as const}),...(isOrganism && {organismReference:true as const}),...(isSlayer && {slayerReference:true as const}),...(isHunter && {hunterReference:true as const}),...(isIntruders && {intruderReference:true as const}),...(isWolf && {wolfReference:true as const}),...(previous.selection.location === WOODS && {woodsReference:true as const})}
        : event;
      if (event.kind === "killed" && previous.selection.location === MEGABGCON) accepted = { ...accepted, megabgconReference: true };
      if (event.kind==='killed' && previous.selection.location===WOLFE) accepted={...accepted,wolfeReference:true};
      if (event.kind === 'killed' && isStation) accepted = {...accepted, stationReference:true};
      if(event.kind==='killed'&&previous.selection.location===MALL)accepted={...accepted,mallReference:true};
      if (event.kind === "killed" && isFalconwood) accepted = {...accepted, falconwoodReference: true};
      if(event.kind==='killed' && previous.selection.location===WINGARD)accepted={...accepted,wingardReference:true};
      if(['Poltergeist','The Podarchs'].includes(previous.selection.killer) && ((event.kind==='state'&&event.field==='killerHealth') || (event.kind==='moment'&&event.momentType==='killer-revived'))) return previous;
      if (event.moduleData?.module === 'groves' && previous.selection.location !== 'Sacred Groves') return previous;
      if (event.linkedModule && !(event.moduleData?.module==='groves'&&previous.selection.location==='Sacred Groves'&&previous.selection.killer==='Inkanyamba') && !(event.moduleData?.module==='creech'&&previous.selection.location==='Creech Manor'&&previous.selection.killer==='Poltergeist')) return previous;
      if (isBirds && isBirdsTarget(previous.selection.birdsRequired) && event.creechAction?.kind === 'event' &&
          event.creechAction.id === 'hunters' && event.creechAction.active) return previous;
      if(event.moduleData?.module==='creech'&&(previous.selection.location!=='Creech Manor'||!event.creechAction||event.creechAction.parent!==(log[log.length-1]?.id??'root')))return previous;
      if (event.grovesAction && event.grovesAction.parent !== (log[log.length-1]?.id ?? 'root')) return previous;
      if (previous.selection.location === 'Sacred Groves' && event.kind === 'moment' && event.momentType === 'finale') accepted = {...accepted, grovesReference:true};
      if (previous.selection.killer === "Inkanyamba" && event.kind === "moment" && ["dark-power", "finale"].includes(event.momentType!)) accepted = {...accepted, inkanyambaReference:true};
      if (event.moduleData?.module === 'inkanyamba') {
        if (previous.selection.killer !== 'Inkanyamba') return previous;
        const state = moduleState(summarizePlay(log).entries, 'inkanyamba');
        const changes = event.moduleData.changes;
        if (changes.miracleResolved === true && (state.miracleResolved === true || state.finale !== 'we-need-a-miracle' || changes.wrath !== 10)) return previous;
        if (Object.entries(changes).every(([key,value]) => value === null ? state[key] === undefined : state[key] === value)) return previous;
      }
      if (event.moduleData?.module === HELLSCAPE_MODULE) {
        if (previous.selection.location !== HELLSCAPE || isBirds) return previous;
        const current = moduleState(summarizePlay(log).entries, HELLSCAPE_MODULE);
        const [key, value] = Object.entries(event.moduleData.changes)[0];
        if (value === null ? current[key] === undefined : current[key] === value) return previous;
      }
      if (event.moduleData?.module === 'maple' && previous.selection.location !== 'Maple Lane') return previous;
      if (event.moduleData?.module === 'fright') {
        const snapshot=parseFright(event.moduleData.changes.snapshot);
        if (previous.selection.killer !== 'Dr. Fright' || !snapshot || snapshot.parent !== (frightState(summarizePlay(log).entries)?.eventId ?? 'root') || !validFrightSuccessor(snapshot,log,summarizePlay(log).entries)) return previous;
      }
      // A tap arriving before the entry effect still gets a durable baseline.
      const baseline = event.kind !== 'start' && !summarizePlay(log).tracked
        ? [newPlayEvent({ kind: 'start', saved: 0, killed: 0, round: 1 })] : [];
      // Persist setup and the first tap together. Never backfill an existing log:
      // a player may already have resolved, cleared or undone the starting state.
      const setup = firstPlayWrite
        ? initialModuleObservations(previous.selection, previous.geppettoSetupVersion === 1, previous.carnivalSetupVersion === 1, previous.billySetupVersion === 1, previous.mapleSetupVersion === 1, previous.inkanyambaSetupVersion === 1, previous.grovesSetupVersion === 1, previous.poltergeistSetupVersion === 1, previous.creechSetupVersion === 1, previous.evomorphSetupVersion === 1, previous.konradSetupVersion === 1, previous.grimlashSetupVersion === 1, previous.shadySetupVersion === 1, previous.tormentorSetupVersion === 1, previous.marrekSetupVersion === 1).map(moduleData => newPlayEvent({ kind: 'module', moduleData }))
        : [];
      const volkar = previous.selection.killer === "The Volk'ar";
      if (volkar && firstPlayWrite && previous.volkarSetupVersion === 1)
        setup.push(newPlayEvent({kind:'module',moduleData:{module:'volkar',changes:{hunt:'concealed'}}}));
      if (isBirds && firstPlayWrite && isBirdsTarget(previous.selection.birdsRequired)) {
        setup.push(newPlayEvent({kind:'module', moduleData:{module:BIRDS_MODULE, changes:initialBirds(previous.selection.birdsRequired)}}));
      }
      if (log.length === 0 && previous.woodsSetupVersion === 1 && previous.selection.location === WOODS) {
        const changes = initialWoods(previous.selection.startingEvent);
        if (changes) setup.push(newPlayEvent({kind:"module",moduleData:{module:WOODS_MODULE,changes}}));
      }
      const freshStation = !log.length && isStation && previous.stationSetupVersion === 1;
      if (log.length === 0 && previous.wolfeSetupVersion === 1 && previous.selection.location === WOLFE)
        setup.push(newPlayEvent({kind:'module',moduleData:{module:WOLFE_MODULE,changes:initialWolfe(previous.selection.startingEvent)}}));
      if (freshStation) setup.push(newPlayEvent({kind:'module', moduleData:{module:STATION_MODULE,changes:initialStation(previous.selection.startingEvent)}}));
      if(log.length===0 && previous.wingardSetupVersion===1 && previous.selection.location===WINGARD) {
        setup.push(newPlayEvent({kind:'module',moduleData:{module:WINGARD_MODULE,changes:initialWingard(previous.selection.startingEvent)}}));
      }
      // Only genuinely new sessions get starting tracker observations. Include
      // them in the first durable write; legacy unknowns and Undo stay unknown.
      const freshWolf = isWolf && previous.wolfSetupVersion === 1;
      if (log.length === 0 && freshWolf) {
        setup.push(newPlayEvent({ kind: "module", moduleData: { module: "big-bad-wolf", changes: { mode: "track" } } }));
      }
      const freshAbbeyGame=firstPlayWrite&&previous.abbeySetupVersion===1&&previous.selection.location===ABBEY;
      if(freshAbbeyGame)setup.push(newPlayEvent({kind:'module',moduleData:{module:ABBEY_MODULE,changes:freshAbbey(previous.selection.killer,previous.selection.startingEvent)}}));
      const freshLocation = firstPlayWrite && previous.pesadillaSetupVersion === 1 && previous.selection.location === PESADILLA;
      if (freshLocation) setup.push(newPlayEvent({kind:"module",moduleData:{module:PESADILLA_MODULE,changes:freshPesadilla(previous.selection.killer,previous.selection.startingEvent)}}));
      if(!log.length&&previous.mallSetupVersion===1&&previous.selection.location===MALL)setup.push(newPlayEvent({kind:'module',moduleData:{module:MALL_MODULE,changes:initialMall(previous.selection.startingEvent)}}));
      const freshFalconwood = isFalconwood && previous.falconwoodSetupVersion === 1;
      const falconwoodSetup = !log.length && freshFalconwood && initialFalconwood(previous.selection.mission, previous.selection.startingEvent);
      if (falconwoodSetup) setup.push(newPlayEvent({kind:"module", moduleData:{module:FALCONWOOD_MODULE, changes:falconwoodSetup}}));
      const freshSlayer = isSlayer && previous.slayerSetupVersion === 1;
      if (!log.length && freshSlayer) setup.push(newPlayEvent({kind:"module", moduleData:{module:SLAYER_MODULE, changes:initialSlayer()}}));
      const freshHunter=isHunter&&previous.hunterSetupVersion===1;
      if(!log.length&&freshHunter)setup.push(newPlayEvent({kind:'module',moduleData:{module:HUNTER_MODULE,changes:initialHunter()}}));
      const freshMort = isMort && previous.mortSetupVersion === 1;
      if (!log.length && freshMort) setup.push(newPlayEvent({kind:"module",moduleData:{module:MORT_MODULE,changes:{initialized:true}}}));
      const freshRatchet = isRatchetLady && previous.ratchetSetupVersion === 1;
      if (!log.length && freshRatchet) setup.push(newPlayEvent({kind:'module',moduleData:{module:RATCHET_MODULE,changes:RATCHET_INITIAL}}));
      const freshOrganism=isOrganism&&previous.organismSetupVersion===1;
      if(!log.length&&freshOrganism) setup.push(newPlayEvent({kind:"module",moduleData:{module:ORGANISM_MODULE,changes:initialOrganism()}}));
      const freshIntruders=isIntruders && previous.intrudersSetupVersion===1;
      if (!log.length && freshIntruders) setup.push(newPlayEvent({kind:'module',moduleData:{module:INTRUDER_MODULE,changes:initialIntruders()}}));
      if (firstPlayWrite && (!volkar || previous.volkarSetupVersion===1) && (!isBirds || isBirdsTarget(previous.selection.birdsRequired)) && (!isMort||freshMort) && (!isRatchetLady||freshRatchet) && (!isIntruders||freshIntruders) && (!isOrganism||freshOrganism) && previous.coreTrackersVersion === 1 && (!isRazorface || previous.razorfaceSetupVersion === 1) && (!isWolf || freshWolf) && (!isHunter || freshHunter) && (!isSlayer || freshSlayer)) {
        const values = playStartingValues(previous.selection.killer, previous.selection.finalGirl);
        values.finalGirlHealth = previous.selection.finalGirlStartingHealth ?? values.finalGirlHealth;
        for (const field of ['finalGirlHealth', 'killerHealth', 'bloodlust', 'finalHorrorLevel'] as const) {
          const value = values[field];
          if (value !== undefined) setup.unshift(newPlayEvent({kind:'state',field,value}));
        }
      }
      if (log.length === 0 && previous.frightSetupVersion === 1 && previous.selection.killer === 'Dr. Fright' && event.moduleData?.module !== 'fright') setup.unshift(newPlayEvent({kind:'module',moduleData:{module:'fright',changes:{snapshot:JSON.stringify(initialFright())}}}));
      if(event.moduleData?.module==='volkar') {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const state=moduleState(entries,'volkar');
        const [key,value]=Object.entries(event.moduleData.changes)[0];
        if (state[key]===value || (value===null && state[key]===undefined)) return previous;
        if(key==='hunt' && (value==='hit' || value==='ambush') && state.hunt!=='concealed') return previous;
        if(key==='countdown' && !entries.some(e=>e.id===event.target && e.momentType==='finale' && e.killerCard==='Self-Destruct')) return previous;
      }
      if (event.moduleData?.module === 'maple') {
        if (previous.selection.location !== 'Maple Lane') return previous;
        const current=moduleState(summarizePlay([...log,...baseline,...setup]).entries,'maple');
        const changes=mapleLinkedChange(current,event.moduleData.changes);
        if(Object.entries(changes).every(([key,value])=>value === null ? current[key] === undefined : current[key] === value)) return previous;
        accepted={...event,moduleData:{module:'maple',changes}};
        if (!isPlayEvent(accepted)) return previous;
      }
      if (event.mortAction) {
        const current = summarizePlay([...log,...baseline,...setup]);
        const action = !log.length && freshMort && event.mortAction.parent==='root' ? {...event.mortAction,parent:mortParent(current.entries)} : event.mortAction;
        if (action.kind==='location-minor' && action.location!==previous.selection.location) return previous;
        if (!canRecordMort(action,mortState(current.entries),current.entries)) return previous;
        if (action.kind==='advance' && (action.track==='horror'?current.finalHorrorLevel:current.bloodlust)===undefined) return previous;
        accepted={...accepted,mortAction:action};
      }
      if (event.wolfeAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const action=log.length===0&&event.wolfeAction.parent==='root'
          ? {...event.wolfeAction,parent:wolfeParent(entries)} : event.wolfeAction;
        const changes=resolveWolfe(action,moduleState(entries,WOLFE_MODULE),entries);
        if(!changes) return previous;
        accepted={...accepted,wolfeAction:action,moduleData:{module:WOLFE_MODULE,changes}};
      }
      if (event.grovesAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const result=resolveGrovesAction(event.grovesAction,moduleState(entries,'groves'),moduleState(entries,'inkanyamba'),previous.selection.killer);
        if(!result) return previous;
        accepted={...event,moduleData:{module:'groves',changes:result.changes},...(result.linkedModule ? {linkedModule:result.linkedModule} : {})};
        if(!result.linkedModule) delete accepted.linkedModule;
        if(!isPlayEvent(accepted)) return previous;
      }
      if(event.moduleData?.module === 'groves' && !event.grovesAction) {
        const current=moduleState(summarizePlay([...log,...baseline,...setup]).entries,'groves');
        if(Object.entries(event.moduleData.changes).every(([k,v])=>v === null ? current[k] === undefined : current[k] === v)) return previous;
      }
      if(event.creechAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const result=resolveCreechAction(event.creechAction,moduleState(entries,'creech'),moduleState(entries,'poltergeist'),previous.selection.killer);
        if(!result)return previous;
        accepted={...event,moduleData:{module:'creech',changes:result.changes},...(result.linkedModule?{linkedModule:result.linkedModule}:{})};
        if(!result.linkedModule)delete accepted.linkedModule;
        if(!isPlayEvent(accepted))return previous;
      }
      if (event.birdsAction) {
        const entries = summarizePlay([...log,...baseline,...setup]).entries;
        const changes = resolveBirdsAction(event.birdsAction, entries);
        if (!changes || !sameBirdsChanges(changes, event.moduleData!.changes)) return previous;
      }
      if(event.moduleData?.module==='poltergeist') {
        if(previous.selection.killer!=='Poltergeist'||!event.poltergeistAction)return previous;
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const request=log.length===0 && event.poltergeistAction.parent==='root' ? {...event.poltergeistAction,parent:poltergeistParent(entries)} : event.poltergeistAction;
        const changes=resolvePoltergeistAction(request,moduleState(entries,'poltergeist'),entries);
        if(!changes)return previous;
        accepted={...event,poltergeistAction:request,moduleData:{module:'poltergeist',changes}};
      }
      if(event.konradAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const request=log.length===0&&event.konradAction.parent==='root'?{...event.konradAction,parent:konradParent(entries)}:event.konradAction;
        const changes=resolveKonradAction(request,moduleState(entries,'konrad'),entries);
        if(!changes)return previous;
        accepted={...event,konradAction:request,moduleData:{module:'konrad',changes}};
      }
      if (event.woodsAction) {
        const entries = summarizePlay([...log,...baseline,...setup]).entries;
        const action = log.length === 0 && event.woodsAction.parent === "root"
          ? {...event.woodsAction,parent:woodsParent(entries)} : event.woodsAction;
        const changes = resolveWoodsAction(action,moduleState(entries,WOODS_MODULE),entries);
        if (!changes) return previous;
        accepted = {...event,woodsAction:action,moduleData:{module:WOODS_MODULE,changes}};
      }
      if(event.wingardAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const action=log.length===0 && event.wingardAction.parent==='root' ? {...event.wingardAction,parent:wingardParent(entries)} : event.wingardAction;
        const changes=resolveWingardAction(action,moduleState(entries,WINGARD_MODULE),entries);
        if(!changes)return previous;
        accepted={...event,wingardAction:action,moduleData:{module:WINGARD_MODULE,changes}};
      }
      if(event.marrekAction){const entries=summarizePlay([...log,...baseline,...setup]).entries;const request=log.length===0&&event.marrekAction.parent==='root'?{...event.marrekAction,parent:marrekParent(entries)}:event.marrekAction;const changes=resolveMarrekAction(request,moduleState(entries,'marrek'),entries);if(!changes)return previous;accepted={...event,marrekAction:request,moduleData:{module:'marrek',changes}};}
      if(event.shadyAction){const entries=summarizePlay([...log,...baseline,...setup]).entries;const request=log.length===0&&event.shadyAction.parent==='root'?{...event.shadyAction,parent:shadyParent(entries)}:event.shadyAction;const changes=resolveShadyAction(request,moduleState(entries,'shady-acres'),entries);if(!changes)return previous;accepted={...event,shadyAction:request,moduleData:{module:'shady-acres',changes}};}
      if(event.grimlashAction) {const entries=summarizePlay([...log,...baseline,...setup]).entries;const request=log.length===0&&event.grimlashAction.parent==='root'?{...event.grimlashAction,parent:grimlashParent(entries)}:event.grimlashAction;const changes=resolveGrimlashAction(request,moduleState(entries,'grimlash'),entries);if(!changes)return previous;accepted={...event,grimlashAction:request,moduleData:{module:'grimlash',changes}};}
      if(event.tormentorAction){const entries=summarizePlay([...log,...baseline,...setup]).entries;const request=log.length===0&&event.tormentorAction.parent==='root'?{...event.tormentorAction,parent:tormentorParent(entries)}:event.tormentorAction;const changes=resolveTormentorAction(request,moduleState(entries,'tormentor'),entries);if(!changes)return previous;accepted={...event,tormentorAction:request,moduleData:{module:'tormentor',changes}};}
      const reveal:PlayEvent[]=[];
      if(event.moduleData?.module==='evomorph') {
        if(previous.selection.killer!=='Evomorph'||!event.evomorphAction)return previous;
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const request=log.length===0 && event.evomorphAction.parent==='root' ? {...event.evomorphAction,parent:evomorphParent(entries)} : event.evomorphAction;
        const changes=resolveEvomorphAction(request,moduleState(entries,'evomorph'),entries);
        if(!changes)return previous;
        accepted={...event,evomorphAction:request,moduleData:{module:'evomorph',changes}};
        if(request.command==='evolve'&&changes.stage==='adult'&&!entries.some(e=>e.kind==='moment'&&e.momentType==='dark-power'))reveal.push(newPlayEvent({kind:'moment',momentType:'dark-power',permanent:true,text:'Dark Power revealed'}));
      }
      if(event.moduleData?.module===ABBEY_MODULE){
        if(!event.abbeyAction||!abbeyOwnsLog(previous.selection,[event]))return previous;
        if(freshAbbeyGame&&event.abbeyAction.parent==='root')accepted={...event,abbeyAction:{...event.abbeyAction,parent:abbeyParent(setup)}};
      }
      if (event.pesadillaAction) {
        const entries = summarizePlay([...log,...baseline,...setup]).entries;
        const action = freshLocation && event.pesadillaAction.parent === 'root'
          ? {...event.pesadillaAction, parent:pesadillaParent(entries)} : event.pesadillaAction;
        const changes = resolvePesadilla(action,moduleState(entries,PESADILLA_MODULE));
        if (!changes || action.parent !== pesadillaParent(entries)) return previous;
        accepted = {...event,pesadillaAction:action,moduleData:{module:PESADILLA_MODULE,changes}};
      }
      if(event.mallAction){const entries=summarizePlay([...log,...baseline,...setup]).entries;const action=!log.length&&previous.mallSetupVersion===1&&event.mallAction.parent==='root'?{...event.mallAction,parent:mallParent(entries)}:event.mallAction;const changes=resolveMallAction(action,moduleState(entries,MALL_MODULE),entries);if(!changes||(log.length&&!sameHunterChanges(changes,event.moduleData!.changes)))return previous;accepted={...event,mallAction:action,moduleData:{module:MALL_MODULE,changes}};}
      if (event.falconwoodAction) {
        const entries = summarizePlay([...log, ...baseline, ...setup]).entries;
        const action = falconwoodSetup && event.falconwoodAction.parent === "root"
          ? {...event.falconwoodAction, parent:falconwoodParent(entries)} : event.falconwoodAction;
        const changes = resolveFalconwoodAction(action, moduleState(entries, FALCONWOOD_MODULE), entries);
        if (!changes || changes.snapshot !== event.moduleData!.changes.snapshot) return previous;
        accepted = {...event, falconwoodAction:action, moduleData:{module:FALCONWOOD_MODULE,changes}};
      }
      if (event.slayerAction) {
        const entries = summarizePlay([...log, ...baseline, ...setup]).entries;
        const action = !log.length && freshSlayer && event.slayerAction.parent === "root"
          ? {...event.slayerAction, parent: slayerParent(entries)} : event.slayerAction;
        const changes = resolveSlayerAction(action, moduleState(entries, SLAYER_MODULE), entries);
        if (!changes || (log.length && changes.snapshot !== event.moduleData!.changes.snapshot)) return previous;
        accepted = {...event, slayerAction: action, moduleData:{module: SLAYER_MODULE, changes}};
      }
      if(event.hunterAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const action=!log.length&&freshHunter&&event.hunterAction.parent==='root'?{...event.hunterAction,parent:hunterParent(entries)}:event.hunterAction;
        const changes=resolveHunterAction(action,moduleState(entries,HUNTER_MODULE),entries);
        if(!changes||(log.length&&!sameHunterChanges(changes,event.moduleData!.changes)))return previous;
        accepted={...event,hunterAction:action,moduleData:{module:HUNTER_MODULE,changes}};
      }
      if (event.stationAction) {
        const entries = summarizePlay([...log,...baseline,...setup]).entries;
        const action = freshStation && event.stationAction.parent === 'root'
          ? {...event.stationAction,parent:stationParent(entries)} : event.stationAction;
        const changes = resolveStationAction(action,moduleState(entries,STATION_MODULE),entries);
        if (!changes || changes.snapshot !== event.moduleData!.changes.snapshot) return previous;
        accepted = {...event,stationAction:action,moduleData:{module:STATION_MODULE,changes}};
      }
      if (event.organismAction?.command === "minor" && event.organismAction.card === "rivermaster" && previous.selection.location !== PESADILLA) return previous;
      if(event.organismAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const action=!log.length&&freshOrganism&&event.organismAction.parent==="root"
          ? {...event.organismAction,parent:organismParent(entries)} : event.organismAction;
        const changes=resolveOrganismAction(action,moduleState(entries,ORGANISM_MODULE),entries);
        if(!changes||(log.length&&!sameOrganismChanges(changes,event.moduleData!.changes))) return previous;
        accepted={...accepted,organismAction:action,moduleData:{module:ORGANISM_MODULE,changes}};
      }
      if (event.intruderAction) {
        const entries=summarizePlay([...log,...baseline,...setup]).entries;
        const action=!log.length && freshIntruders && event.intruderAction.parent==='root'
          ? {...event.intruderAction,parent:intruderParent(entries)} : event.intruderAction;
        const changes=resolveIntruderAction(action,moduleState(entries,INTRUDER_MODULE),entries);
        if (!changes || (log.length && !sameIntruderChanges(changes,event.moduleData!.changes))) return previous;
        accepted={...event,intruderAction:action,moduleData:{module:INTRUDER_MODULE,changes}};
      }
      const additions = event.kind === 'start' ? [accepted, ...setup] : [...baseline, ...setup, ...reveal, accepted];
      if (log.length + additions.length > 1000) return previous;
      if (isIntruders && event.kind==='restore' && !validIntruderHistory([...log,...additions])) return previous;
      if ((event.moduleData?.module === WOODS_MODULE || event.kind === "undo" || event.kind === "restore") &&
          previous.selection.location === WOODS && !validPlayLog([...log,...additions])) return previous;
      if([...log,...additions].some(e=>e.moduleData?.module==='marrek'||e.moduleData?.module===WINGARD_MODULE)&&!validPlayLog([...log,...additions]))return previous;
      if([...log,...additions].some(e=>e.moduleData?.module==='tormentor')&&!validPlayLog([...log,...additions]))return previous;
      if([...log,...additions].some(e=>e.moduleData?.module==='shady-acres')&&!validPlayLog([...log,...additions]))return previous;
      if([...log,...additions].some(e=>e.moduleData?.module==='grimlash')&&!validPlayLog([...log,...additions]))return previous;
      if((event.konradAction||event.kind==='undo'||event.kind==='restore')&&[...log,...additions].some(e=>e.moduleData?.module==='konrad')&&!validPlayLog([...log,...additions]))return previous;
      if ((previous.selection.location === PESADILLA || previous.selection.location === ABBEY) && !validPlayLog([...log,...additions])) return previous;
      if(previous.selection.location===MALL&&!validPlayLog([...log,...additions]))return previous;
      if (isFalconwood && !validPlayLog([...log, ...additions])) return previous;
      if (previous.selection.location === MEGABGCON && !validPlayLog([...log, ...additions])) return previous;
      if (previous.selection.location===WOLFE && !validPlayLog([...log,...additions])) return previous;
      if (isStation && !validPlayLog([...log,...additions])) return previous;
      if ((isBerith || isRazorface) && !validPlayLog([...log,...additions])) return previous;
      if ((isBirds || destiny) && !validPlayLog([...log,...additions])) return previous;
      if (isMort && !validPlayLog([...log,...additions])) return previous;
      if (isRatchetLady && !validPlayLog([...log,...additions])) return previous;
      if (isOrganism && !validPlayLog([...log,...additions])) return previous;
      if (isSlayer && !validPlayLog([...log, ...additions])) return previous;
      if(isHunter&&!validPlayLog([...log,...additions]))return previous;
      applied = true;
      return { ...previous, playEvents: [...log, ...additions] };
    });
    if (!ok) toast.error('This change could not be saved. Free device storage and try again.');
    return ok && applied;
  }, [setStored, owner]);
  const getCurrentGame = useCallback(() => {
    const current = readStoredValue<ActiveGame | null>(key, null);
    return isActiveGame(current) && !isGameDiscarded(owner, current.id) ? current : null;
  }, [key, owner]);
  return { activeGame, save, checkpoint, updateFormDraft, appendPlayEvent, getCurrentGame };
}
