import Link from "next/link";
import { HERO_COPY } from "@/features/home/data/hero-copy";
import type { HeroCardProps } from "@/features/home/types/hero.types";

export function HeroCard({ cat }: HeroCardProps) {
  return (
    <Link
      href={cat.href}
      className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 rounded-3xl"
    >
      <div className="relative flex h-full min-h-60 w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-3xl border border-line-strong bg-surface p-4 shadow-[var(--shadow-card)] sm:min-h-64 sm:gap-2.5 sm:p-5">
        <div className="relative z-10 flex h-14 w-full items-center justify-center sm:h-16">
          {cat.iconNode}
        </div>

        <div className="relative z-10 flex w-full flex-col items-center text-center">
          <h2 className="font-serif-luxury text-base xs:text-lg sm:text-xl font-medium tracking-wide text-ink drop-shadow-sm">
            {cat.title}
          </h2>
          <p className="mt-0.5 text-[10px] xs:text-[11px] sm:mt-1 sm:text-xs text-muted font-light tracking-normal line-clamp-1">
            {cat.subtitle}
          </p>

          <span className="group/cta mt-2 inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium text-brand-mid transition-colors hover:text-brand-deep sm:mt-2.5 sm:text-xs">
            {HERO_COPY.collectionCta}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover/cta:translate-x-0.5"
            >
              &rarr;
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
