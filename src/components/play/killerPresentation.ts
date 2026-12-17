import {BERITH,BERITH_POWERS,BERITH_FINALES} from '@/lib/play/berith';
import {berithArt} from './berithArt';
import { isVolkar, VOLKAR_POWERS, VOLKAR_FINALES } from '../../../supabase/functions/_shared/play/volkar';
import {volkarArt} from './volkarArt';
import { DESTINY, DESTINY_POWERS } from '@/lib/play/destiny';
import { destinyArt } from './destinyArt';
import { RAZORFACE, RAZORFACE_POWERS, RAZORFACE_FINALES } from '../../../supabase/functions/_shared/play/razorface';
import { razorfaceArt } from './razorfaceArt';
import { BIRDS, BIRDS_POWERS, BIRDS_FINALES } from '../../../supabase/functions/_shared/play/birds';
import { birdsArt } from './birdsArt';
import { MORT, MORT_FINALE_GUIDANCE, MORT_POWERS, MORT_SUSPECTS } from '../../../supabase/functions/_shared/play/mort';
import { mortPhoto } from './mortArt';
import { PODARCHS, PODARCH_POWERS, PODARCH_FINALES } from '../../../supabase/functions/_shared/play/podarchs';
import { podarchArt } from './podarchArt';
import { RATCHET_LADY, RATCHET_POWERS, RATCHET_FINALES } from '../../../supabase/functions/_shared/play/ratchetLady';
import { ratchetLadyArt } from './ratchetLadyArt';
import {ORGANISM, ORGANISM_FINALES} from "@/lib/play/organism";
import {organismArt} from "./organismArt";
import { SLAYER, SLAYER_POWERS, SLAYER_FINALES } from '@/lib/play/slayer';
import { slayerArt } from './slayerArt';
import { HUNTER, HUNTER_POWERS, HUNTER_FINALES } from '@/lib/play/hunter';
import { hunterArt } from './hunterArt';
import { INTRUDERS, INTRUDER_POWERS, INTRUDER_FINALES } from "@/lib/play/intruders";
import { intruderArt } from "./intruderArt";
import { WOLF, WOLF_POWERS, WOLF_FINALES } from "@/lib/play/bigBadWolf";
import { wolfArt } from "./wolfArt";
import {TORMENTOR_POWERS,TORMENTOR_FINALES} from '@/lib/play/tormentor';
import {tormentorArt} from './tormentorArt';
import { GRIMLASH_POWERS, GRIMLASH_FINALES } from '@/lib/play/grimlash';
import { grimlashArt } from './grimlashArt';
import { EVOMORPH_POWERS, EVOMORPH_FINALES } from '../../../supabase/functions/_shared/play/evomorph';
import { evomorphArt } from './evomorphArt';
import { POLTERGEIST_POWERS, POLTERGEIST_FINALES } from '../../../supabase/functions/_shared/play/poltergeist';
import { poltergeistArt } from './poltergeistArt';
import { modulePhoto } from "./modulePhotos";
import { inkanyambaHero } from "./inkanyambaHeroes";
import { inkanyambaCell } from "./inkanyambaArt";
import {
  INKANYAMBA_POWERS,
  INKANYAMBA_FINALES,
} from "../../../supabase/functions/_shared/play/inkanyamba";
import {
  BILLY_POWERS,
  BILLY_FINALES,
  HANS_POWERS,
  HANS_FINALES,
  GEPPETTO_POWERS,
  GEPPETTO_FINALES,
  FRIGHT_POWERS,
  FRIGHT_FINALES,
} from "@/lib/play/modules";
import type { ModuleArt } from "./ModuleArtwork";
import billyCards from "@/assets/play/consistent/billy-cards.webp";
import hansCards from "@/assets/play/consistent/hans-cards.webp";
import geppettoCards from "@/assets/play/geppetto/cards.webp";
import frightCards from "@/assets/play/fright/cards.webp";

export interface IllustratedKillerCard {
  id: string;
  name: string;
  effect: string;
  epic?: boolean;
  art: ModuleArt;
  heroArt?: ModuleArt;
}
export const atlasCell = (
  src: string,
  index: number,
  width = 1536,
  height = 1536,
  columns = 3,
  rows = 3,
): ModuleArt => ({
  src,
  atlas: {
    width,
    height,
    x: ((index % columns) * width) / columns + 4,
    y: (Math.floor(index / columns) * height) / rows + 4,
    cellWidth: width / columns - 8,
    cellHeight: height / rows - 8,
  },
});
export function illustratedKillerCards(
  killer: string,
  type: "dark-power" | "finale",
): IllustratedKillerCard[] {
  const power = type === "dark-power";
  if(killer===BERITH)return (power?BERITH_POWERS:BERITH_FINALES).map(card=>({...card,epic:'epic' in card && card.epic===true,art:berithArt(card.id,true),heroArt:berithArt(card.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === RAZORFACE) return [...(power ? RAZORFACE_POWERS : RAZORFACE_FINALES)]
    .map(card => ({...card, epic:"epic" in card && card.epic === true, art:razorfaceArt(card.id,true), heroArt:razorfaceArt(card.id)}));
  if (killer === BIRDS) return (power ? BIRDS_POWERS : BIRDS_FINALES).map(card=>({...card,art:birdsArt(card.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  if (isVolkar(killer)) return (power ? VOLKAR_POWERS : VOLKAR_FINALES).map(c=>({...c,art:volkarArt(c.id),heroArt:volkarArt(c.id)}));
  if (killer === DESTINY) return power ? DESTINY_POWERS.map(c=>({...c,art:destinyArt(c.id,true),heroArt:destinyArt(c.id)})) : [];
  if (killer === PODARCHS) return (power ? PODARCH_POWERS : PODARCH_FINALES).map(c => ({...c,art:podarchArt(c.id,true),heroArt:podarchArt(c.id)})).sort((a,b) => a.name.localeCompare(b.name));
  if (killer === MORT) {
    const cards = power ? MORT_POWERS : MORT_SUSPECTS.map(suspect => ({
      id: suspect.id, name: `Mort as ${suspect.name}`, effect: MORT_FINALE_GUIDANCE[suspect.id],
    }));
    return cards.map(card => {
      const art = { src: mortPhoto(power ? card.id : `${card.id}-finale`) };
      return power
        ? { ...card, art: { ...art, fit: "slice" as const, position: "center 68%" }, heroArt: art }
        : { ...card, art };
    })
      .sort((a,b)=>a.name.localeCompare(b.name));
  }
  if (killer === RATCHET_LADY) return [...(power ? RATCHET_POWERS : RATCHET_FINALES)]
    .map(card => ({ ...card, art: ratchetLadyArt(card.id, true), heroArt: ratchetLadyArt(card.id) }))
    .sort((a, b) => a.name.localeCompare(b.name));
  if(killer===ORGANISM) return power?[]:ORGANISM_FINALES.map(card=>({...card,art:organismArt(card.id,true),heroArt:organismArt(card.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === SLAYER) return [...(power ? SLAYER_POWERS : SLAYER_FINALES)]
    .map(card => ({...card, art:slayerArt(card.id,true), heroArt:slayerArt(card.id)})).sort((a,b) => a.name.localeCompare(b.name));
  if(killer===HUNTER)return [...(power?HUNTER_POWERS:HUNTER_FINALES)].map(card=>({...card,art:hunterArt(card.id,true),heroArt:hunterArt(card.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  if (killer===INTRUDERS) return [...(power?INTRUDER_POWERS:INTRUDER_FINALES)]
    .map(card=>({...card,art:intruderArt(card.id,true),heroArt:intruderArt(card.id)}))
    .sort((a,b)=>a.name.localeCompare(b.name));
  if (killer === WOLF) {
    return [...(power ? WOLF_POWERS : WOLF_FINALES)]
      .map(card => ({ ...card, art: wolfArt(card.id, true), heroArt: wolfArt(card.id) }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }
  if(killer==='The Tormentor')return [...(power?TORMENTOR_POWERS:TORMENTOR_FINALES)].map(c=>({...c,epic:'epic'in c&&c.epic===true,art:tormentorArt(c.id,true),heroArt:tormentorArt(c.id)})).sort((a,b)=>a.name.localeCompare(b.name));
  const cards =
    killer === 'Grimlash' ? (power ? GRIMLASH_POWERS : GRIMLASH_FINALES) : killer === 'Evomorph' ? (power ? EVOMORPH_POWERS : EVOMORPH_FINALES) : killer === 'Poltergeist' ? (power ? POLTERGEIST_POWERS : POLTERGEIST_FINALES) : killer === "Inkanyamba"
      ? power
        ? INKANYAMBA_POWERS
        : INKANYAMBA_FINALES
      : killer === "Billy the Bear"
        ? power
          ? BILLY_POWERS.filter((card) => !("health" in card))
          : BILLY_FINALES
        : killer === "Hans"
          ? power
            ? HANS_POWERS
            : HANS_FINALES
          : killer === "Geppetto"
            ? power
              ? GEPPETTO_POWERS
              : GEPPETTO_FINALES
            : killer === "Dr. Fright"
              ? power
                ? FRIGHT_POWERS
                : FRIGHT_FINALES
              : [];
  return cards
    .map((card, index) => ({
      ...card,
      epic:
        ("epic" in card && card.epic === true) ||
        card.effect.startsWith("Epic"),
      heroArt:
        (killer==='Grimlash' ? grimlashArt(card.id) : undefined) ?? (killer==='Evomorph' ? evomorphArt(card.id) : undefined) ?? (killer==='Poltergeist' ? poltergeistArt(card.id) : undefined) ?? modulePhoto(killer, index + (power ? 0 : 4)) ??
        (killer === "Inkanyamba"
          ? inkanyambaHero(index + (power ? 0 : 4))
          : undefined),
      art:
        killer === 'Grimlash' ? grimlashArt(card.id) : killer === "Inkanyamba"
          ? inkanyambaCell(index + (power ? 0 : 4))
          : killer === "Dr. Fright"
            ? atlasCell(frightCards, index + (power ? 0 : 4), 1254, 1254)
            : killer === "Geppetto"
              ? atlasCell(geppettoCards, index + (power ? 0 : 4), 1254, 1254)
              : atlasCell(
                  killer === "Hans" ? hansCards : billyCards,
                  index + (power ? 0 : 4),
                  1254,
                  1254,
                ),
    }))
    .map((card) => ({
      ...card,
      art: killer==='Grimlash'?grimlashArt(card.id,true):card.heroArt ?? { ...card.art, fit: "meet" as const },
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
