import type { ReactNode } from "react";

export type RevealTag = "div" | "li" | "article";

export type RevealPreset = {
  durationSeconds: number;
  distancePx: number;
  rootMargin: string;
  scale?: number;
  delaySeconds?: number;
};

export type RevealProps = {
  as?: RevealTag;
  className?: string;
  children: ReactNode;
  preset: RevealPreset;
  delaySeconds?: number;
};

export type RevealStyleOptions = {
  delaySeconds: number;
  durationSeconds: number;
  distancePx: number;
  scale: number;
};
