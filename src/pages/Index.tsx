import {abbeyLoss,abbeyParent,resolveAbbey,type AbbeyLoss} from '../../supabase/functions/_shared/play/abbey';
import {ABBEY,ABBEY_MODULE} from '../../supabase/functions/_shared/play/abbeyCatalog';
import {BERITH,berithFinish} from '@/lib/play/berith';
import {MALL,MALL_MODULE,mallState} from '@/lib/play/sunnydaze';
import { DESTINY, destinyOrder } from '@/lib/play/destiny';
import { PESADILLA } from '../../supabase/functions/_shared/play/pesadillaCatalog';
import { BirdsResultFields } from '@/components/BirdsResultFields';
import { RAZORFACE, RAZORFACE_MODULE, razorfaceLatest, razorfaceState } from '../../supabase/functions/_shared/play/razorface';
import { eligibleStartingEvent } from '../../supabase/functions/_shared/play/podarchEvents';
import { BIRDS, BIRDS_MODULE, birdsEventIncompatible, birdsParent, birdsReasonMatches, birdsResult, birdsReview, birdsState, isBirdsReason, isBirdsTarget, resolveBirdsAction, type BirdsReason, type BirdsReview, type BirdsTarget } from '../../supabase/functions/_shared/play/birds';
import { FALCONWOOD, falconwoodReview, falconwoodReviewText, falconwoodState, missionByName } from "../../supabase/functions/_shared/play/falconwood";
import { SLAYER, dimensionLabel } from "@/lib/play/slayer";
import { sameEndingReview } from '@/lib/endingReview';
import { WOODS } from "../../supabase/functions/_shared/play/storybookWoods";
import {tormentorState,tormentorFatal,tormentorParent,resolveTormentorAction} from '@/lib/play/tormentor';
import {shadyParent,shadyState,resolveShadyAction} from '@/lib/play/shadyAcres';
import {grimlashFatal,grimlashParent,resolveGrimlashAction} from '@/lib/play/grimlash';
import {konradFatal,konradParent,konradState,resolveKonradAction} from '@/lib/play/konrad';
import {moduleState} from '@/lib/play/modules';
import {summarizePlay,newPlayEvent} from '@/lib/play/events';
import { getFinalGirlHealth } from '@/data/finalGirlHealth';
import { observedFinalGirlMaxHealth } from '@/data/finalGirlReferences';
import {trackedOutcome} from '@/lib/play/outcome';
import { usePlaySessionSync } from '@/hooks/play/usePlaySessionSync';
import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { Marquee } from '@/components/Marquee';
import { AppHeader } from '@/components/AppHeader';
import { PageLoading } from '@/components/PageLoading';
import { VCRTime, VCRDate } from '@/components/VCRClock';
// Every page is lazy: the entry screen is the Marquee, so none of the page
// code (and none of the static lore/description data it imports) belongs in
// the entry chunk. The likely-next chunks are prefetched while the marquee
// idles — see prefetchLikelyPages below.
const castingRoomImport = () => import('./CastingRoom');
const archiveImport = () => import('./Archive');
const CastingRoom = lazy(castingRoomImport);
const Archive = lazy(archiveImport);
const NowPlaying = lazy(() => import('./NowPlaying'));
const GameOutcome = lazy(() => import('./GameOutcome'));
const TheEnd = lazy(() => import('./TheEnd'));
const Scrapbooks = lazy(() => import('./Scrapbooks'));
const Stats = lazy(() => import('./Stats'));
const Rules = lazy(() => import('./Rules'));
const Lobby = lazy(() => import('./Lobby'));
import { openingRotation } from '@/lib/storyRequestContext';
import type { EndingFormData, ActiveGame } from '@/lib/activeGame';
import { useActiveGame } from '@/hooks/useActiveGame';
import { usePageNavigation } from '@/hooks/usePageNavigation';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Ellipsis, Library, BookOpen, BarChart3, ArrowLeft, User, BookMarked, Film } from 'lucide-react';
import { getFilmIdByLocation } from '@/types/gameData';
import { GameResult } from '@/hooks/useGameHistory';
import { GameHistoryProvider, useGameHistoryContext } from '@/contexts/GameHistoryContext';
import { NewsTicker } from '@/components/NewsTicker';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { DiscardGameDialog } from '@/components/DiscardGameDialog';
import { isGameDiscarded } from '@/lib/discardedGames';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

// Warm the chunks the user reaches first (dashboard = CastingRoom, plus the
// Archive) once the browser is idle, so the marquee → dashboard transition
// stays instant despite the code splitting.
const prefetchLikelyPages = () => {
  const prefetch = () => {
    castingRoomImport().catch(() => {});
    archiveImport().catch(() => {});
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(prefetch, { timeout: 3000 });
  } else {
    setTimeout(prefetch, 1500);
  }
};


const IndexContent = () => {
  const navigate = useNavigate();
  const { user, isLoading: authLoading } = useAuth();
  const owner = user?.id ?? 'guest';
  const sessionOwner = useRef(owner); sessionOwner.current = owner;
  const [confirmAbbey,setConfirmAbbey]=useState<{id:string;finish:(loss:AbbeyLoss|null)=>void}|null>(null);
  const [confirmTabletop, setConfirmTabletop] = useState<{id:string;fate?:'restored';finish:()=>void}|null>(null);
  const [confirmBirds, setConfirmBirds] = useState<{id:string;outcome:'won'|'lost';finish:(reason:BirdsReason)=>void}|null>(null);
  const [birdsFinishReason, setBirdsFinishReason] = useState<BirdsReason|''>('');
  const [confirmMissionWin,setConfirmMissionWin] = useState<{id:string; finish:() => void}|null>(null);
  const [discardTarget,setDiscardTarget] = useState<{owner:string;game:ActiveGame}|null>(null);
  const [setupReturn,setSetupReturn] = useState<{owner:string;selection:ActiveGame['selection']}|null>(null);
  const { page: currentPage, navigate: setCurrentPage, back: goBack, canGoBack } = usePageNavigation<'home' | 'dashboard' | 'archive' | 'nowPlaying' | 'outcome' | 'ending' | 'scrapbooks' | 'stats' | 'rules' | 'lobby'>('home');
  const hasStarted = currentPage !== 'home';
  const isLobby = currentPage === 'lobby';
  // A session the stats page asked to open. Set only by that hand-off; every
  // other route into the scrapbooks clears it, so they start on the covers.
  const [scrapbookFocusId, setScrapbookFocusId] = useState<string | null>(null);

  const goToScrapbooks = (focusGameId: string | null = null) => {
    setScrapbookFocusId(focusGameId);
    setCurrentPage('scrapbooks');
  };
  const { activeGame, save: saveActiveGame, checkpoint, updateFormDraft, appendPlayEvent, getCurrentGame } = useActiveGame();
  const cloudPlay = usePlaySessionSync(activeGame);
  const gameSelection = activeGame?.selection ?? null;
  const lastGameResult = activeGame?.result ?? null;
  const introStory = activeGame?.introStory;
  const visualBible = activeGame?.visualBible;
  const endingFormData = activeGame?.formData ?? null;
  const { recordGame, updateGame, discardGame } = useGameHistoryContext();
  const recordedIds = useRef(new Set<string>());
  if (activeGame?.result) recordedIds.current.add(activeGame.id);
  const checkpointGame = (id: string, updates: Partial<ActiveGame>) => {
    if (isGameDiscarded(owner,id)) return false;
    const saved = checkpoint(id, updates);
    // A late opening still can land after save. Queue the attachment
    // against the stable record ID, even after the active draft was cleared.
    if (recordedIds.current.has(id)) {
      try {
        if (updates.sceneImageUrl) updateGame(id, { sceneImageUrl: updates.sceneImageUrl });
      } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save the image.'); }
    }
    return saved;
  };
  const previousActive = useRef<{owner:string;game:ActiveGame|null}>({owner,game:activeGame});
  useEffect(() => {
    const previous = previousActive.current;
    if (previous.owner === owner && previous.game && !activeGame && isGameDiscarded(owner,previous.game.id)) {
      setSetupReturn({owner,selection:previous.game.selection});
      setCurrentPage('dashboard');
    }
    previousActive.current = {owner,game:activeGame};
  },[activeGame,owner,setCurrentPage]);
  const requestDiscard = (game:ActiveGame) => setDiscardTarget({owner,game});
  const confirmDiscard = async (game:ActiveGame) => {
    const requestOwner = owner;
    const result = await discardGame(game.id,game);
    recordedIds.current.delete(game.id);
    setDiscardTarget(null);
    if (sessionOwner.current !== requestOwner) return;
    if (!getCurrentGame()) { setSetupReturn({owner,selection:game.selection}); setCurrentPage('dashboard'); }
    if (result.cleanupPending) toast.info('Game discarded. Image cleanup will retry when connected.');
    else toast.success('Game discarded.');
  };

  // A full rulebook lookup is a detour. Keep the exact Play tree (including
  // nested disclosures, unsaved inputs and the mobile portal) until Back.
  const inPlay = currentPage === 'nowPlaying' && activeGame?.playMode;
  const [ruleVisit, setRuleVisit] = useState<{ owner: string; id: string; top: number } | null>(null);
  const samePlay = ruleVisit && ruleVisit.owner === owner && ruleVisit.id === activeGame?.id && activeGame.playMode;
  const playUnderRules = Boolean(currentPage === 'rules' && samePlay);
  const footerRef = useRef<HTMLElement>(null);
  const lastPage = useRef(currentPage);
  useLayoutEffect(() => {
    if (currentPage === lastPage.current) return;
    lastPage.current = currentPage;
    const returning = inPlay && samePlay && ruleVisit;
    window.scrollTo(0, returning ? returning.top : 0);
    if (returning) {
      const target = window.matchMedia('(max-width: 767px)').matches
        ? '.play-navigation button[aria-haspopup="dialog"]' : '[data-play-rules]';
      footerRef.current?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true });
    }
    if (currentPage !== 'rules') setRuleVisit(null);
  }, [currentPage, inPlay, ruleVisit, samePlay]);

  // Warm likely-next page chunks while the marquee idles
  useEffect(() => {
    prefetchLikelyPages();
  }, []);

  const handleStart = () => {
    setCurrentPage(activeGame?.phase ?? 'dashboard');
  };

  const handleArchive = () => {
    setCurrentPage('archive');
  };

  const handleNavigateHome = () => setCurrentPage('home');

  const handleStartGame = (selection: {
    killer: string; location: string; finalGirl: string;
    setupScenario: string | null; startingEvent: string | null; mission: string | null; destinyOrder?: string; birdsRequired?:BirdsTarget;
  }) => {
    if (activeGame) {
      toast.error('Resume or discard the current game before casting a new one.');
      return;
    }
    if (selection.killer === DESTINY && !destinyOrder(selection.destinyOrder)) {
      toast.error('Choose a Destiny scenario before starting.');
      return;
    }
    if (!eligibleStartingEvent(selection.killer, selection.location, selection.startingEvent)) {
      toast.error(selection.killer===BIRDS?'Redraw the Event featuring a Special Victim for Birds.':'Redraw the Event featuring a Special Victim for the Podarchs.');
      return;
    }
    if (selection.killer === BIRDS && (!isBirdsTarget(selection.birdsRequired) ||
        birdsEventIncompatible(selection.killer, selection.location, selection.startingEvent))) {
      toast.error('Choose a Birds difficulty and redraw any incompatible starting Event.');
      return;
    }
    if (selection.location === FALCONWOOD && !missionByName(selection.mission)) {
      toast.error("Choose a Falconwood mission before starting.");
      return;
    }
    const rotation = openingRotation(owner, selection.killer, selection.location);
    if (saveActiveGame({ version: 1, id: crypto.randomUUID(), openingTake: rotation.take, phase: 'nowPlaying',
      coreTrackersVersion: 1,
      ...(selection.killer === "The Volk'ar" && {volkarSetupVersion: 1 as const}),
      ...(selection.killer === RAZORFACE && {razorfaceSetupVersion:1 as const}),
      ...(selection.location === "Wolfe Asylum" && {wolfeSetupVersion:1 as const}),
      ...(selection.killer === "Ratchet Lady" && {ratchetSetupVersion:1 as const}),
      ...(selection.location === FALCONWOOD && {falconwoodSetupVersion:1 as const}),
      ...(selection.location === WOODS && {woodsSetupVersion:1 as const}),
      ...(selection.location === 'Wingard Cottage' && {wingardSetupVersion:1 as const}),
      ...(selection.location === 'Marrek Warehouse' && {marrekSetupVersion:1 as const}),
      ...(selection.location === 'Shady Acres' && {shadySetupVersion:1 as const}),
      ...(selection.location === 'USS Konrad' && {konradSetupVersion:1 as const}),
      ...(selection.location === ABBEY && {abbeySetupVersion:1 as const}),
      ...(selection.location === PESADILLA && {pesadillaSetupVersion: 1 as const}),
      ...(selection.location==='Sunnydaze Mall'&&{mallSetupVersion:1 as const}),
      ...(selection.killer === SLAYER && {slayerSetupVersion:1 as const}),
      ...(selection.killer === 'The Hunter' && {hunterSetupVersion:1 as const}),
      ...(selection.location === "Station 2891" && {stationSetupVersion:1 as const}),
      ...(selection.killer === "The Organism" && {organismSetupVersion:1 as const}),
      ...(selection.killer === 'Mort the Teenage Dirtbag' && {mortSetupVersion:1 as const}),
      ...(selection.killer === 'The Intruders' && {intrudersSetupVersion:1 as const}),
      ...(selection.killer === 'Big Bad Wolf' && { wolfSetupVersion: 1 as const }),
      ...(selection.killer === 'The Tormentor' && {tormentorSetupVersion:1 as const}),
      ...(selection.killer === 'Grimlash' && {grimlashSetupVersion:1 as const}),
      ...(selection.killer === 'Evomorph' && {evomorphSetupVersion:1 as const}),
      ...(selection.location === 'Creech Manor' && {creechSetupVersion:1 as const}),
      ...(selection.location === 'Sacred Groves' && {grovesSetupVersion: 1 as const}),
      ...(selection.killer === 'Poltergeist' && {poltergeistSetupVersion: 1 as const}),
      ...(selection.killer === 'Inkanyamba' && {inkanyambaSetupVersion: 1 as const}),
      ...(selection.killer === 'Billy the Bear' && {billySetupVersion: 1 as const}),
      ...(selection.killer === 'Geppetto' && {geppettoSetupVersion: 1 as const}),
      ...(selection.killer === 'Dr. Fright' && {frightSetupVersion: 1 as const}),
      ...(selection.location === 'Maple Lane' && {mapleSetupVersion: 1 as const}),
      ...(selection.location === 'Carnival of Blood' && {carnivalSetupVersion: 1 as const}),
      selection: { ...selection, mission: selection.location === FALCONWOOD ? selection.mission : null, filmId: getFilmIdByLocation(selection.location), finalGirlStartingHealth: getFinalGirlHealth(selection.finalGirl) } })) {
      rotation.remember();
      setCurrentPage('nowPlaying');
    }
  };

  const handleBackFromNowPlaying = goBack;

  const persistBirdsReview = (game:ActiveGame, review:BirdsReview) => {
    const entries = summarizePlay(game.playEvents).entries;
    const existing = birdsReview(birdsState(entries));
    if (existing?.reason === review.reason && existing.required === review.required && existing.rescued === review.rescued) return game;
    const birdsAction = {command:'review' as const, parent:birdsParent(entries,'review'), review};
    const changes = resolveBirdsAction(birdsAction,entries);
    if (!changes || !appendPlayEvent(game.id,newPlayEvent({kind:'module',birdsAction,moduleData:{module:BIRDS_MODULE,changes}}))) {
      throw new Error('The Birds result could not be saved. Please retry.');
    }
    const current = getCurrentGame();
    if (!current || current.id !== game.id) throw new Error('The Birds result could not be read. Please retry.');
    return current;
  };

  const persistUrsula = (game:ActiveGame, fate:'restored'|'lost') => {
    const event = newPlayEvent({kind:'module', moduleData:{module:'berith', changes:{fate}}});
    if (!appendPlayEvent(game.id,event)) throw new Error('Ursula’s fate could not be saved. Please retry.');
    const current = getCurrentGame();
    if (!current || current.id !== game.id) throw new Error('Ursula’s saved result is unavailable.');
    return current;
  };

  const persistRazorfaceVictory = (game: ActiveGame) => {
    const entries = summarizePlay(game.playEvents).entries;
    const action = {kind:'token', result:'defeated', tabletop:true, parent:razorfaceLatest(entries)?.id ?? 'root'};
    if (!appendPlayEvent(game.id,newPlayEvent({kind:'module',moduleData:{module:RAZORFACE_MODULE,changes:{action:JSON.stringify(action)}}})))
      throw new Error('The tabletop result could not be saved. Please retry.');
    const current = getCurrentGame();
    if (!current || current.id !== game.id) throw new Error('The saved tabletop result is unavailable.');
    return current;
  };

  const persistAbbeyReview = (game:ActiveGame,loss:AbbeyLoss|null) => {
    const entries=summarizePlay(game.playEvents).entries;
    const state=moduleState(entries,ABBEY_MODULE);
    if(abbeyLoss(state)===loss)return game;
    const action={command:'review' as const,loss,parent:abbeyParent(entries)};
    const changes=resolveAbbey(action,state);
    if(!changes||!appendPlayEvent(game.id,newPlayEvent({kind:'module',abbeyAction:action,moduleData:{module:ABBEY_MODULE,changes}})))throw new Error('The Abbey result could not be saved. Please retry.');
    const current=getCurrentGame();
    if(!current||current.id!==game.id)throw new Error('The current game is unavailable.');
    return current;
  };

  const handleGameEnd = (outcome: 'won' | 'lost', story?: string, sceneImageUrl?: string, bible?: string, missionConfirmed = false, birdsReason?: BirdsReason, tabletopConfirmed = false, abbeyChoice?: AbbeyLoss|null) => {
    let game = getCurrentGame();
    if (!game || game.id !== activeGame?.id) return;
    try {
      const isAbbey=game.selection.location===ABBEY;
      const recordedAbbey=isAbbey?abbeyLoss(moduleState(summarizePlay(game.playEvents).entries,ABBEY_MODULE)):null;
      if(isAbbey&&!game.result&&outcome==='lost'&&!recordedAbbey&&abbeyChoice===undefined&&!birdsReason&&!tabletopConfirmed){
        setConfirmAbbey({id:game.id,finish:choice=>handleGameEnd(outcome,story,sceneImageUrl,bible,missionConfirmed,birdsReason,tabletopConfirmed,choice)});
        return;
      }
      if(isAbbey&&!recordedAbbey&&abbeyChoice)game=persistAbbeyReview(game,abbeyChoice);
      const abbeyEnd=isAbbey?abbeyLoss(moduleState(summarizePlay(game.playEvents).entries,ABBEY_MODULE)):null;
      const grimlashLost=game.selection.killer==='Grimlash'&&grimlashFatal(moduleState(summarizePlay(game.playEvents).entries,'grimlash'));
      const tormentorLost=game.selection.killer==='The Tormentor'&&tormentorFatal(tormentorState(moduleState(summarizePlay(game.playEvents).entries,'tormentor')));
      const razorfaceEntries = game.selection.killer === RAZORFACE ? summarizePlay(game.playEvents).entries : undefined;
      const razorfaceResult = razorfaceEntries && razorfaceState(razorfaceEntries).result;
      const berithEntries = game.selection.killer===BERITH ? summarizePlay(game.playEvents).entries : undefined;
      const berith = berithEntries && moduleState(berithEntries,'berith');
      const mallLoss = berithEntries && game.selection.location===MALL && mallState(moduleState(berithEntries,MALL_MODULE)).savior==='killed';
      const shipLoss = game.selection.location==='USS Konrad' && konradFatal(moduleState(summarizePlay(game.playEvents).entries,'konrad'));
      const resolvedOutcome = abbeyEnd || mallLoss || shipLoss || berith?.fate==='lost' || tormentorLost || grimlashLost || razorfaceResult==='exhausted' ? 'lost' : outcome;
      const confirmation = berith && !game.result && resolvedOutcome === 'won' && berithFinish(berith, 'won');
      if (confirmation === 'empty') throw new Error('A win needs a blessing. Correct the empty sheet in Play first.');
      if (confirmation === 'restored' && !tabletopConfirmed) {
        setConfirmTabletop({id:game.id,fate:confirmation,finish:()=>handleGameEnd(outcome,story,sceneImageUrl,bible,missionConfirmed,birdsReason,true)});
        return;
      }

      let birdsFinish: BirdsReview | undefined;
      if (game.selection.killer === BIRDS) {
        const entries = summarizePlay(game.playEvents).entries;
        const state = birdsState(entries);
        const previous = birdsReview(state);
        const trackedWin = isBirdsTarget(state.required) && state.required === state.rescued && (!previous || previous.reason === 'rescued');
        const reason = abbeyEnd ? 'abbey-loss' : birdsReason ?? (resolvedOutcome === 'won' && trackedWin ? 'rescued' : undefined);
        if (!reason || !birdsReasonMatches(resolvedOutcome,reason)) {
          setBirdsFinishReason('');
          setConfirmBirds({id:game.id,outcome:resolvedOutcome,finish:selected=>handleGameEnd(outcome,story,sceneImageUrl,bible,missionConfirmed,selected)});
          return;
        }
        birdsFinish = birdsResult(entries,reason,game.selection.birdsRequired);
      }
      if (razorfaceEntries && resolvedOutcome === 'won' && !game.result && razorfaceResult !== 'defeated') {
        if (!tabletopConfirmed) {
          setConfirmTabletop({id:game.id,finish:()=>handleGameEnd(outcome,story,sceneImageUrl,bible,missionConfirmed,birdsReason,true)});
          return;
        }
        setConfirmTabletop(null);
      }
      if (game.selection.location === FALCONWOOD && resolvedOutcome === 'won' && !game.result) {
        const fields = moduleState(summarizePlay(game.playEvents).entries, 'falconwood');
        const confirmed = falconwoodState(fields).complete === true || game.formDraft?.missionCompleted === true;
        if (!confirmed && !missionConfirmed) {
          if (confirmation) setConfirmTabletop(null);
          setConfirmMissionWin({id:game.id,finish:() => handleGameEnd(outcome, story, sceneImageUrl, bible, true, birdsFinish?.reason, tabletopConfirmed)});
          return;
        }
        if (!confirmed && !updateFormDraft(game.id, {missionCompleted:true})) return;
      }
      if (tabletopConfirmed && razorfaceEntries && resolvedOutcome === 'won' && !game.result && razorfaceResult !== 'defeated')
        game = persistRazorfaceVictory(game);
      if (confirmation === 'restored') game = persistUrsula(game, confirmation);
      if (birdsFinish) game = persistBirdsReview(game,birdsFinish);
      const totals = trackedOutcome(game.playEvents);
      if (birdsFinish || game.selection.killer === 'Destiny') delete totals.killerHealth;
      const result = game.result ?? recordGame({ outcome:resolvedOutcome, ...game.selection, ...totals,
        introStory: story, sceneImageUrl, visualBible: bible, finalGirlMaxHealth: observedFinalGirlMaxHealth(game.selection.finalGirl,game.playEvents,game.selection.finalGirlStartingHealth,game.selection.killer) }, game.id);
      recordedIds.current.add(game.id);
      if (checkpoint(game.id, { phase: 'outcome', result, introStory: story, sceneImageUrl, visualBible: bible,
        ...(birdsFinish && {formDraft:{...game.formDraft,birdsReason:birdsFinish.reason}}) })) {
        setConfirmMissionWin(null);
        setConfirmTabletop(null);
        setConfirmBirds(null);
        setCurrentPage('outcome');
      }
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save your game.'); }
  };

  const handlePlayAgain = () => {
    if (!cloudPlay.close()) {
      toast.error(cloudPlay.conflict ? 'Resolve the cloud version before closing this game.' : 'Could not save the request to close this game. Your game is still open; check device storage and retry.');
      return false;
    }
    if (!saveActiveGame(null)) return false;
    setCurrentPage('dashboard');
    return true;
  };

  // Each durable boundary remains retryable; use one case ID across retries.
  const saveReviewedResult = (formData: EndingFormData, nextPhase: "outcome" | "ending") => {
    let game=getCurrentGame();
    if(!game?.result)throw new Error('The current result is unavailable. Keep this page open and retry.');
    if(game.selection.location===ABBEY && formData.abbeyLoss!==undefined){
      game=persistAbbeyReview(game,formData.abbeyLoss);
      if(!game.result)throw new Error('The reviewed result is unavailable.');
    }
    if(game.selection.location==='USS Konrad'&&formData.konradReview) {
      const entries=summarizePlay(game.playEvents).entries,state=moduleState(entries,'konrad');
      if(konradState(state).fate!==formData.konradReview.fate) {
        const action={parent:konradParent(entries),command:'observe' as const,key:'fate' as const,value:formData.konradReview.fate};
        const changes=resolveKonradAction(action,state,entries);
        if(!changes||!appendPlayEvent(game.id,newPlayEvent({kind:'module',konradAction:action,moduleData:{module:'konrad',changes}})))throw new Error('Ship review could not be saved. Please retry.');
        game=getCurrentGame();
        if(!game?.result)throw new Error('The saved ship review could not be read. Please retry.');
      }
    }
    if(game.selection.killer==='The Tormentor'&&formData.tormentorReview){const en=summarizePlay(game.playEvents).entries,state=moduleState(en,'tormentor');if(tormentorState(state).loss!==formData.tormentorReview.loss){const action={parent:tormentorParent(en),command:'loss' as const,value:formData.tormentorReview.loss};const changes=resolveTormentorAction(action,state,en);if(!changes||!appendPlayEvent(game.id,newPlayEvent({kind:'module',tormentorAction:action,moduleData:{module:'tormentor',changes}})))throw new Error('The trap ending could not be saved. Please retry.');game=getCurrentGame();if(!game?.result)throw new Error('The reviewed trap ending is unavailable.');}}
    if(game.selection.killer==='Grimlash'&&formData.grimlashReview) {const en=summarizePlay(game.playEvents).entries,state=moduleState(en,'grimlash');if(state.loss!==formData.grimlashReview.loss){const action={parent:grimlashParent(en),command:'loss' as const,value:formData.grimlashReview.loss,correction:true};const changes=resolveGrimlashAction(action,state,en);if(!changes||!appendPlayEvent(game.id,newPlayEvent({kind:'module',grimlashAction:action,moduleData:{module:'grimlash',changes}})))throw new Error('The Madness ending could not be saved. Please retry.');game=getCurrentGame();if(!game?.result)throw new Error('The saved Madness ending is unavailable.');}}
    if(game.selection.location==='Shady Acres'&&formData.childrenOnBoardAtFinish!==undefined){const entries=summarizePlay(game.playEvents).entries,state=moduleState(entries,'shady-acres');if(shadyState(state).finishChildren!==formData.childrenOnBoardAtFinish){const action={parent:shadyParent(entries),command:'finish' as const,value:formData.childrenOnBoardAtFinish};const changes=resolveShadyAction(action,state,entries);if(!changes||!appendPlayEvent(game.id,newPlayEvent({kind:'module',shadyAction:action,moduleData:{module:'shady-acres',changes}})))throw new Error('The Children observation could not be saved. Please retry.');game=getCurrentGame();if(!game?.result)throw new Error('The saved Children observation is unavailable.');}}
    const {abbeyLoss:_abbeyLoss,playerHighlight:_playerHighlight,ursulaSaved,ursulaLost,razorfaceDefeated,konradReview:_review,childrenOnBoardAtFinish:_children,ratchetManiacCount:_maniacCount,slayerReview,organismLoss:_organismLoss,falconwoodReview:submittedMission,birdsReview:submittedBirds,...fields}=formData;
    const finishDimension = game.selection.killer === SLAYER ? slayerReview?.finalDimension : undefined;
    const reviewedEntries=summarizePlay(game.playEvents).entries;
    const razorfaceResult = game.selection.killer === RAZORFACE ? razorfaceState(reviewedEntries).result : undefined;
    const berith = game.selection.killer===BERITH ? moduleState(reviewedEntries,'berith') : undefined;
    const fatalBerith = berith && (berith.fate==='lost' || game.selection.location===MALL && mallState(moduleState(reviewedEntries,MALL_MODULE)).savior==='killed');
    const abbeyEnd=game.selection.location===ABBEY?abbeyLoss(moduleState(reviewedEntries,ABBEY_MODULE)):null;
    const fatalEnding=abbeyEnd||fatalBerith||razorfaceResult==='exhausted'||game.selection.killer==='The Tormentor'&&tormentorFatal(tormentorState(moduleState(reviewedEntries,'tormentor')))||game.selection.killer==='Grimlash'&&grimlashFatal(moduleState(reviewedEntries,'grimlash'))||game.selection.location==='USS Konrad'&&konradFatal(moduleState(reviewedEntries,'konrad'));
    const outcome = fatalEnding ? 'lost' : formData.outcome ?? game.result.outcome;
    const missionReview = game.selection.location === FALCONWOOD && (game.falconwoodSetupVersion === 1 || submittedMission)
      ? falconwoodReview(falconwoodState(moduleState(reviewedEntries, 'falconwood')), game.selection.mission, submittedMission?.complete)
      : undefined;
    if (missionReview && outcome === 'won' && missionReview.complete !== true) {
      throw new Error('Confirm the Falconwood mission was completed before recording a win.');
    }
    if (game.selection.killer === RAZORFACE && outcome === 'won' && game.result.outcome !== 'won' && razorfaceResult !== 'defeated') {
      if (razorfaceDefeated !== true) throw new Error('Confirm you cleared the Afflictions and defeated Razorface at the table.');
      game = persistRazorfaceVictory(game);
      if (!game.result) throw new Error('The reviewed result is unavailable.');
    }
    if (berith && outcome === 'won' && berith.fate !== 'restored') {
      if (ursulaSaved !== true || berith.count === 0) throw new Error('Confirm a Health result on the Divine Blessings sheet.');
      game = persistUrsula(game,'restored');
      if (!game.result) throw new Error('The reviewed result is unavailable.');
    }
    if (ursulaLost === true) {
      if (!berith || outcome !== 'lost' || berith.fate === 'restored')
        throw new Error('Ursula’s reported fate conflicts with this result.');
      if (berith.fate !== 'lost') game = persistUrsula(game, 'lost');
      if (!game.result) throw new Error('The reviewed result is unavailable.');
    }
    if (berith && (berith.fate || ursulaLost || outcome==='won')) fields.killerHealth=0;
    let reviewedBirds: BirdsReview | undefined;
    if (game.selection.killer === BIRDS) {
      if ((submittedBirds?.reason==='abbey-loss')!==!!abbeyEnd || !isBirdsReason(submittedBirds?.reason) || !birdsReasonMatches(outcome,submittedBirds.reason)) {
        throw new Error('Confirm the physical Birds result before saving.');
      }
      reviewedBirds = birdsResult(reviewedEntries,submittedBirds.reason,game.selection.birdsRequired);
      game = persistBirdsReview(game,reviewedBirds);
      if (!game.result) throw new Error('The current result is unavailable. Please retry.');
    }
    const review = { ...formData, outcome, ...(abbeyEnd&&{abbeyLoss:abbeyEnd}),
      ...(game.selection.killer === RAZORFACE && outcome === 'won' && (razorfaceDefeated || razorfaceResult === 'defeated') && {killerHealth:0}), ...(reviewedBirds && {birdsReview:reviewedBirds}), ...(missionReview && {falconwoodReview:missionReview}) };
    const changed = !sameEndingReview(game.formData, review, game.result.outcome)
      || (game.result.playEvents?.length ?? 0) !== (game.playEvents?.length ?? 0);
    const hasOldEnding = Boolean(game.endingStory || game.posterImageUrl || game.endingNeedsRefresh);
    const clearEnding = nextPhase === 'outcome' || changed;
    const updates = {
      ...fields, outcome, playEvents: game.playEvents,
      ...(game.selection.killer === RAZORFACE && outcome === 'won' && (razorfaceDefeated || razorfaceResult === 'defeated') && {killerHealth:0}),
      ...((finishDimension || missionReview) && {gameHighlights: [fields.gameHighlights,
        finishDimension && `Ended in: ${dimensionLabel(finishDimension)}`,
        missionReview && falconwoodReviewText(missionReview)].filter(Boolean).join(" ")}),
      ...(clearEnding && { endingNarration: null, posterImageUrl: null }),
    };
    updateGame(game.result.id, updates);
    if (!checkpoint(game.id, {
      phase: nextPhase,
      result: { ...game.result, ...updates },
      formData: review,
      endingRevision: changed || !game.endingRevision ? crypto.randomUUID() : game.endingRevision,
      ...(clearEnding && {
        endingStory: undefined,
        posterImageUrl: undefined,
        endingNeedsRefresh: nextPhase === 'ending' && hasOldEnding,
      }),
    })) throw new Error('The reviewed result is saved, but this game could not advance. Keep it open and retry.');
  };

  const handleContinueToEnding = (formData: EndingFormData) => {
    try {
      saveReviewedResult(formData, 'ending');
      setCurrentPage('ending');
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save your result.'); }
  };

  const handleEditRecord = () => {
    const game = getCurrentGame();
    if (game && checkpoint(game.id, { phase: 'outcome' })) setCurrentPage('outcome', { replace: true });
  };

  const finishSavedCase = () => {
    if (!cloudPlay.close()) {
      toast.error(cloudPlay.conflict ? 'Resolve the cloud version before closing this game.' : 'Could not close this game on this device. Keep it open and retry.');
      return;
    }
    if (saveActiveGame(null)) {
      setCurrentPage('stats', { replace: true, omit: ['nowPlaying', 'outcome', 'ending'] });
    }
  };

  const handleSaveEnding = (endingNarration: string, posterImageUrl?: string) => {
    if (!lastGameResult || !endingFormData) return;
    try {
      updateGame(lastGameResult.id, {
        endingNarration: endingNarration || null,
        posterImageUrl: endingNarration ? posterImageUrl ?? null : null,
      });
      finishSavedCase();
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save the ending.'); }
  };

  const handleSaveResult = (formData: EndingFormData) => {
    if (!lastGameResult) return;
    try {
      saveReviewedResult(formData, 'outcome');
      finishSavedCase();
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save your result.'); }
  };

  const cloudNotice = <>
    {cloudPlay.conflict && <div role="alert" className={`${hasStarted ? 'fixed top-24 inset-x-3 z-[70]' : ''} border border-accent/40 bg-background p-4 shadow-2xl type-body-sm max-w-2xl mx-auto`}>
      <p>Another device changed this game. Both versions will be preserved before you choose.</p>
      <div className="flex flex-wrap gap-3"><button className="min-h-[44px] text-secondary underline" onClick={() => { const row = cloudPlay.conflict!; if(cloudPlay.adopt(row,saveActiveGame)) setCurrentPage(row.state.phase); }}>Use cloud version</button><button className="min-h-[44px] text-accent underline" onClick={cloudPlay.keepLocal}>Keep this device’s version</button></div>
    </div>}
    {!activeGame && (hasStarted ? cloudPlay.remoteGames : cloudPlay.remoteGames.slice(1)).map(row => <div key={row.id} className="border border-secondary/30 bg-background p-3 type-caption max-w-2xl mx-auto">
      CLOUD GAME · {row.state.selection.finalGirl} vs {row.state.selection.killer}
      <button className="min-h-[44px] ml-3 underline text-secondary" onClick={() => { if (cloudPlay.adopt(row,saveActiveGame)) { setCurrentPage(row.state.phase); } }}>RESUME CLOUD GAME</button>
    </div>)}
  </>;
  const resumeNotice = activeGame ? (
    <div role="status" className="mb-4 border border-primary/30 bg-card px-4 py-3 type-caption text-foreground">
      A GAME IS IN PROGRESS · {activeGame.selection.finalGirl} vs {activeGame.selection.killer}
      <button className="ml-3 text-primary underline min-h-[44px]" onClick={() => { setCurrentPage(activeGame.phase); }}>RESUME GAME</button>
      <button className="ml-3 text-muted-foreground underline min-h-[44px]" onClick={() => requestDiscard(activeGame)}>DISCARD GAME</button>
    </div>
  ) : null;

  // The footer is fixed, so everything that stacks above it (the news ticker,
  // the docked outcome bar) has to know how tall it is. It is not a constant —
  // safe-area insets and the type scale both move it — so publish the measured
  // height instead of leaving magic numbers scattered across components.
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const publish = () =>
      document.documentElement.style.setProperty('--app-footer-h', `${el.offsetHeight}px`);
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted, isLobby]);

  if (isLobby) return <Suspense fallback={<PageLoading />}><Lobby key={owner}
    onTheater={handleNavigateHome} onScrapbooks={() => goToScrapbooks()} onStats={() => setCurrentPage('stats')}
    onRules={() => setCurrentPage('rules')} onCollection={handleArchive} onOpenCase={goToScrapbooks} /></Suspense>;

  // Show Marquee until user starts
  if (!hasStarted) {
    const cloudGame = !activeGame ? cloudPlay.remoteGames[0] : undefined;
    return (
      <Marquee 
        onStart={() => {
          if (cloudGame) {
            if (cloudPlay.adopt(cloudGame, saveActiveGame)) { setCurrentPage(cloudGame.state.phase); }
          } else handleStart();
        }}
        resumeGame={activeGame ?? cloudGame?.state}
        resumeFromCloud={Boolean(cloudGame)}
        onStartAnother={() => {
          if (activeGame && !handlePlayAgain()) return false;
          setCurrentPage('dashboard'); return true;
        }}
        recoveryNotice={cloudNotice}
        onArchive={handleArchive} 
        onNavigateHome={handleNavigateHome}
        onScrapbooks={() => goToScrapbooks()}
        onOpenCaseFile={goToScrapbooks}
        onStats={() => { setCurrentPage('stats'); }}
        onRules={() => { setCurrentPage('rules'); }}
        onLobby={() => setCurrentPage('lobby')}
      />
    );
  }

  const renderPage = (page = currentPage) => {
    switch (page) {
      case 'nowPlaying':
        if (gameSelection) {
          return (
            <NowPlaying
              playHidden={playUnderRules}
              finalGirlStartingHealth={activeGame.selection.finalGirlStartingHealth}
              killer={gameSelection.killer}
              location={gameSelection.location}
              finalGirl={gameSelection.finalGirl}
              setupScenario={gameSelection.setupScenario}
              startingEvent={gameSelection.startingEvent}
              destinyOrder={gameSelection.destinyOrder}
              mission={gameSelection.mission}
              birdsRequired={activeGame.selection.birdsRequired}
              falconwoodFresh={activeGame.falconwoodSetupVersion === 1}
              razorfaceFresh={activeGame.razorfaceSetupVersion === 1}
              stationFresh={activeGame.stationSetupVersion === 1} mortFresh={activeGame.mortSetupVersion === 1} volkarFresh={activeGame.volkarSetupVersion===1} abbeyFresh={activeGame.abbeySetupVersion===1} pesadillaFresh={activeGame.pesadillaSetupVersion===1}
              filmId={gameSelection.filmId}
              key={activeGame.id}
              sessionId={activeGame.id}
              openingTake={activeGame.openingTake}
              marrekFreshSetup={activeGame.marrekSetupVersion === 1}
              tormentorFreshSetup={activeGame.tormentorSetupVersion === 1}
              evomorphFreshSetup={activeGame.evomorphSetupVersion === 1}
              playEvents={activeGame.playEvents}
              playDrafts={activeGame.playDrafts}
              playMode={activeGame.playMode}
              showDeathPanel={activeGame.showDeathPanel}
              syncPlayNow={cloudPlay.syncNow}
              getPlayEvents={() => getCurrentGame()?.playEvents ?? []}
              playSyncBlocked={Boolean(cloudPlay.conflict)}
              onPlayEvent={event => appendPlayEvent(activeGame.id, event)}
              initialStory={activeGame.introStory}
              initialSceneImageUrl={activeGame.sceneImageUrl}
              initialVisualBible={activeGame.visualBible}
              onCheckpoint={(updates) => checkpointGame(activeGame.id, updates)}
              onBack={handleBackFromNowPlaying}
              onGameEnd={handleGameEnd}
              onDiscard={() => requestDiscard(activeGame)}
            />
          );
        }
        return <CastingRoom key={setupReturn?.owner === owner ? JSON.stringify(setupReturn.selection) : owner} initialSelection={setupReturn?.owner === owner ? setupReturn.selection : undefined} onStartGame={handleStartGame} onGoToArchive={handleArchive} />;
      case 'outcome':
        if (lastGameResult) {
          return (
            <GameOutcome
              key={`${owner}:${activeGame.id}`}
              result={lastGameResult}
              introStory={introStory}
              initialDraft={activeGame.formData
                ? { gameHighlights: '', ...activeGame.formDraft }
                : activeGame.formDraft}
              onDraftChange={(fields) => updateFormDraft(activeGame.id, fields)}
              onSaveResult={handleSaveResult}
              onContinue={handleContinueToEnding}
              onDiscard={() => requestDiscard(activeGame)}
            />
          );
        }
        return <CastingRoom key={setupReturn?.owner === owner ? JSON.stringify(setupReturn.selection) : owner} initialSelection={setupReturn?.owner === owner ? setupReturn.selection : undefined} onStartGame={handleStartGame} onGoToArchive={handleArchive} />;
      case 'ending':
        if (lastGameResult && endingFormData) {
          return (
            <TheEnd
              result={lastGameResult}
              introStory={introStory}
              sceneImageUrl={activeGame.sceneImageUrl}
              visualBible={visualBible}
              initialEndingStory={activeGame.endingStory}
              initialPosterImageUrl={activeGame.posterImageUrl}
              needsRefresh={activeGame.endingNeedsRefresh}
              onEditRecord={handleEditRecord}
              onCheckpoint={(updates) => {
                const current = getCurrentGame();
                if (current?.id === activeGame.id && current.phase === 'ending'
                  && current.endingRevision === activeGame.endingRevision) checkpoint(current.id, updates);
              }}
              formData={endingFormData}
              onSave={handleSaveEnding}
            />
          );
        }
        return <CastingRoom key={setupReturn?.owner === owner ? JSON.stringify(setupReturn.selection) : owner} initialSelection={setupReturn?.owner === owner ? setupReturn.selection : undefined} onStartGame={handleStartGame} onGoToArchive={handleArchive} />;
      case 'archive':
        return <Archive />;
      case 'scrapbooks':
        return (
          <Scrapbooks
            focusGameId={scrapbookFocusId}
            onFocusHandled={() => setScrapbookFocusId(null)}
          />
        );
      case 'stats':
        return <Stats onOpenSession={goToScrapbooks} />;
      case 'rules':
        return <Rules />;
      default:
        return <CastingRoom key={setupReturn?.owner === owner ? JSON.stringify(setupReturn.selection) : owner} initialSelection={setupReturn?.owner === owner ? setupReturn.selection : undefined} onStartGame={handleStartGame} onGoToArchive={handleArchive} />;
    }
  };

  const isScrapbookOpen = currentPage === 'scrapbooks';
  const isNarrationPage = (currentPage === 'nowPlaying' && !activeGame?.playMode) || currentPage === 'ending';
  const isGameSession = currentPage === 'nowPlaying' || currentPage === 'outcome' || currentPage === 'ending';
  const backButton = canGoBack ? (
    <button
      onClick={currentPage === 'ending' ? handleEditRecord : goBack}
      aria-label="Back"
      className="type-caption text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <ArrowLeft className="w-3 h-3" />
      <span className="hidden sm:inline">BACK</span>
    </button>
  ) : null;
  const globalLinks = <>
    {!isGameSession && <button
      onClick={() => setCurrentPage('lobby')}
      aria-label="LOBBY"
      className="type-caption text-muted-foreground hover:text-amber-400 transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <Film className="w-3 h-3" />
      <span className="hidden sm:inline">LOBBY</span>
    </button>}
    <button
      onClick={handleArchive}
      aria-label="COLLECTION"
      aria-current={currentPage === 'archive' ? 'page' : undefined}
      className="type-caption text-muted-foreground hover:text-secondary transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <Library className="w-3 h-3" />
      <span className="hidden sm:inline">COLLECTION</span>
    </button>
    <button
      data-play-rules={inPlay || undefined}
      onPointerDown={event => { if (inPlay) event.currentTarget.focus({ preventScroll: true }); }}
      onClick={() => {
        if (inPlay) setRuleVisit({ owner, id: activeGame.id, top: window.scrollY });
        setCurrentPage('rules');
      }}
      aria-label="RULES"
      aria-current={currentPage === 'rules' ? 'page' : undefined}
      className="type-caption text-muted-foreground hover:text-amber-400 transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <BookMarked className="w-3 h-3" />
      <span className="hidden sm:inline">RULES</span>
    </button>
    <button
      onClick={() => setCurrentPage('stats')}
      aria-label="STATS"
      aria-current={currentPage === 'stats' ? 'page' : undefined}
      className="type-caption text-muted-foreground hover:text-green-400 transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <BarChart3 className="w-3 h-3" />
      <span className="hidden sm:inline">STATS</span>
    </button>
    <button
      onClick={() => goToScrapbooks()}
      aria-label="SCRAPBOOKS"
      aria-current={currentPage === 'scrapbooks' ? 'page' : undefined}
      className="type-caption text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
    >
      <BookOpen className="w-3 h-3" />
      <span className="hidden sm:inline">SCRAPBOOKS</span>
    </button>
    {/* Auth link */}
    {!authLoading && (
      <button
        onClick={() => navigate('/auth')}
        aria-label={user ? 'ACCOUNT' : 'SIGN IN'}
        className="type-caption text-dimmer hover:text-foreground transition-colors flex items-center gap-1 sm:gap-1.5 min-h-[44px] px-1 sm:px-2"
      >
        <User className="w-3 h-3" />
        <span className="hidden sm:inline">{user ? 'ACCOUNT' : 'SIGN IN'}</span>
      </button>
    )}
  </>;

  return (
    <div className={`app-shell min-h-screen bg-background relative overflow-x-hidden${isGameSession ? ' game-session' : ''}${isNarrationPage ? ' narration-session' : ''}`}>
      <AlertDialog open={!!confirmAbbey&&confirmAbbey.id===activeGame?.id} onOpenChange={open=>{if(!open)setConfirmAbbey(null);}}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>What ended the game?</AlertDialogTitle>
          <AlertDialogDescription>Choose an immediate Abbey loss only if it happened at the table.</AlertDialogDescription></AlertDialogHeader>
          {([['overflow','Another Malice required with all 14 placed'],['sins','Sins of the Past · Three stars'],[null,'Other loss']] as const).map(([cause,label])=>
            <button type="button" className="min-h-[44px] rounded-md border px-3" key={label} onClick={()=>{setConfirmAbbey(null);confirmAbbey?.finish(cause);}}>{label}</button>)}
          <AlertDialogCancel>Back</AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={confirmTabletop?.id === activeGame?.id && !!confirmTabletop} onOpenChange={open=>{if(!open)setConfirmTabletop(null);}}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{confirmTabletop?.fate ? 'Confirm Ursula’s fate' : 'Confirm Razorface’s defeat'}</AlertDialogTitle>
            <AlertDialogDescription>{confirmTabletop?.fate === 'restored'
              ? 'After Berith was expelled, did at least one Divine Blessings token show Health?'
              : 'Confirm that you cleared all Afflictions and defeated Razorface at the table.'}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Back to Play</AlertDialogCancel>
            <button type="button" className="min-h-[44px] rounded-md bg-primary px-4 text-primary-foreground" onClick={()=>confirmTabletop?.finish()}>{confirmTabletop?.fate ? 'Ursula restored' : 'Confirm tabletop win'}</button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={confirmBirds?.id === activeGame?.id && !!confirmBirds} onOpenChange={open=>{if(!open)setConfirmBirds(null);}}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Review Terror From Above result</AlertDialogTitle>
            <AlertDialogDescription>Confirm what happened in your physical game.</AlertDialogDescription>
          </AlertDialogHeader>
          {confirmBirds && <BirdsResultFields outcome={confirmBirds.outcome} value={birdsFinishReason} onChange={setBirdsFinishReason} />}
          <AlertDialogFooter>
            <AlertDialogCancel>Back to Play</AlertDialogCancel>
            <button type="button" className="min-h-[44px] rounded-md bg-primary px-4 text-primary-foreground disabled:opacity-50"
              disabled={!confirmBirds || !birdsReasonMatches(confirmBirds.outcome,birdsFinishReason)}
              onClick={()=>{if(confirmBirds && isBirdsReason(birdsFinishReason)){setConfirmBirds(null);confirmBirds.finish(birdsFinishReason);}}}>
              Confirm result
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={confirmMissionWin?.id === activeGame?.id && !!confirmMissionWin} onOpenChange={open => {if (!open) setConfirmMissionWin(null);}}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Did you complete the mission?</AlertDialogTitle>
            <AlertDialogDescription>Falconwood requires mission completion for a win. Confirm the result from the physical game.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Back to Play</AlertDialogCancel>
            <button type="button" className="min-h-[44px] rounded-md bg-primary px-4 text-primary-foreground" onClick={() => confirmMissionWin?.finish()}>
              Confirm mission completed
            </button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <DiscardGameDialog game={discardTarget?.owner === owner ? discardTarget.game : null} onClose={() => setDiscardTarget(null)} onConfirm={confirmDiscard} />
      {/* Shared App Header — hidden on mobile when scrapbook is open */}
      {!isNarrationPage && <div className={isScrapbookOpen ? 'hidden sm:block' : currentPage==='nowPlaying' && activeGame?.playMode ? 'play-active-header' : ''}>
        <AppHeader onNavigateHome={handleNavigateHome} />
      </div>}
      
      {/* Main Content — one Suspense boundary covers every lazy page */}
      <main className={isNarrationPage ? "narration-main relative z-10" : "container min-[1600px]:max-w-[min(92vw,1680px)] mx-auto px-3 sm:px-4 pt-24 sm:pt-32 pb-28 relative z-10"}>
        <Suspense fallback={<PageLoading />}>
          {activeGame && currentPage !== activeGame.phase && resumeNotice}
          {cloudPlay.conflict && cloudNotice}
          {currentPage === 'nowPlaying' || playUnderRules
            ? <div hidden={playUnderRules}>{renderPage('nowPlaying')}</div>
            : renderPage()}
          {playUnderRules && <Suspense fallback={<PageLoading />}><Rules /></Suspense>}
        </Suspense>
      </main>

      {/* News Ticker - above footer */}
      {!isNarrationPage && !(currentPage === 'nowPlaying' && activeGame?.playMode) && <NewsTicker />}

      {/* VHS Footer */}
      <footer
        ref={footerRef}
        className="app-footer fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur border-t border-border py-2 z-50 safe-area-bottom"
      >
        {(inPlay || playUnderRules) && (
          <nav className="play-navigation" aria-label="Play shortcuts" hidden={playUnderRules}>
            <div id="play-shortcuts" />
            {inPlay && <Popover>
              <PopoverTrigger asChild>
                <button type="button" onPointerDown={event => event.currentTarget.focus({ preventScroll: true })}>
                  <Ellipsis size={19} aria-hidden="true" />More
                </button>
              </PopoverTrigger>
              <PopoverContent className="play-more" aria-label="App navigation" side="top" align="end" sideOffset={14}>
                {backButton}
                {globalLinks}
              </PopoverContent>
            </Popover>}
          </nav>
        )}
        <div className={`container mx-auto px-3 sm:px-4 items-center justify-between ${inPlay ? 'hidden md:flex' : 'flex'}`}>
          {/* Left: Back button or Play indicator */}
          {backButton ?? (
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="type-caption text-muted-foreground">PLAY ▶</span>
            </div>
          )}
          
          {/* Center: Title - simplified on mobile */}
          <div className="type-caption text-muted-foreground truncate group relative">
            <span className="sm:hidden">FINAL GIRL™</span>
            <span className="hidden sm:inline">FINAL GIRL™ UNOFFICIAL CASE FILES • <VCRDate /></span>
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-background/95 border border-border rounded type-micro text-dim leading-relaxed max-w-[320px] text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-normal">
              This is an unofficial fan-made application that is not endorsed by or affiliated with Van Ryder Games who is the registered trademark owner of Final Girl and all associated intellectual property rights.
            </div>
          </div>
          
          {/* Right: Collection + Stats + Scrapbooks + Time */}
          <div className="flex items-center gap-1 sm:gap-3">
            {globalLinks}
            {!isNarrationPage && <>
              <VCRTime />
              <span className="hidden sm:inline type-caption text-primary">SP</span>
            </>}
          </div>
        </div>
      </footer>
    </div>
  );
};

const Index = () => (
  <GameHistoryProvider>
    <IndexContent />
  </GameHistoryProvider>
);

export default Index;


