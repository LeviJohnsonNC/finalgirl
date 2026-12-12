import { createContext, createElement, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface ImageSettings {
  /** Auto-generate the opening still and closing poster. On by default. */
  autoGenerate: boolean;
  /** Show AI casting art instead of official art. On by default. */
  useAiCastingArt: boolean;
}

const DEFAULT_SETTINGS: ImageSettings = {
  autoGenerate: true,
  useAiCastingArt: true,
};

// One subscription per signed-in account. A pending or failed read must never
// authorize auto-generation, even when switching back to a previous account.
function useAccountSettings() {
  const { user } = useAuth();
  const userId = user?.id;
  const client = useQueryClient();
  const queryKey = ['image-settings', userId];
  const query = useQuery({
    queryKey,
    enabled: !!userId,
    gcTime: 0,
    retry: false,
    queryFn: async ({ signal }): Promise<ImageSettings> => {
      const { data, error } = await supabase.from('user_image_settings')
        .select('auto_generate_images, use_ai_casting_art').eq('user_id', userId!)
        .abortSignal(AbortSignal.any([signal, AbortSignal.timeout(20000)])).maybeSingle();
      if (error) throw new Error(error.message);
      return {
        autoGenerate: data?.auto_generate_images ?? true,
        useAiCastingArt: data?.use_ai_casting_art ?? true,
      };
    },
  });
  const settingsReady = !userId || (query.isSuccess && !query.isFetching);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const saving = useRef(false);
  const ownerEpoch = useRef(0);
  useEffect(() => {
    ownerEpoch.current++;
    saving.current = false;
    setSaveError(null);
    setIsSavingSettings(false);
  }, [userId]);

  const updateSettings = async (updates: Partial<ImageSettings>) => {
    if (!userId || !settingsReady || saving.current) return;
    const epoch = ownerEpoch.current;
    saving.current = true;
    setIsSavingSettings(true);
    try {
      const patch: { user_id: string; auto_generate_images?: boolean; use_ai_casting_art?: boolean } = { user_id: userId };
      if (updates.autoGenerate !== undefined) patch.auto_generate_images = updates.autoGenerate;
      if (updates.useAiCastingArt !== undefined) patch.use_ai_casting_art = updates.useAiCastingArt;
      const { error } = await supabase.from('user_image_settings').upsert(patch, { onConflict: 'user_id' })
        .abortSignal(AbortSignal.timeout(20000));
      if (error) throw new Error(error.message);
      if (ownerEpoch.current !== epoch) return;
      await client.cancelQueries({ queryKey });
      if (ownerEpoch.current !== epoch) return;
      client.setQueryData<ImageSettings>(queryKey, current => current && { ...current, ...updates });
      setSaveError(null);
    } catch {
      if (ownerEpoch.current === epoch) setSaveError('Your image preferences could not be saved. Please try again.');
    } finally {
      if (ownerEpoch.current === epoch) {
        saving.current = false;
        setIsSavingSettings(false);
      }
    }
  };

  return {
    ...(query.data ?? DEFAULT_SETTINGS), settingsReady, isSavingSettings, updateSettings,
    settingsError: query.error?.message ?? saveError,
    retryLoadSettings: async () => { if (userId) await query.refetch(); },
  };
}

const ImageSettingsContext = createContext<ReturnType<typeof useAccountSettings> | null>(null);

export function ImageSettingsProvider({ children }: { children: ReactNode }) {
  return createElement(ImageSettingsContext.Provider, { value: useAccountSettings() }, children);
}

export function useImageSettings() {
  const settings = useContext(ImageSettingsContext);
  if (!settings) throw new Error('ImageSettingsProvider is required');
  return settings;
}
