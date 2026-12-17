import { BIRDS_GUIDANCE } from '../../supabase/functions/_shared/play/birds';
import { SLAYER_RULE_GUIDANCE } from "@/lib/play/slayer";
import { INTRUDER_PROMPT_CONTEXT } from "./rules/intruderRules";
/**
 * Special gameplay rules for each killer in Final Girl.
 * These are passed to the AI so generated stories respect actual game mechanics.
 */

export interface KillerSpecialRules {
  /** Short narrative note for the AI (1–3 sentences). */
  narrativeNote: string;
  /** True for vignette killers — no physical body to fight or kill. */
  isVignette?: boolean;
  /** True if this killer cannot be killed (e.g. Poltergeist). */
  unkillable?: boolean;
  /** Unique win condition text if different from "defeat the killer". */
  winCondition?: string;
  /** Unique loss condition text if different from "final girl is caught". */
  lossCondition?: string;
}

export const KILLER_SPECIAL_RULES: Record<string, KillerSpecialRules> = {
  // ── Season 1 ─────────────────────────────────────────────────────────────

  'Hans': {
    narrativeNote: 'A methodical butcher with a metal pig mask and a heavy sledgehammer. He overwhelms with brute force and terrible patience. Respect recorded Dark Powers, Minor Dark Powers and the Finale; do not infer supernatural abilities or resurrection from a card name.',
  },

  'Poltergeist': {
    narrativeNote:
      'A malevolent spirit that cannot be wounded, driven off, or killed by the Final Girl. The only path to safety is finding Carolyn and escaping with her; the Forgetting Something? Epic Dark Power also requires her pink stuffed rabbit, Mr. Floppy. Do NOT write scenes where the Final Girl defeats or destroys the Poltergeist through combat.',
    unkillable: true,
    winCondition: 'Find Carolyn and escape with her. If Forgetting Something? is revealed, also escape with Mr. Floppy, her pink stuffed rabbit. Do not claim this destroys the spirit or ends the haunting. Defeating the Poltergeist in combat is not possible.',
  },

  'Inkanyamba': {
    narrativeNote:
      'A masked human-shaped avenger wielding paired curved weapons. Killer Wrath ranges from 1 to 10 and is separate from Bloodlust and any location Wrath. Use the selected location and only recorded outcomes; do not invent weather-controlled movement, a serpent body, or extra casualties.',
  },

  'Geppetto': {
    narrativeNote:
      'A theatrical puppeteer whose humanlike marionette Minions follow their recorded Ready, on-board and Exhausted states. Use the selected location. Do not invent teleportation or apply unrevealed powers or Finales.',
  },

  'Dr. Fright': {
    narrativeNote: 'A supernatural Dream Doctor who stalks people in their sleep; injuries in his nightmares can carry into waking life. Respect the reported awake/asleep state and Boiler Room rules. Never portray him as a mundane farm killer.',
  },

  // ── Season 1 Vignettes ────────────────────────────────────────────────────

  'Birds': {
    narrativeNote: BIRDS_GUIDANCE,
    isVignette: true,
    winCondition: 'Save all required vignette Special Victims.',
    lossCondition: 'The Final Girl dies or every board space reaches three Birds.',
  },

  // ── Season 2 ─────────────────────────────────────────────────────────────

  'Evomorph': {
    narrativeNote:
      'An alien predator with Hatchling, Youngling and Adult stages. Evolution follows printed Bloodlust Evolve effects, not every casualty. Hatchling is slow but extremely deadly; only its own Victim kills increase Bloodlust, while other increases become Time. Youngling Vanishes; Adult evolution recovers Health to 10 and reveals Dark Power. Preserve the reported stage, vanished presence and selected Location; do not infer kills or evolution from a card name.',
  },

  'The Organism': {
    narrativeNote: 'The threat starts hidden among Exposed Victims. Testing can clear a person or reveal a separate mutation. Respect the reported forms and selected location. A reveal does not establish a casualty or attack.',
    lossCondition: 'Record the physical outcome. The Final Girl can be killed or assimilated under the active Finale’s conditions.',
    winCondition: 'Resolve the Exposed Victims and defeat all Mutated Organisms.',
  },

  'Ratchet Lady': {
    narrativeNote: 'The Ratchet Lady can recover above her starting Health. Her Maniacs are Minions. Preserve the selected location and describe conversions, rescues, healing, and deaths only when supported by the observed events.',
  },

  'Big Bad Wolf': {
    narrativeNote:
      'A massive arrow-studded gray wolf whose patience gives way to attack. Use the selected location and observed events. A reveal or mode alone establishes no injury, attack or casualty.',
  },

  'The Intruders': { narrativeNote: INTRUDER_PROMPT_CONTEXT.narrativeGuidance },

  // ── Season 2 Vignette ────────────────────────────────────────────────────

  'Zombies': {
    narrativeNote:
      'A vignette killer — an undead horde, not a single attacker. The threat is overwhelming numbers and the horror of the familiar-turned-monstrous. No single zombie can be "the killer" — survival is about outlasting or escaping the horde.',
    isVignette: true,
    winCondition: 'Survive long enough to escape or hold off the horde. No single kill ends the threat.',
  },

  // ── Season 3 ─────────────────────────────────────────────────────────────

  Slayer: {narrativeNote: SLAYER_RULE_GUIDANCE},

  'The Hunter': {
    narrativeNote:
      'The Hunter begins as Mark V, a red-hooded, blue-jacketed cybernetic assassin. Its three initial cybernetic parts are damaged and removed instead of ordinary Health. When shut down it leaves recoverable parts and a two-token countdown before the female android Mark X arrives. Mark V can be repaired as an Ally; if that Ally is permanently destroyed it cannot be repaired again. Mark X has the 15-Health track. Keep the two models, their identities, reveal paths, recorded damage and fates distinct. Never invent an arrival, part recovery, repair, attack, or injury.',
  },

  Razorface: { narrativeNote: 'Razorface brings the Affliction deck to the chosen Location. A purge is a confirmed tabletop action. His Final Health token stays hidden while Afflictions remain. A required draw from the exhausted deck can cause a loss without establishing the Final Girl’s fate. Use recorded facts only.' },

  'The Tormentor': {narrativeNote:'The Tormentor begins off-board and remains unseen until Finale; she arrives at the beginning of the next Killer phase. Separate Victim and Final Girl Death Traps drive the pressure. Trapped subjects normally cannot be targeted unless the printed Finale says otherwise. Keep the selected location; only explicit recorded trap effects and outcomes happened.'},


  'The Eyeless': {
    narrativeNote:
      'Completely blind — hunts entirely by sound. Any noise (from items, running, failed actions) immediately draws the Eyeless to the Final Girl\'s position. Silence is the primary survival mechanic. Do NOT describe scenes where the Final Girl is seen by the Eyeless.',
    winCondition: 'Defeat the Eyeless while staying silent. Noise = death.',
    lossCondition: 'Caught by the Eyeless, typically drawn in by unavoidable noise at a critical moment.',
  },

  // ── Season 3 Vignette ────────────────────────────────────────────────────

  "The Volk'ar": {
    narrativeNote: 'A four-armed extraterrestrial hunter uses a refractive cloak to track prey. Her physical Path determines where she appears. Use the current location and only recorded observations.',
    winCondition: 'Defeat the hunter. During Self-Destruct, also be on an Exit before the last Countdown token is removed.',
  },
  Berith: {
    narrativeNote: 'Berith possesses a nun named Ursula. Her combat revival and her restoration after expulsion are separate events.',
    winCondition: 'Defeat possessed Ursula and reveal at least one Health result on the Divine Blessings sheet.',
  },
  'The Podarchs': {
    isVignette: true, narrativeNote: 'An invasion of alien plants replacing people who keep their faces and memories. The Assimilated seek to replace Victims even after they turn Hostile toward the Final Girl. Assimilation is not a death.',
    winCondition: 'Clear the invasion before the Finale or fulfill the selected Finale objective. Use the reported outcome.',
  },
  'Destiny': {
    narrativeNote:
      'A vignette killer — not a physical being but the force of fate itself. Deaths happen through accidents, coincidences, and an uncanny chain of bad luck. There is no killer to fight, only a pattern of doom to unravel or escape.',
    isVignette: true,
    winCondition: 'After the last Terror, survive the occupied Consequences in order. Check any separate Location objective.',
    lossCondition: 'The Final Girl dies before or during the Destiny phase, or fails a required Location objective.',
  },

  // ── Season 4 ─────────────────────────────────────────────────────────────

  'Billy the Bear': {
    narrativeNote: 'An animatronic bear supported by separate Buddy Minions. A Buddy sharing his space prevents attacks on Billy. Active Power Sources allow the battery-heart effect to restore 1 Health; this is not passive healing. Turning off every source does not itself win the game. Use the reported Finale and Buddy state, and keep the selected Location even when it is not Buddyland.',
    winCondition: 'Defeat Billy under the revealed Finale rules. With Power Surge, both Billy and Boris must be defeated.',
  },

  'Grimlash': {
    narrativeNote:
      'An ancient harvest entity with a charred burning gourd crown, root-like tendrils and ragged dark clothing. Use the selected Location. Harvest Madness has exact positions and Level 0–3; reaching the skull is immediate loss. Kept abilities persist at or above their level; never infer card effects, Children, casualties or death from decorative imagery.',
    lossCondition:'Harvest Madness reaches the skull beyond Level 3, or the explicitly recorded Telluric Visions loss condition occurs. A game loss does not itself prove zero Health or a physical death.',
  },
  'Mort the Teenage Dirtbag': {
    narrativeNote:
      'Mort is disguised as one of ten suspects. Gather clues and confirm the disguise to replace the Basic Finale with the matching suspect’s Finale.',
  },
};

/**
 * Get the special rules for a killer by name.
 * Returns undefined if the killer has no specific rules on record.
 */
export function getKillerSpecialRules(name: string): KillerSpecialRules | undefined {
  return KILLER_SPECIAL_RULES[name];
}


/** Carry unique objectives into every story and image, not just the biography. */
export function getKillerNarrativeRules(name: string): string | undefined {
  const rules = getKillerSpecialRules(name);
  return rules ? [rules.narrativeNote, rules.winCondition && `Victory objective: ${rules.winCondition}`, rules.lossCondition && `Loss condition: ${rules.lossCondition}`].filter(Boolean).join('\n') : undefined;
}
