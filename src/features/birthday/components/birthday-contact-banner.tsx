import { birthdayContactPanel } from "@/features/birthday/data/birthday-contact";
import { SECTION_IDS } from "@/shared/config/routes";
import { ContactPanel } from "@/shared/ui/contact-panel";

export function BirthdayContactBanner() {
  return (
    <section
      id={SECTION_IDS.birthdayCustom}
      className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 pb-20 pt-10 text-foreground scroll-mt-20"
    >
      <ContactPanel {...birthdayContactPanel} />
    </section>
  );
}
