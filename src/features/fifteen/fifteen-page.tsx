import { getFifteenDemoHrefs } from "@/shared/config/env";
import { getFifteenTemplates } from "./data/fifteen-templates-data";
import { FifteenHero } from "./components/fifteen-hero";
import { FifteenFeaturesIncluded } from "./components/fifteen-features-included";
import { FifteenTemplatesGrid } from "./components/fifteen-templates-grid";
import { FifteenContactBanner } from "./components/fifteen-contact-banner";
import type { FifteenPageProps } from "./types/fifteen-page.types";

export function FifteenPage({ demoToken }: FifteenPageProps) {
  const templates = getFifteenTemplates(getFifteenDemoHrefs(demoToken));

  return (
    <div className="w-full flex flex-col min-h-screen">
      <FifteenHero />
      <FifteenFeaturesIncluded />
      <FifteenTemplatesGrid templates={templates} />
      <FifteenContactBanner />
    </div>
  );
}
