import type { PlaySummary } from '@/lib/play/events';

export interface ScoreState {
  health?: number;
  horror?: number;
  darkPower: boolean;
  finale: boolean;
}

// Use the same accepted observations as the Play controls. Unknown trackers
// contribute no pressure. None of these values are written back to the game.
export function scoreMix({ health, horror, darkPower, finale }: ScoreState) {
  const danger = health == null ? 0 : health <= 1 ? 1 : health === 2 ? 0.57 : 0;
  const dread = (horror ?? 0) / 7;
  const shadow = (darkPower ? 0.56 : 0) + (finale ? 0.44 : 0);
  const intensity = Math.min(1, 0.48 * dread ** 2 + 0.78 * danger + shadow * 0.55);
  return {
    pulse: intensity,
    heart: danger,
    shadow,
    clock: 1 - 0.82 * danger,
    label: danger === 1 ? 'Critical' : finale ? 'Finale' : darkPower ? 'Dark Power'
      : danger ? 'Low health' : dread >= 0.75 ? 'High horror' : 'After dark',
  };
}

// The ID comes from a successful local action. Replay, corrections, and
// restored cloud history can change totals without being a new rescue.
export function activeRescue(summary: PlaySummary, id?: string) {
  return id && summary.entries.some(e => e.id === id && e.kind === 'saved' && e.quantity > 0) ? id : undefined;
}

type Texture = 'lake' | 'ship' | 'wind' | 'woods' | 'halls' | 'fair' | 'rain';
type Scene = { title: string; texture: Texture; air: number; bells: number[] };
type Voice = 'clock' | 'steps' | 'glass' | 'metal' | 'strings' | 'machine';
type Theme = { voice: Voice; beat: number; notes: number[] };

// Notes in semitones above D2. The high answering phrase belongs to the
// setting, the lower ostinato and its rhythm follow the killer across films.
const scenes: Record<string, Scene> = {
  'Camp Happy Trails': { title: 'Cabin lights', texture: 'lake', air: 630, bells: [36, 31, 26, 24] },
  'USS Konrad': { title: 'Night shift', texture: 'ship', air: 255, bells: [24, 31, 25, 19] },
  'Creech Manor': { title: 'Empty stairs', texture: 'halls', air: 430, bells: [27, 36, 34, 31] },
  'Sacred Groves': { title: 'Beyond the stones', texture: 'woods', air: 750, bells: [19, 31, 26, 22] },
  'Carnival of Blood': { title: 'Last ride', texture: 'fair', air: 460, bells: [31, 39, 38, 27] },
  'Maple Lane': { title: 'Porch light', texture: 'rain', air: 1100, bells: [31, 29, 26, 24] },
  'Station 2891': { title: 'Whiteout', texture: 'wind', air: 830, bells: [38, 31, 24, 25] },
  'Wolfe Asylum': { title: 'Ward C', texture: 'halls', air: 620, bells: [36, 25, 24, 19] },
  'Storybook Woods': { title: 'Hollow oak', texture: 'woods', air: 480, bells: [36, 38, 31, 27] },
  'Wingard Cottage': { title: 'Someone outside', texture: 'rain', air: 730, bells: [27, 31, 26, 19] },
  'Falconwood': { title: 'Shortwave', texture: 'woods', air: 980, bells: [26, 36, 31, 34] },
  'Sunnydaze Mall': { title: 'Closing time', texture: 'halls', air: 320, bells: [31, 38, 34, 27] },
  'Hellscape': { title: 'Cinders', texture: 'wind', air: 305, bells: [19, 25, 24, 15] },
  'Marrek Warehouse': { title: 'Chain hoist', texture: 'ship', air: 480, bells: [24, 19, 26, 13] },
  Utopia: { title: 'Dry lightning', texture: 'wind', air: 590, bells: [31, 24, 29, 19] },
  MegaBGCon: { title: 'After hours', texture: 'halls', air: 740, bells: [26, 27, 34, 31] },
  Buddyland: { title: 'Midway', texture: 'fair', air: 790, bells: [36, 39, 31, 29] },
  'Shady Acres': { title: 'Corn silk', texture: 'woods', air: 380, bells: [31, 26, 27, 19] },
  "L'Armes Abbey": { title: 'Vespers', texture: 'rain', air: 920, bells: [26, 33, 38, 27] },
  'Pesadilla Verde': { title: 'Canopy', texture: 'rain', air: 1450, bells: [24, 31, 38, 26] },
};
const themes: Record<string, Theme> = {
  Destiny: { voice: 'clock', beat: 0.50, notes: [0, 12, 7, 12, 0, 12, 13, 7] },
  Hans: { voice: 'steps', beat: 0.62, notes: [0, 0, 7, 3, 0, 0, 6, 3] },
  Poltergeist: { voice: 'glass', beat: 0.60, notes: [12, 19, 13, 19, 15, 13] },
  Inkanyamba: { voice: 'steps', beat: 0.43, notes: [0, 7, 10, 0, 7, 13] },
  Geppetto: { voice: 'glass', beat: 0.44, notes: [7, 15, 12, 7, 13, 12] },
  'Dr. Fright': { voice: 'strings', beat: 0.57, notes: [12, 11, 7, 0, 3, 7] },
  Birds: { voice: 'glass', beat: 0.39, notes: [15, 19, 13, 19, 12] },
  Evomorph: { voice: 'metal', beat: 0.46, notes: [0, 1, 7, 12, 0, 6, 7] },
  'The Organism': { voice: 'strings', beat: 0.61, notes: [0, 13, 0, 12, 7] },
  'Ratchet Lady': { voice: 'metal', beat: 0.52, notes: [7, 13, 7, 12, 3, 0] },
  'Big Bad Wolf': { voice: 'steps', beat: 0.55, notes: [0, 7, 7, 3, 12, 7] },
  'The Intruders': { voice: 'steps', beat: 0.51, notes: [0, 3, 7, 0, 3, 6, 0] },
  Zombies: { voice: 'steps', beat: 0.67, notes: [0, 1, 0, 6, 7] },
  Slayer: { voice: 'strings', beat: 0.41, notes: [0, 12, 10, 7, 6, 7] },
  'The Hunter': { voice: 'machine', beat: 0.42, notes: [0, 0, 12, 0, 7, 13, 12, 7] },
  Razorface: { voice: 'metal', beat: 0.47, notes: [0, 6, 13, 6, 0, 7] },
  'The Tormentor': { voice: 'machine', beat: 0.54, notes: [0, 7, 3, 13, 7] },
  'The Eyeless': { voice: 'strings', beat: 0.64, notes: [7, 12, 7, 1, 0] },
  Berith: { voice: 'glass', beat: 0.68, notes: [12, 7, 6, 3, 7, 1, 0] },
  'The Podarchs': { voice: 'strings', beat: 0.49, notes: [0, 7, 12, 13, 7] },
  'Mort the Teenage Dirtbag': { voice: 'machine', beat: 0.40, notes: [0, 12, 7, 10, 3, 7] },
  'Billy the Bear': { voice: 'glass', beat: 0.53, notes: [12, 7, 15, 12, 7, 13] },
  Grimlash: { voice: 'metal', beat: 0.59, notes: [0, 3, 1, 0, 7, 6] },
  "The Volk'ar": { voice: 'machine', beat: 0.45, notes: [0, 7, 0, 13, 7, 12, 3] },
};

export function arrangement(killer: string, location: string) {
  const scene = Object.prototype.hasOwnProperty.call(scenes, location) ? scenes[location] : undefined;
  const theme = Object.prototype.hasOwnProperty.call(themes, killer) ? themes[killer] : undefined;
  return {
    scene: scene ?? { title: 'Midnight', texture: 'wind', air: 520, bells: [31, 24, 19, 26] } as Scene,
    theme: theme ?? { voice: 'strings', beat: 0.5, notes: [0, 7, 12, 7] } as Theme,
  };
}
