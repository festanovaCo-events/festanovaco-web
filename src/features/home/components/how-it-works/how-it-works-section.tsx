import { STEP_REVEAL_DELAY_SECONDS } from "@/features/home/constants/reveal";
import {
  howItWorksIntro,
  howItWorksSteps,
} from "@/features/home/data/how-it-works-data";
import { SECTION_IDS } from "@/shared/config/routes";
import { REVEAL_CARD, REVEAL_INTRO } from "@/shared/constants/reveal";
import { Reveal } from "@/shared/ui/reveal";

export function HowItWorksSection() {
  return (
    <section
      id={SECTION_IDS.howItWorks}
      className="relative z-10 w-full py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto text-foreground scroll-mt-20"
    >
      <Reveal
        preset={REVEAL_INTRO}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-ink">
          {howItWorksIntro.title}
        </h2>
        <p className="text-sm sm:text-base text-muted font-light mt-3">
          {howItWorksIntro.description}
        </p>
      </Reveal>

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {howItWorksSteps.map((step, index) => (
          <Reveal
            as="li"
            key={step.number}
            preset={REVEAL_CARD}
            delaySeconds={index * STEP_REVEAL_DELAY_SECONDS}
            className="relative flex flex-col p-5 sm:p-6 rounded-3xl border border-line-strong bg-surface shadow-[var(--shadow-card)]"
          >
            <span className="font-serif-luxury text-3xl sm:text-4xl font-normal text-brand/80 mb-4">
              {step.number}
            </span>

            <h3 className="text-lg sm:text-xl font-serif-luxury font-medium text-ink">
              {step.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-light mt-2.5">
              {step.description}
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
