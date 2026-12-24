import { getBirthdayDemoHrefs } from "@/shared/config/env";
import { getBirthdayTemplates } from "./data/birthday-templates-data";
import { BirthdayHero } from "./components/birthday-hero";
import { BirthdayFeaturesIncluded } from "./components/birthday-features-included";
import { BirthdayTemplatesGrid } from "./components/birthday-templates-grid";
import { BirthdayContactBanner } from "./components/birthday-contact-banner";
import type { BirthdayPageProps } from "./types/birthday-page.types";

export function BirthdayPage({ demoToken }: BirthdayPageProps) {
  const templates = getBirthdayTemplates(getBirthdayDemoHrefs(demoToken));

  return (
    <div className="w-full flex flex-col min-h-screen">
      <BirthdayHero />
      <BirthdayFeaturesIncluded />
      <BirthdayTemplatesGrid templates={templates} />
      <BirthdayContactBanner />
    </div>
  );
}
