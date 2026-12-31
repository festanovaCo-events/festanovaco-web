import Image from "next/image";
import Link from "next/link";
import { HERO_COPY } from "@/features/home/data/hero-copy";
import type { HeroCardProps } from "@/features/home/types/hero.types";

export function HeroCard({ cat }: HeroCardProps) {
  return (
    <Link
      href={cat.href}
      className="group flex h-full w-full flex-row overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[var(--shadow-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 sm:flex-col"
    >
      <div className="relative aspect-square w-2/5 shrink-0 overflow-hidden sm:aspect-4/3 sm:w-full">
        <Image
          src={cat.photoSrc}
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 640px) 40vw, (max-width: 1152px) 33vw, 360px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col items-center justify-center p-4 text-center sm:p-5">
        <h2 className="font-serif-luxury text-2xl font-medium tracking-wide text-ink lg:text-3xl">
          {cat.title}
        </h2>

        <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-brand-mid transition-colors group-hover:text-brand-deep sm:text-base">
          {HERO_COPY.collectionCta}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          >
            &rarr;
          </span>
        </span>
      </div>
    </Link>
  );
}
