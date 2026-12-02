import type { Metadata } from "next";

import { FifteenPage } from "@/features/fifteen/fifteen-page";
import { getFifteenDemoToken } from "@/shared/config/env";

export const metadata: Metadata = {
  title: "15 Años",
  description: "Invitaciones digitales para quince años.",
};

export default function FifteenRoute() {
  return <FifteenPage demoToken={getFifteenDemoToken()} />;
}
