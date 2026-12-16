import type { RevealPreset } from "@/shared/types/reveal.types";

export const REVEAL_INTRO = {
  durationSeconds: 0.6,
  distancePx: 20,
  rootMargin: "-60px",
} as const satisfies RevealPreset;

export const REVEAL_LIST_ITEM = {
  durationSeconds: 0.5,
  distancePx: 28,
  rootMargin: "-40px",
} as const satisfies RevealPreset;

export const REVEAL_FAQ_ITEM = {
  durationSeconds: 0.45,
  distancePx: 18,
  rootMargin: "-30px",
} as const satisfies RevealPreset;

export const REVEAL_CARD = {
  durationSeconds: 0.45,
  distancePx: 24,
  scale: 0.98,
  rootMargin: "-40px",
} as const satisfies RevealPreset;

export const REVEAL_PANEL = {
  durationSeconds: 0.65,
  distancePx: 30,
  scale: 0.98,
  rootMargin: "-60px",
} as const satisfies RevealPreset;

export const REVEAL_DETAIL_CARD = {
  durationSeconds: 0.5,
  distancePx: 24,
  rootMargin: "-40px",
} as const satisfies RevealPreset;

export const REVEAL_MODULE = {
  durationSeconds: 0.45,
  distancePx: 24,
  rootMargin: "-30px",
} as const satisfies RevealPreset;

export const REVEAL_NOTE = {
  durationSeconds: 0.6,
  distancePx: 28,
  rootMargin: "-50px",
} as const satisfies RevealPreset;

export const REVEAL_FADE = {
  durationSeconds: 0.5,
  distancePx: 0,
  delaySeconds: 0.2,
  rootMargin: "0px",
} as const satisfies RevealPreset;

export const REVEAL_SCALE_REST = 1;
export const MILLISECONDS_PER_SECOND = 1000;
export const PAGE_SWAP_MS = 400;

export const PRESSABLE_CLASS_NAME = "pressable";
export const HOVER_LIFT_CLASS_NAME = "hover-lift";
export const CATALOG_SWAP_CLASS_NAME = "catalog-swap";
export const CATALOG_SWAP_LEAVING_CLASS_NAME = "is-leaving";
