import { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useImageSettings } from './useImageSettings';

export interface GenerateImageContext {
  abbeyLoss?: 'overflow'|'sins';
  birdsReview?: import("../../supabase/functions/_shared/play/birds").BirdsReview;
  slayerReview?: import("@/lib/play/slayer").SlayerReview;
  mallReview?:import('@/lib/play/sunnydaze').MallReview;
  hunterReview?:import('@/lib/play/hunter').HunterReview;
  marrekOpening?:import('../../supabase/functions/_shared/play/marrekWarehouse').MarrekOpening;
  tormentorOpening?:import('../../supabase/functions/_shared/play/tormentor').TormentorOpening;
  tormentorReview?:{loss:import('../../supabase/functions/_shared/play/tormentor').TormentorLoss};
  grimlashReview?:{loss:import('../../supabase/functions/_shared/play/grimlash').GrimlashLoss};
  konradReview?: {fate:import('../../supabase/functions/_shared/play/konrad').KonradFate};
  story: string;
  killer: string;
  killerDescription?: string;
  finalGirl: string;
  finalGirlDescription?: string;
  location: string;
  locationDescription?: string;
  moduleVisualGuidance?: string;
  visualBible?: string;
  sceneType: 'beginning' | 'ending';
  outcome?: 'won' | 'lost';
  introStory?: string;
  finalGirlHealth?: number;
  killerHealth?: number;
  mission?: { name: string; description: string };
  scenarioRules?: string;
  gameId?: string;
  draftPoster?: boolean;
  previousImageUrl?: string;
  referenceImageUrl?: string;
}

/** POSTs to an edge function with the caller's session token. */
const callFunction = async <T>(name: string, body: unknown, owner: string, signal?: AbortSignal): Promise<T> => {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData?.session?.access_token;
  if (!token) throw new Error('Please sign in first.');
  if (sessionData.session?.user.id !== owner) throw new Error('Your account changed. Please try again.');

  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${name}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    },
    body: JSON.stringify(body),
    signal,
  });

  const data = await response.json().catch(() => ({}));
  // The originating screen may have unmounted while the request was running,
  // so its React owner ref alone cannot observe a later account switch.
  const { data: currentSession } = await supabase.auth.getSession();
  if (currentSession.session?.user.id !== owner) throw new Error('Your account changed. Please try again.');
  if (!response.ok || data.error) {
    const unavailable = name === 'generate-scene-image' && [502, 503, 504].includes(response.status);
    throw new Error(data.error || (unavailable
      ? 'The picture service could not finish. Your story and game result are safe. Please try again.'
      : `Request failed (${response.status})`));
  }
  return data as T;
};

/**
 * Image generation runs on the platform's AI key — no per-user API key, no
 * copy-and-paste prompt. Callers get a generate function plus the two display
 * preferences.
 */
export const useImageGeneration = () => {
  const { user, isAuthenticated } = useAuth();
  const userId = user?.id ?? null;
  const ownerRef = useRef(userId);
  ownerRef.current = userId;
  const preferences = useImageSettings();
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);
  const imageRequestId = useRef(0);
  // Invalidate work across account changes, including A → B → A.
  const ownerEpoch = useRef(0);
  useEffect(() => {
    ownerEpoch.current += 1;
    imageRequestId.current += 1;
    setIsGeneratingImage(false);
    setImageError(null);
  }, [userId]);

  /**
   * Generates a scene still or poster. Returns a storage URL, or null on
   * failure — the caller decides how loudly to complain, because an image
   * failing must never block the story.
   */
  const generateImage = useCallback(
    async (context: GenerateImageContext): Promise<string | null> => {
      if (!userId || ownerRef.current !== userId) return null;
      const id = ++imageRequestId.current;
      const epoch = ownerEpoch.current;
      const current = () => ownerRef.current === userId && epoch === ownerEpoch.current && id === imageRequestId.current;

      setIsGeneratingImage(true);
      setImageError(null);
      try {
        const data = await callFunction<{ imageUrl?: string }>('generate-scene-image', context, userId, AbortSignal.timeout(155_000));
        if (!current()) return null;
        if (!data.imageUrl) throw new Error('The image service returned no picture. Please try again.');
        return data.imageUrl;
      } catch (err) {
        if (!current()) return null;
        const message = err instanceof Error && err.name === 'TimeoutError'
          ? 'The picture took too long to develop. Your story and game result are safe. Please try again.'
          : err instanceof Error ? err.message : 'Image generation failed';
        console.error('Image generation error:', err);
        setImageError(message);
        return null;
      } finally {
        if (current()) setIsGeneratingImage(false);
      }
    },
    [userId]
  );

  /** One short look-book paragraph per game, shared by both of its images. */
  const generateVisualBible = useCallback(
    async (context: {
      marrekOpening?:import('../../supabase/functions/_shared/play/marrekWarehouse').MarrekOpening;
  tormentorOpening?:import('../../supabase/functions/_shared/play/tormentor').TormentorOpening;
      killer: string;
      finalGirl: string;
      location: string;
      locationDescription?: string;
      killerDescription?: string;
      finalGirlDescription?: string;
      moduleVisualGuidance?: string;
    }): Promise<string | undefined> => {
      if (!userId || ownerRef.current !== userId) return undefined;
      const epoch = ownerEpoch.current;
      try {
        const data = await callFunction<{ visualBible?: string }>('generate-visual-bible', context, userId);
        return ownerRef.current === userId && epoch === ownerEpoch.current ? data.visualBible : undefined;
      } catch (err) {
        // Purely an enhancement — images still generate without it.
        console.warn('Visual bible generation failed:', err);
        return undefined;
      }
    },
    [userId]
  );

  return {
    isAuthenticated, ...preferences,
    isGeneratingImage,
    imageError,
    generateImage,
    generateVisualBible,
  };
};

