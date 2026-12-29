import Link from "next/link";
import { ROUTES } from "@/shared/config/routes";
import { BIRTHDAY_HERO_COPY } from "../data/birthday-hero-copy";

export function BirthdayHero() {
  return (
    <section className="relative w-full pt-12 pb-14 sm:pt-16 sm:pb-20 px-4 sm:px-6 text-center">
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <Link
          href={ROUTES.home}
          className="mb-4 text-xs font-medium text-subtle hover:text-brand transition-colors"
        >
          {BIRTHDAY_HERO_COPY.backLabel}
        </Link>

        <h1 className="font-serif-luxury text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-ink leading-[1.14]">
          {BIRTHDAY_HERO_COPY.titleLead} <br className="hidden xs:inline" />
          <span className="italic font-normal text-brand">
            {BIRTHDAY_HERO_COPY.titleAccent}
          </span>
        </h1>

        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-muted font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
          {BIRTHDAY_HERO_COPY.description}
        </p>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-3 opacity-70">
          <div className="ornament-rule ornament-rule-right h-px w-16" />
          <div className="ornament-gem w-1.5 h-1.5 rotate-45 border" />
          <div className="ornament-rule ornament-rule-left h-px w-16" />
        </div>
      </div>
    </section>
  );
}
