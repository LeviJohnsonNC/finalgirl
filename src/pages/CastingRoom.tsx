import { DESTINY, ORDERS, destinyOrder } from '@/lib/play/destiny';
import { BIRDS, BIRDS_SETUP, BIRDS_DIFFICULTIES, birdsEventIncompatible, type BirdsTarget } from '../../supabase/functions/_shared/play/birds';
import { getMissionByName, locationHasMissions } from "@/data/falconwoodMissions";
import { useState, useCallback, useMemo, useEffect, useRef, useLayoutEffect } from 'react';
import { AlertTriangle, Play, Loader2, RotateCcw } from 'lucide-react';
import { CastingSlot } from '@/components/CastingSlot';
import { CastingPicker } from '@/components/CastingPicker';
import { eligibleStartingEvent } from '../../supabase/functions/_shared/play/podarchEvents';
import { ScenarioDropdowns } from '@/components/ScenarioDropdowns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GameIcon } from '@/components/GameIcon';
import { getOwnedContent } from '@/types/gameData';
import { useOwnedFilms } from '@/hooks/useOwnedFilms';
import '@/styles/casting.css';
import castingRoomBg from '@/assets/casting-room-bg.png';

interface CastingSelection {
  killer: string | null;
  location: string | null;
  finalGirl: string | null;
}

interface CastingRoomProps {
  initialSelection?: {killer:string;location:string;finalGirl:string;setupScenario:string|null;startingEvent:string|null;mission:string|null;destinyOrder?:string;birdsRequired?:BirdsTarget};
  onStartGame: (selection: {
    killer: string;
    location: string;
    finalGirl: string;
    setupScenario: string | null;
    startingEvent: string | null;
    mission: string | null;
    destinyOrder?: string;
    birdsRequired?: BirdsTarget;
  }) => void;
  onGoToArchive?: () => void;
}

const CastingRoom = ({ onStartGame, onGoToArchive, initialSelection }: CastingRoomProps) => {
  const { ownedFilms, isLoading, loadError, isDegraded, retryLoadOwnedFilms } = useOwnedFilms();
  
  const [selection, setSelection] = useState<CastingSelection>({
    killer: initialSelection?.killer ?? null,
    location: initialSelection?.location ?? null,
    finalGirl: initialSelection?.finalGirl ?? null,
  });
  
  // Track scenario selections
  const [selectedSetup, setSelectedSetup] = useState<string | null>(initialSelection?.setupScenario ?? null);
  const [selectedEvent, setSelectedEvent] = useState<string | null>(initialSelection?.startingEvent ?? null);
  const [birdsRequired, setBirdsRequired] = useState<BirdsTarget>(initialSelection?.birdsRequired ?? 2);
  const [orderId, setOrderId] = useState(initialSelection?.destinyOrder ?? '');
  const isDestiny = selection.killer === DESTINY;
  useEffect(() => {
    if (!isDestiny) setOrderId('');
  }, [isDestiny]);
  const isBirds = selection.killer === BIRDS;
  const incompatibleEvent = !eligibleStartingEvent(selection.killer,selection.location,selectedEvent) || birdsEventIncompatible(selection.killer, selection.location, selectedEvent);
  useEffect(() => {
    if (incompatibleEvent) setSelectedEvent(null);
  }, [incompatibleEvent]);
  const [selectedMission, setSelectedMission] = useState<string | null>(initialSelection?.mission ?? null);
  const [previousLocation,setPreviousLocation] = useState(selection.location);
  useEffect(() => {
    if (selection.location === previousLocation) return;
    setPreviousLocation(selection.location);
    setSelectedSetup(null);
    setSelectedEvent(null);
    setSelectedMission(null);
  }, [selection.location, previousLocation]);
  
  
  const [isShufflingAll, setIsShufflingAll] = useState(false);
  const [shufflingSlot, setShufflingSlot] = useState<'killer' | 'location' | 'finalGirl' | null>(null);
  const [activePicker, setActivePicker] = useState<'killer' | 'location' | 'finalGirl' | null>(null);
  const [shuffleKey, setShuffleKey] = useState(0);

  const ownedContent = useMemo(() => getOwnedContent(ownedFilms), [ownedFilms]);
  const hasOwnedContent = ownedFilms.length > 0;
  const isComplete = selection.killer && selection.location && selection.finalGirl &&
    (!isDestiny || !!destinyOrder(orderId)) &&
    (!locationHasMissions(selection.location) || !!getMissionByName(selectedMission));
  const castingContent = useRef<HTMLDivElement>(null);
  const castingTableau = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const content = castingContent.current, tableau = castingTableau.current;
    if (!content || !tableau || typeof ResizeObserver === 'undefined') return;
    // The photo row already fits the available height. Follow its actual width
    // so the console stays aligned through resizing, zoom and collection notices.
    const observer = new ResizeObserver(([entry]) => {
      content.style.setProperty('--casting-tableau-width', `${entry.contentRect.width}px`);
    });
    observer.observe(tableau);
    return () => observer.disconnect();
  }, [isLoading, hasOwnedContent]);


  const getRandomItem = useCallback((items: string[]) => {
    if (items.length === 0) return null;
    return items[Math.floor(Math.random() * items.length)];
  }, []);

  // Individual slot shuffle
  const handleSlotShuffle = useCallback((slot: 'killer' | 'location' | 'finalGirl') => {
    // Increment shuffle key to allow re-shuffling
    setShuffleKey(prev => prev + 1);
    setShufflingSlot(slot);
    
    const items = slot === 'killer' 
      ? ownedContent.killers 
      : slot === 'location' 
        ? ownedContent.locations 
        : ownedContent.finalGirls;
    
    // Pick final value upfront
    const finalValue = getRandomItem(items);
    setSelection(prev => ({
      ...prev,
      [slot]: finalValue,
    }));
    
    // Clear shuffling state after animation completes (~2.6s)
    setTimeout(() => {
      setShufflingSlot(null);
    }, 2600);
  }, [ownedContent, getRandomItem]);

  // Handle manual selection from picker
  const handleSelect = useCallback((slot: 'killer' | 'location' | 'finalGirl', value: string) => {
    setSelection(prev => ({ ...prev, [slot]: value }));
    setActivePicker(null);
  }, []);

  // Handle press play
  const handlePressPlay = useCallback(() => {
    if (!isComplete || !selection.killer || !selection.location || !selection.finalGirl) return;
    
    onStartGame({
      killer: selection.killer,
      location: selection.location,
      finalGirl: selection.finalGirl,
      setupScenario: selectedSetup,
      startingEvent: incompatibleEvent ? null : selectedEvent,
      ...(isDestiny && { destinyOrder: orderId }),
      ...(isBirds && {birdsRequired}),
      mission: locationHasMissions(selection.location) ? selectedMission : null,
    });
  }, [isComplete, selection, selectedSetup, selectedEvent, selectedMission, onStartGame, isDestiny, orderId, isBirds, birdsRequired, incompatibleEvent]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <Loader2 className="w-16 h-16 mb-6 opacity-40 animate-spin text-primary" />
        <h2 className="font-display text-2xl text-foreground mb-3 tracking-wider">LOADING COLLECTION...</h2>
      </div>
    );
  }

  if (loadError && !isDegraded && !hasOwnedContent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <AlertTriangle className="w-16 h-16 mb-6 text-destructive/70" />
        <h2 className="font-display text-3xl text-foreground mb-3 tracking-wider">COLLECTION UNAVAILABLE</h2>
        <p className="font-vhs text-muted-foreground max-w-md mb-5">
          Your cloud collection could not be reached. This is a connection problem, not an empty collection.
        </p>
        <button
          onClick={retryLoadOwnedFilms}
          className="type-caption inline-flex items-center gap-2 border border-primary/40 px-4 py-2 text-primary hover:bg-primary/10 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          RETRY COLLECTION LOAD
        </button>
      </div>
    );
  }

  if (!hasOwnedContent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <GameIcon type="killer" className="w-60 h-60 mb-6 opacity-40" />
        <h2 className="font-display text-3xl text-foreground mb-3 tracking-wider">NO FILMS IN COLLECTION</h2>
        <p className="font-vhs text-muted-foreground max-w-md">
          Visit{' '}
          <button 
            onClick={onGoToArchive}
            className="text-primary hover:text-primary/80 underline underline-offset-2"
          >
            My Collection
          </button>
          {' '}to add Feature Films before casting.
        </p>
      </div>
    );
  }

  return (
    <div className="casting-page relative">
      {/* Background Image - subtle, atmospheric */}
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ 
          backgroundImage: `url(${castingRoomBg})`,
          opacity: 0.35,
        }}
      />
      
      {/* Film Grain Overlay - very subtle */}
      <div className="film-grain fixed inset-0 pointer-events-none opacity-[0.07]" />
      
      {/* Vignette */}
      <div className="vignette fixed inset-0 pointer-events-none" />
      
      {/* Content */}
      <div ref={castingContent} className="casting-content relative z-10 flex flex-col items-center py-8">
        {isDegraded && (
          <div className="casting-notice mb-6 border border-primary/30 bg-background/70 px-4 py-2 text-center type-caption text-muted-foreground">
            CLOUD ARCHIVE RECONNECTING • USING SAVED COLLECTION
          </div>
        )}
        {/* A landscape scene behind two overlapping portrait photographs */}
        <div className="casting-stage">
          <div ref={castingTableau} className="casting-tableau">
            <CastingSlot
              type="killer"
              value={selection.killer}
              options={ownedContent.killers}
              onShuffle={() => handleSlotShuffle('killer')}
              onChoose={() => setActivePicker('killer')}
              isShuffling={isShufflingAll || shufflingSlot === 'killer'}
              shuffleKey={shuffleKey}
            />
            <CastingSlot
              type="location"
              value={selection.location}
              options={ownedContent.locations}
              onShuffle={() => handleSlotShuffle('location')}
              onChoose={() => setActivePicker('location')}
              isShuffling={isShufflingAll || shufflingSlot === 'location'}
              shuffleKey={shuffleKey}
            />
            <CastingSlot
              type="finalGirl"
              value={selection.finalGirl}
              options={ownedContent.finalGirls}
              onShuffle={() => handleSlotShuffle('finalGirl')}
              onChoose={() => setActivePicker('finalGirl')}
              isShuffling={isShufflingAll || shufflingSlot === 'finalGirl'}
              shuffleKey={shuffleKey}
            />
          </div>
          {!ownedContent.locations.length && ownedContent.killers.includes('Berith') && (
            <p className="text-center text-sm">Add a film with a playable location in Collection to complete your cast.</p>
          )}
        </div>

        <section className="casting-console" aria-label="Scenario and playback">
          <ScenarioDropdowns
            selectedLocation={selection.location}
            selectedKiller={selection.killer}
            setupValue={selectedSetup}
            eventValue={incompatibleEvent ? null : selectedEvent}
            missionValue={selectedMission}
            onSetupChange={setSelectedSetup}
            onEventChange={setSelectedEvent}
            onMissionChange={setSelectedMission}
          />
          {isDestiny && <div className="casting-console-field casting-order">
            <Select value={orderId} onValueChange={setOrderId}>
              <SelectTrigger className="casting-console-select" aria-label="Destiny scenario">
                <SelectValue placeholder="Select Death Order…" />
              </SelectTrigger>
              <SelectContent className="casting-console-menu" side="top" sortOptions={false}>
                {ORDERS.map(order => <SelectItem key={order.id} value={order.id} className="casting-console-option">
                  {order.name}
                </SelectItem>)}
              </SelectContent>
            </Select>
          </div>}
          {isBirds && <div className="casting-birds-setup">
            <div className="casting-console-field">
              <span className="casting-console-label">Rescue difficulty</span>
              <Select value={String(birdsRequired)} onValueChange={value => setBirdsRequired(Number(value) as BirdsTarget)}>
                <SelectTrigger className="casting-console-select" aria-label="Rescue difficulty"><SelectValue /></SelectTrigger>
                <SelectContent className="casting-console-menu" side="top" sortOptions={false}>
                  {BIRDS_DIFFICULTIES.map(({ value, label }) => (
                    <SelectItem key={value} value={String(value)} className="casting-console-option">
                      {label} · {value} {value === 1 ? 'Special Victim' : 'Special Victims'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <details><summary>Birds setup</summary><p>{BIRDS_SETUP}</p></details>
          </div>}
          <div className="casting-console-playback">
            <button
              type="button"
              onClick={handlePressPlay}
              disabled={!isComplete}
              aria-describedby={!isComplete ? 'casting-play-help' : undefined}
              className="casting-console-play"
            >
              <Play aria-hidden="true" />
              <span>Press Play</span>
            </button>
          </div>
          <p id="casting-play-help" className="casting-console-help" aria-hidden={isComplete ? true : undefined}>{!isComplete && (isDestiny && !orderId ? 'Choose a Death Order to begin' : 'Cast your feature to begin')}</p>
        </section>
      </div>

      {/* Picker Modal */}
      {activePicker && (
        <CastingPicker
          type={activePicker}
          options={
            activePicker === 'killer' 
              ? ownedContent.killers 
              : activePicker === 'location' 
                ? ownedContent.locations 
                : ownedContent.finalGirls
          }
          onSelect={(value) => handleSelect(activePicker, value)}
          onClose={() => setActivePicker(null)}
        />
      )}
    </div>
  );
};

export default CastingRoom;

