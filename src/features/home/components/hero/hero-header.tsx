import { HERO_COPY } from "@/features/home/data/hero-copy";

export function HeroHeader() {
  return (
    <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center px-4 text-center">
      <h1 className="font-serif-luxury text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-ink leading-[1.12]">
        {HERO_COPY.titleLead} <br />
        <span className="italic font-normal text-brand">
          {HERO_COPY.titleAccent}
        </span>
      </h1>

      <p className="mt-3.5 sm:mt-4 text-sm sm:text-base md:text-lg text-muted font-light tracking-wide max-w-xl mx-auto leading-relaxed">
        {HERO_COPY.description}
      </p>

      <div className="mt-6 sm:mt-8 flex items-center justify-center gap-3 opacity-70">
        <div className="ornament-rule ornament-rule-right h-px w-12 sm:w-16" />
        <div className="ornament-gem w-1.5 h-1.5 rotate-45 border" />
        <div className="ornament-rule ornament-rule-left h-px w-12 sm:w-16" />
      </div>
    </div>
  );
}
