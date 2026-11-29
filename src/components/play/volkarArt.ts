import type { ModuleArt } from "./ModuleArtwork";
import dakotaUltimate from "@/assets/characters/dakota-ultimate.png";
import aloisUltimate from "@/assets/characters/alois-ultimate.png";

const photos = import.meta.glob<string>(
  "../../assets/play/photos/volkar/*.webp",
  { eager: true, query: "?url", import: "default" },
);

const focalPositions: Record<string, string> = {
  ambush: "48% 10%",
  banner: "50% 4%",
  blades: "63% 43%",
  chameleon: "55% 25%",
  collector: "53% 60%",
  concealed: "50% 4%",
  evasion: "46% 30%",
  guerilla: "76% 63%",
  hit: "46% 3%",
  merciless: "56% 20%",
  rampage: "51% 4%",
  regenerative: "58% 57%",
  "self-destruct": "53% 55%",
  shield: "55% 29%",
  stress: "48% 45%",
  visible: "50% 4%",
};

export function volkarArt(id: string): ModuleArt {
  return {
    src: photos["../../assets/play/photos/volkar/" + id + ".webp"],
    fit: "slice",
    position: focalPositions[id],
  };
}
export function huntArt(state: unknown) {
  return volkarArt(typeof state === "string" ? state : "banner");
}
/** Wide controls use the environmental take. Health keeps its closer portrait. */
export function huntPanorama(state: unknown) {
  const scene = state === "concealed" || state === "hit" || state === "ambush" ? state : "visible";
  return { ...volkarArt("hunt-" + scene), position: "50% 25%" };
}
export function ultimatePortrait(name: string, photographic: boolean) {
  if (name !== "Dakota" && name !== "Alois") return undefined;
  return photographic
    ? volkarArt(name.toLowerCase() + "-ultimate").src
    : name === "Dakota"
      ? dakotaUltimate
      : aloisUltimate;
}
