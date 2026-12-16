import { SECTION_IDS } from "@/shared/config/routes";
import { REVEAL_INTRO, REVEAL_LIST_ITEM } from "@/shared/constants/reveal";
import { Reveal } from "@/shared/ui/reveal";
import { FEATURE_REVEAL_DELAY_SECONDS } from "../constants/catalog";
import {
  fifteenFeatures,
  fifteenFeaturesIntro,
} from "../data/fifteen-features-data";

export function FifteenFeaturesIncluded() {
  return (
    <section
      id={SECTION_IDS.fifteenFeatures}
      className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-t border-line scroll-mt-20"
    >
      <Reveal
        preset={REVEAL_INTRO}
        className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
      >
        <span className="text-[11px] font-serif-luxury uppercase tracking-[0.2em] text-brand border border-badge-line px-3.5 py-1 rounded-full bg-badge shadow-[var(--shadow-badge)]">
          {fifteenFeaturesIntro.badge}
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-ink mt-4">
          {fifteenFeaturesIntro.title}
        </h2>
        <p className="text-sm sm:text-base text-muted font-light mt-3">
          {fifteenFeaturesIntro.description}
        </p>
      </Reveal>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 sm:gap-y-12">
        {fifteenFeatures.map((feature, index) => (
          <Reveal
            as="li"
            key={feature.title}
            preset={REVEAL_LIST_ITEM}
            delaySeconds={index * FEATURE_REVEAL_DELAY_SECONDS}
            className="flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 flex items-center justify-center text-brand">
                {feature.icon}
              </div>
              <span className="text-[10px] font-medium uppercase tracking-wider text-muted">
                {feature.badge}
              </span>
            </div>

            <h3 className="font-serif-luxury text-lg sm:text-xl font-medium text-ink mb-2">
              {feature.title}
            </h3>
            <p className="text-xs sm:text-sm text-muted font-light leading-relaxed">
              {feature.description}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
