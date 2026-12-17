import {ABBEY} from './play/abbeyCatalog.ts';
import { MORT, MORT_MAX_HEALTH } from './play/mort.ts';
import { RATCHET_LADY, RATCHET_HEALTH_STORAGE_MAX } from './play/ratchetLady.ts';
import { BIRDS, birdsReasonMatches, isBirdsReview } from './play/birds.ts';
import { missionByName } from "./play/falconwood.ts";
import { z } from 'https://deno.land/x/zod@v3.22.4/mod.ts';
import { corsHeaders } from './auth.ts';

const MallReviewSchema=z.object({savior:z.enum(['unknown','present','exited','killed']),health:z.number().int().min(0).max(4).nullable(),trust:z.number().int().min(0).max(3).nullable(),exitReward:z.enum(['unlock','three-rewards']).nullable()}).strict().refine(v=>v.savior!=='killed'||v.health===0,{message:'Savior death requires zero Health'}).refine(v=>v.savior!=='present'||v.health!==0,{message:'Present Savior cannot have zero Health'}).refine(v=>v.exitReward===null||v.savior==='exited',{message:'Exit reward requires Savior exit'});
const HunterReviewSchema=z.object({phase:z.enum(['unknown','mark-v','countdown','mark-x']),ally:z.enum(['unknown','unrepaired','alive','destroyed']),allyHealth:z.number().int().min(0).max(99).nullable()}).strict().refine(v=>v.ally!=='alive'||v.phase!=='mark-v'&&v.phase!=='unknown'&&v.allyHealth!==null&&v.allyHealth>0,{message:'Living Ally requires a repaired Mark V'}).refine(v=>v.ally!=='destroyed'||v.allyHealth===0,{message:'Destroyed Ally has zero Health'});
const SlayerReviewSchema = z.object({finalDimension:z.enum(["our","mirror"]).nullable()}).strict();
const TormentorReviewSchema=z.object({loss:z.enum(['unknown','none','trap-terminal','no-escape','endless-traps'])}).strict();
const TormentorOpeningSchema=z.enum(['fresh-v1','legacy-unknown']);
const GrimlashReviewSchema=z.object({loss:z.enum(['none','unknown','skull','telluric'])}).strict();
const BirdsReviewSchema = z.object({
  reason:z.enum(['rescued','abbey-loss','overrun-alive','overrun','died','unrecorded']),
  required:z.union([z.literal(1),z.literal(2),z.literal(3)]).nullable(),
  rescued:z.number().int().min(0).max(3).nullable(),
}).strict().refine(isBirdsReview);
const FalconwoodReviewSchema = z.object({
  mission: z.enum(['father','friend','hunt','lab','code']).optional(),
  complete: z.boolean().nullable(),
  progress: z.string().max(150).optional(),
  friend: z.enum(['in-play','saved','killed','left','prone']).optional(),
  uses: z.number().int().min(0).max(2).optional(),
}).refine(review => (!review.friend || !!review.mission) &&
  (review.friend !== 'prone' || review.mission === 'friend') &&
  (review.uses === undefined || review.mission === 'hunt' || review.mission === 'friend' && review.uses <= 1));
const MissionSchema = z.object({ name: z.string().min(1).max(100), description: z.string().max(1500) });
const KonradReviewSchema = z.object({fate:z.enum(['unknown','survived','airlock-loss','explosion-loss'])}).strict();

// Schema for generate-story endpoint
export const StoryRequestSchema = z.object({
  openingTake: z.number().int().nonnegative().safe().optional(),
  marrekOpening:TormentorOpeningSchema.optional(),
  tormentorOpening:TormentorOpeningSchema.optional(),
  mission: MissionSchema.optional(),
  killer: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(5000).optional(),
    specialRules: z.string().max(3000).optional()
  }),
  location: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(5000).optional(),
    specialRules: z.string().max(3000).optional()
  }),
  finalGirl: z.object({
    name: z.string().min(1).max(100),
    backstory: z.string().max(5000).optional()
  }),
  startingEvent: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(5000).optional()
  }).optional().nullable(),
  startingSetup: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(5000).optional()
  }).optional().nullable()
}).refine(v=>!v.marrekOpening||v.location.name==='Marrek Warehouse',{message:'Warehouse opening provenance belongs to Marrek Warehouse'}).refine(v=>!v.tormentorOpening||v.killer.name==='The Tormentor',{message:'Tormentor opening provenance belongs to The Tormentor'});

// Schema for generate-scene-image endpoint (opening still + closing poster)
export const SceneImageRequestSchema = z.object({
  mallReview:MallReviewSchema.optional(),
  hunterReview:HunterReviewSchema.optional(),
  marrekOpening:TormentorOpeningSchema.optional(),
  tormentorOpening:TormentorOpeningSchema.optional(),
  abbeyLoss:z.enum(['overflow','sins']).optional(),
  birdsReview:BirdsReviewSchema.optional(),
  falconwoodReview:FalconwoodReviewSchema.optional(),
  slayerReview:SlayerReviewSchema.optional(),
  tormentorReview:TormentorReviewSchema.optional(),
  grimlashReview:GrimlashReviewSchema.optional(),
  konradReview: KonradReviewSchema.optional(),
  sceneType: z.enum(['beginning', 'ending']),
  draftPoster: z.boolean().optional(),
  story: z.string().min(50).max(10000),
  killer: z.string().min(1).max(100),
  killerDescription: z.string().max(3000).optional(),
  finalGirl: z.string().min(1).max(100),
  finalGirlDescription: z.string().max(3000).optional(),
  location: z.string().min(1).max(100),
  locationDescription: z.string().max(3000).optional(),
  moduleVisualGuidance: z.string().max(3000).optional(),
  visualBible: z.string().max(1000).optional(),
  outcome: z.enum(['won', 'lost']).optional(),
  introStory: z.string().max(10000).optional(),
  finalGirlHealth: z.number().int().min(0).max(14).optional(),
  killerHealth: z.number().int().min(0).max(RATCHET_HEALTH_STORAGE_MAX).optional(),
  mission: MissionSchema.optional(),
  scenarioRules: z.string().max(6000).optional(),
  // Used to name the stored file, and to clean up the image being replaced.
  gameId: z.string().uuid().optional(),
  referenceImageUrl: z.string().url().max(2000).optional(),
  previousImageUrl: z.string().url().max(2000).optional()
}).refine(v => v.killer === RATCHET_LADY || (v.killerHealth ?? 0) <= (v.killer===MORT?MORT_MAX_HEALTH:20), {message:'Killer Health exceeds the supported range',path:['killerHealth']})
.refine(v=>v.abbeyLoss ? v.sceneType==='ending' && v.location===ABBEY && v.outcome==='lost' && (v.killer!==BIRDS||v.birdsReview?.reason==='abbey-loss') : v.birdsReview?.reason!=='abbey-loss',{message:'Abbey loss must match the location and ending'})
.refine(v => !v.birdsReview || v.killer === BIRDS && v.sceneType === 'ending' && v.outcome !== undefined && birdsReasonMatches(v.outcome, v.birdsReview.reason), {message:'Birds review must match its ending result'})
.refine(v => !v.falconwoodReview || v.location === 'Falconwood' && v.sceneType === 'ending' &&
  (v.outcome !== 'won' || v.falconwoodReview.complete === true) &&
  (!v.mission || missionByName(v.mission.name)?.id === v.falconwoodReview.mission),
  {message:'Falconwood review must match its mission and reviewed outcome'}).refine(v => !v.slayerReview || v.killer === "Slayer" && v.sceneType === "ending", {message:"Slayer review belongs to Slayer ending"}).refine(v=>!v.mallReview||v.location==='Sunnydaze Mall'&&v.sceneType==='ending',{message:'Mall review belongs to its ending'}).refine(v=>v.mallReview?.savior!=='killed'||v.outcome==='lost',{message:'Savior death requires loss'}).refine(v=>!v.hunterReview||v.killer==='The Hunter'&&v.sceneType==='ending',{message:'Hunter review belongs to its ending'}).refine(v => !v.draftPoster || (v.sceneType === 'ending' && Boolean(v.gameId)), { message: 'A draft poster belongs to a game ending', path: ['draftPoster'] }).refine(v=>!v.marrekOpening||v.location==='Marrek Warehouse'&&v.sceneType==='beginning',{message:'Warehouse opening provenance belongs to its opening'}).refine(v=>!v.grimlashReview||v.killer==='Grimlash'&&v.sceneType==='ending',{message:'Madness review belongs to Grimlash ending'}).refine(v=>!v.grimlashReview||!['skull','telluric'].includes(v.grimlashReview.loss)||v.outcome==='lost',{message:'Madness loss requires lost outcome'}).refine(v=>v.killer==='Grimlash'||(v.finalGirlHealth??0)<=10,{message:'Raised Health requires Grimlash'}).refine(value=>!value.konradReview||value.location==='USS Konrad'&&value.sceneType==='ending',{message:'Ship review belongs to USS Konrad ending',path:['konradReview']}).refine(value=>!value.konradReview||!['airlock-loss','explosion-loss'].includes(value.konradReview.fate)||value.outcome==='lost',{message:'Fatal ship ending requires a loss',path:['outcome']}).refine(v=>!v.tormentorOpening||v.killer==='The Tormentor'&&v.sceneType==='beginning',{message:'Tormentor opening provenance belongs to an opening'}).refine(v=>!v.tormentorReview||v.killer==='The Tormentor'&&v.sceneType==='ending',{message:'Tormentor review belongs to its ending'}).refine(v=>!v.tormentorReview||['none','unknown'].includes(v.tormentorReview.loss)||v.outcome==='lost',{message:'Tormentor loss requires a lost result'});

// Schema for generate-visual-bible endpoint
export const VisualBibleRequestSchema = z.object({
  marrekOpening:TormentorOpeningSchema.optional(),
  tormentorOpening:TormentorOpeningSchema.optional(),
  killerDescription: z.string().max(3000).optional(),
  finalGirlDescription: z.string().max(3000).optional(),
  moduleVisualGuidance: z.string().max(3000).optional(),
  killer: z.string().min(1).max(100),
  finalGirl: z.string().min(1).max(100),
  location: z.string().min(1).max(100),
  locationDescription: z.string().max(3000).optional()
}).refine(v=>!v.marrekOpening||v.location==='Marrek Warehouse',{message:'Warehouse opening provenance belongs to Marrek Warehouse'}).refine(v=>!v.tormentorOpening||v.killer==='The Tormentor',{message:'Tormentor opening provenance belongs to The Tormentor'});

// Schema for narrate-story endpoint
export const NarrationRequestSchema = z.object({
  stream: z.boolean().optional(),
  text: z.string().min(10).max(10000),
  // Which moment is being read, so the narrator can be cast to match it.
  // Optional: an omitted kind reads as the opening, which is the old behaviour.
  kind: z.enum(['intro', 'ending', 'death']).optional(),
  outcome: z.enum(['won', 'lost']).optional(),
  filmId: z.string().max(100).optional(),
  deathSceneId:z.string().uuid().optional()
}).refine(value=>value.kind!=='death'||Boolean(value.deathSceneId),{message:'Death narration requires a saved scene',path:['deathSceneId']});

// Schema for generate-ending endpoint
export const EndingRequestSchema = z.object({
  mallReview:MallReviewSchema.optional(),
  hunterReview:HunterReviewSchema.optional(),
  endingStreamVersion: z.literal(1).optional(),
  abbeyLoss:z.enum(['overflow','sins']).optional(),
  birdsReview:BirdsReviewSchema.optional(),
  falconwoodReview:FalconwoodReviewSchema.optional(),
  slayerReview:SlayerReviewSchema.optional(),
  tormentorReview:TormentorReviewSchema.optional(),
  grimlashReview:GrimlashReviewSchema.optional(),
  mission: MissionSchema.optional(),
  // Required fields
  introStory: z.string().min(50).max(10000),
  outcome: z.enum(['won', 'lost']),
  killer: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(3000).optional(),
    specialRules: z.string().max(3000).optional()
  }),
  location: z.object({
    name: z.string().min(1).max(100),
    description: z.string().max(3000).optional(),
    specialRules: z.string().max(3000).optional()
  }),
  finalGirl: z.object({
    name: z.string().min(1).max(100),
    backstory: z.string().max(3000).optional()
  }),
  // Optional game stats
  finalHorrorLevel: z.number().int().min(0).max(7).optional(),
  weaponUsed: z.string().max(100).optional(),
  finalGirlHealth: z.number().int().min(0).max(14).optional(),  // Photographed cards span 4–7; buffer for explicit observations
  killerHealth: z.number().int().min(0).max(RATCHET_HEALTH_STORAGE_MAX).optional(),
  finalGirlMaxHealth: z.number().int().min(1).max(14).optional(),  // Session-specific; photographed cards span 4–7
  victimsSaved: z.number().int().min(0).max(999).optional(),
  victimsKilled: z.number().int().min(0).max(999).optional(),
  endingSubLocation: z.string().max(200).optional(),
  gameHighlights: z.string().max(2000).optional(),
  playerHighlight: z.string().max(2000).optional(),
  roundsPlayed:z.number().int().min(1).max(999).optional(),
  playSummary:z.string().max(1800).optional(),
  konradReview:KonradReviewSchema.optional(),
  poltergeistReview:z.object({carolynRescued:z.literal(true).nullable(),floppyAtEscape:z.literal(true).nullable(),epicRequired:z.boolean().nullable(),escapeRoute:z.enum(['exit','helicopter']).nullable().optional()}).strict().optional()
}).refine(v => v.killer.name === RATCHET_LADY || (v.killerHealth ?? 0) <= (v.killer.name===MORT?MORT_MAX_HEALTH:20), {message:'Killer Health exceeds the supported range',path:['killerHealth']})
.refine(v=>v.abbeyLoss ? v.location.name===ABBEY && v.outcome==='lost' && (v.killer.name!==BIRDS||v.birdsReview?.reason==='abbey-loss') : v.birdsReview?.reason!=='abbey-loss',{message:'Abbey loss must match the location and ending'})
.refine(v => !v.birdsReview || v.killer.name === BIRDS && birdsReasonMatches(v.outcome, v.birdsReview.reason), {message:'Birds review must match its ending result'})
.refine(v => !v.falconwoodReview || v.location.name === 'Falconwood' &&
  (v.outcome !== 'won' || v.falconwoodReview.complete === true) &&
  (!v.mission || missionByName(v.mission.name)?.id === v.falconwoodReview.mission),
  {message:'Falconwood review must match its mission and reviewed outcome'}).refine(v => !v.slayerReview || v.killer.name === 'Slayer' , {message:'Slayer review belongs to Slayer ending'}).refine(v=>!v.mallReview||v.location.name==='Sunnydaze Mall',{message:'Mall review belongs to Sunnydaze Mall'}).refine(v=>v.mallReview?.savior!=='killed'||v.outcome==='lost',{message:'Savior death requires loss'}).refine(v=>!v.hunterReview||v.killer.name==='The Hunter',{message:'Hunter review belongs to The Hunter'}).refine(v=>!v.grimlashReview||v.killer.name==='Grimlash',{message:'Madness review belongs to Grimlash'}).refine(v=>!v.grimlashReview||!['skull','telluric'].includes(v.grimlashReview.loss)||v.outcome==='lost',{message:'Madness loss requires lost outcome'}).refine(v=>v.killer.name==='Grimlash'||(v.finalGirlHealth??0)<=10&&(v.finalGirlMaxHealth??0)<=10,{message:'Raised Health requires Grimlash'}).refine(value=>!value.konradReview||value.location.name==='USS Konrad',{message:'Ship review belongs to USS Konrad',path:['konradReview']}).refine(value=>!value.konradReview||!['airlock-loss','explosion-loss'].includes(value.konradReview.fate)||value.outcome==='lost',{message:'Fatal ship ending requires a loss',path:['outcome']}).refine(value=>value.poltergeistReview?.escapeRoute!=='helicopter'||value.location.name==='Creech Manor',{message:'Helicopter rescue route belongs to Creech Manor',path:['poltergeistReview','escapeRoute']}).refine(value=>!value.poltergeistReview||value.killer.name==='Poltergeist',{message:'Rescue review belongs to Poltergeist',path:['poltergeistReview']}).refine(v=>!v.tormentorReview||v.killer.name==='The Tormentor',{message:'Tormentor review belongs to The Tormentor'}).refine(v=>!v.tormentorReview||['none','unknown'].includes(v.tormentorReview.loss)||v.outcome==='lost',{message:'Tormentor loss requires a lost result'});

export type StoryRequest = z.infer<typeof StoryRequestSchema>;
export type SceneImageRequest = z.infer<typeof SceneImageRequestSchema>;
export type VisualBibleRequest = z.infer<typeof VisualBibleRequestSchema>;
export type NarrationRequest = z.infer<typeof NarrationRequestSchema>;
export type EndingRequest = z.infer<typeof EndingRequestSchema>;

export function validateRequest<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
  responseCors: HeadersInit = corsHeaders
): { success: true; data: T } | { success: false; error: Response } {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated };
  } catch (err) {
    if (err instanceof z.ZodError) {
      console.error('Validation error:', err.errors);
      return {
        success: false,
        error: new Response(
          JSON.stringify({ error: 'Invalid request format' }),
          { status: 400, headers: { ...responseCors, 'Content-Type': 'application/json' } }
        )
      };
    }
    return {
      success: false,
      error: new Response(
        JSON.stringify({ error: 'Invalid request' }),
        { status: 400, headers: { ...responseCors, 'Content-Type': 'application/json' } }
      )
    };
  }
}


export const DeathRequestSchema=z.object({sessionId:z.string().uuid(),eventId:z.string().uuid(),take:z.number().int().min(0).max(2).default(0),narrativeProfile:z.literal("fright-private-nightmares-v1").optional()}).strict();
