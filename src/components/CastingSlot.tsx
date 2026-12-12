import { useState, useEffect, useRef } from 'react';
import shuffleSound from '@/assets/sounds/card-shuffle.mp3';
import { LoreInfoModal } from './LoreInfoModal';
import shufflePlate from '@/assets/buttons/shuffle-plate.png.asset.json';
import choosePlate from '@/assets/buttons/choose-plate.png.asset.json';
import { useActiveImages } from '@/hooks/useActiveImages';
import { castingThumbnail } from '@/lib/castingThumbnail';
import { castingKillerArt } from '@/lib/castingKillerArt';

interface CastingSlotProps {
  type: 'killer' | 'location' | 'finalGirl';
  value: string | null;
  options: string[];
  onShuffle: () => void;
  onChoose: () => void;
  isShuffling?: boolean;
  shuffleKey?: number;
}

const SLOT_LABELS = {
  killer: 'KILLER',
  location: 'LOCATION',
  finalGirl: 'FINAL GIRL',
};

const EMPTY_LABELS = {
  killer: 'UNIDENTIFIED',
  location: 'UNKNOWN SITE',
  finalGirl: 'UNASSIGNED',
};

const getObjectPosition = (type: 'killer' | 'location' | 'finalGirl', value: string | null): string => {
  if (value === 'Dr. Fright') return 'object-center';
  if (value === 'Poltergeist') return 'object-center';
  if (type === 'killer') return 'object-top';
  return '';
};

export const CastingSlot = ({
  type,
  value,
  options,
  onShuffle,
  onChoose,
  isShuffling = false,
  shuffleKey = 0,
}: CastingSlotProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const [shuffleSequence, setShuffleSequence] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { getImageForValue } = useActiveImages();

  useEffect(() => {
    if (isShuffling && options.length > 0 && value) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      audioRef.current = new Audio(shuffleSound);
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => {});

      // Loop a short run of previews. Only the winning slot needs a full
      // portrait, which can load in the background while the reel is moving.
      const pool = [...options];
      const frames: string[] = [];
      while (pool.length && frames.length < 7) {
        frames.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
      }
      const sequence = Array.from({ length: 22 }, (_, i) => frames[i % frames.length]);
      sequence.push(value);
      setShuffleSequence(sequence);
      // Start requests ahead of the first animation frame, before fetching
      // the full portrait. Keep the previous photo visible while they warm up.
      for (const frame of frames.slice(0, 3)) {
        const source = getImageForValue(type, frame);
        if (source) {
          const img = new Image();
          img.src = castingThumbnail(type === 'killer' ? castingKillerArt(frame, source, 'slot').src : source);
        }
      }
      const start = requestAnimationFrame(() => setIsAnimating(true));
      const chosen = getImageForValue(type, value);
      if (chosen) {
        const img = new Image();
        img.fetchPriority = 'low';
        img.src = type === 'killer' ? castingKillerArt(value, chosen, 'slot').src : chosen;
      }
      return () => cancelAnimationFrame(start);
    } else {
      setIsAnimating(false);
      setDisplayValue(value);
    }
  }, [isShuffling, shuffleKey, value, options, getImageForValue, type]);

  const handleAnimationEnd = () => {
    setIsAnimating(false);
    setShuffleSequence([]);
    setDisplayValue(value);
  };

  const source = getImageForValue(type, displayValue);
  const card = source && (type === 'killer' && displayValue ? castingKillerArt(displayValue, source, 'slot') : { src: source });
  const isEmpty = !displayValue && !isAnimating;
  const isLocation = type === 'location';

  return (
    <div className={`casting-slot casting-slot--${type}`}>
      <div className="casting-slot-top">
        <span className="casting-slot-heading">
          <span className="casting-heading-text">
            {isLocation && displayValue ? displayValue : SLOT_LABELS[type]}
            {displayValue && !isAnimating && <span className="casting-heading-info"><LoreInfoModal type={type} name={displayValue} /></span>}
          </span>
        </span>
        <button type="button" className={`casting-photo ${isEmpty ? 'casting-photo--empty' : ''}`}
          onClick={onChoose} disabled={isAnimating}
          aria-label={`Choose ${SLOT_LABELS[type]}${displayValue ? ': ' + displayValue : ''}`}>
          <span className="casting-photo-window">
            {isEmpty ? (
              <span className="casting-photo-placeholder">{EMPTY_LABELS[type]}</span>
            ) : isAnimating && shuffleSequence.length > 0 ? (
              <span key={shuffleKey} className="slot-reel absolute inset-0"
                style={{ '--item-count': shuffleSequence.length } as React.CSSProperties}
                onAnimationEnd={handleAnimationEnd}>
                {shuffleSequence.map((option, idx) => {
                  const source = getImageForValue(type, option);
                  const art = source && (type === 'killer' ? castingKillerArt(option, source, 'slot') : { src: source });
                  return art ? (
                    <img key={idx} src={castingThumbnail(art.src)} alt={option} style={art.style}
                      className={`w-full h-full object-cover flex-shrink-0 ${getObjectPosition(type, option)}`} loading="eager" />
                  ) : <span key={idx} className="block w-full h-full mystery-static flex-shrink-0" />;
                })}
              </span>
            ) : card ? (
              <img src={card.src} alt={displayValue || ''} style={card.style}
                className={`casting-photo-image ${getObjectPosition(type, displayValue)}`} />
            ) : <span className="absolute inset-0 mystery-static" />}
            <span className="casting-photo-glass" aria-hidden="true" />
            {!isLocation && displayValue && !isAnimating &&
              <span className="casting-photo-caption" aria-hidden="true">{displayValue}</span>}
          </span>
          <span className="casting-photo-border" aria-hidden="true" />
          {!isLocation && <>
            <span className="casting-photo-tape casting-photo-tape--top" aria-hidden="true" />
            {type === 'finalGirl' && <span className="casting-photo-tape casting-photo-tape--bottom" aria-hidden="true" />}
          </>}
        </button>
      </div>

      <div className="casting-slot-controls">
        <div className="casting-slot-buttons">
          <button type="button" onClick={onShuffle} disabled={isAnimating || options.length === 0}
            className="plate-btn plate-btn--shuffle" style={{ backgroundImage: `url(${shufflePlate.url})` }} aria-label="Shuffle">
            <span className="plate-btn__label">SHUFFLE</span>
          </button>
          <button type="button" onClick={onChoose} disabled={options.length === 0}
            className="plate-btn plate-btn--choose" style={{ backgroundImage: `url(${choosePlate.url})` }} aria-label="Choose">
            <span className="plate-btn__label">CHOOSE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
