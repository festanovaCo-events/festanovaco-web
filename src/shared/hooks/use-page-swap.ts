"use client";

import { useEffect, useState } from "react";
import { PAGE_SWAP_MS } from "@/shared/constants/reveal";

export function usePageSwap(page: number) {
  const [displayedPage, setDisplayedPage] = useState(page);
  const isLeaving = page !== displayedPage;

  useEffect(() => {
    if (page === displayedPage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = window.setTimeout(
      () => setDisplayedPage(page),
      reduceMotion ? 0 : PAGE_SWAP_MS,
    );

    return () => window.clearTimeout(timeout);
  }, [displayedPage, page]);

  return { displayedPage, isLeaving };
}
