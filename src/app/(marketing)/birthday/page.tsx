import type { Metadata } from "next";

import { BirthdayPage } from "@/features/birthday/birthday-page";
import { getBirthdayDemoToken } from "@/shared/config/env";

export const metadata: Metadata = {
  title: "Cumpleaños",
  description: "Invitaciones digitales de cumpleaños. Elige un modelo y lo armamos con tus datos.",
};

export default function BirthdayRoute() {
  return <BirthdayPage demoToken={getBirthdayDemoToken()} />;
}
