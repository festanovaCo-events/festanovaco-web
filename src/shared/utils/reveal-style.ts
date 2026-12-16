import type { CSSProperties } from "react";
import type { RevealStyleOptions } from "@/shared/types/reveal.types";

export function revealStyle({
  delaySeconds,
  durationSeconds,
  distancePx,
  scale,
}: RevealStyleOptions): CSSProperties {
  return {
    "--reveal-delay": `${delaySeconds}s`,
    "--reveal-duration": `${durationSeconds}s`,
    "--reveal-y": `${distancePx}px`,
    "--reveal-scale": scale,
  } as CSSProperties;
}
