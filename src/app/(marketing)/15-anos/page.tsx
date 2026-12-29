import type { Metadata } from "next";

import { FifteenPage } from "@/features/fifteen/fifteen-page";
import { getFifteenDemoToken } from "@/shared/config/env";

export const metadata: Metadata = {
  title: "15 Años",
  description: "Invitaciones digitales de quince años. Elige un modelo y lo armamos con tus datos.",
};

export default function FifteenRoute() {
  return <FifteenPage demoToken={getFifteenDemoToken()} />;
}
