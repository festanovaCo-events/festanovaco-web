"use client";

import { useCallback, useEffect, useState } from "react";
import { MILLISECONDS_PER_SECOND, REVEAL_SCALE_REST } from "@/shared/constants/reveal";
import type { RevealProps } from "@/shared/types/reveal.types";
import { revealStyle } from "@/shared/utils/reveal-style";

export function Reveal({
  as = "div",
  className = "",
  children,
  preset,
  delaySeconds,
}: RevealProps) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [settled, setSettled] = useState(false);
  const delay = delaySeconds ?? preset.delaySeconds ?? 0;
  const scale = preset.scale ?? REVEAL_SCALE_REST;

  const assignNode = useCallback((element: HTMLElement | null) => {
    setNode(element);
  }, []);

  useEffect(() => {
    if (!node || revealed) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { rootMargin: preset.rootMargin },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, preset.rootMargin, revealed]);

  useEffect(() => {
    if (!revealed) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(
      () => setSettled(true),
      reduceMotion ? 0 : (delay + preset.durationSeconds) * MILLISECONDS_PER_SECOND,
    );
    return () => window.clearTimeout(timeout);
  }, [delay, preset.durationSeconds, revealed]);

  const stateClass = `${revealed ? " is-revealed" : ""}${settled ? " is-settled" : ""}`;
  const extraClass = className ? ` ${className}` : "";
  const shared = {
    className: `reveal${stateClass}${extraClass}`,
    style: revealStyle({
      delaySeconds: delay,
      durationSeconds: preset.durationSeconds,
      distancePx: preset.distancePx,
      scale,
    }),
    children,
  };

  switch (as) {
    case "div":
      return <div ref={assignNode} {...shared} />;
    case "li":
      return <li ref={assignNode} {...shared} />;
    case "article":
      return <article ref={assignNode} {...shared} />;
    default: {
      const unknownTag: never = as;
      return unknownTag;
    }
  }
}
