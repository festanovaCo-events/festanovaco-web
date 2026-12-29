import { ROUTES } from "@/shared/config/routes";
import type { NavItem } from "@/shared/types/nav.types";

export const homeNavItems: NavItem[] = [
  { href: ROUTES.howItWorks, label: "Cómo pedirla" },
  { href: ROUTES.faq, label: "Preguntas" },
  { href: ROUTES.contact, label: "Contacto" },
];

export const weddingNavItems: NavItem[] = [
  { href: ROUTES.weddingFeatures, label: "Qué incluye" },
  { href: ROUTES.weddingCatalog, label: "Catálogo" },
  { href: ROUTES.weddingCustom, label: "A tu medida" },
];

export const fifteenNavItems: NavItem[] = [
  { href: ROUTES.fifteenFeatures, label: "Qué incluye" },
  { href: ROUTES.fifteenCatalog, label: "Catálogo" },
  { href: ROUTES.fifteenCustom, label: "A tu medida" },
];

export const birthdayNavItems: NavItem[] = [
  { href: ROUTES.birthdayFeatures, label: "Qué incluye" },
  { href: ROUTES.birthdayCatalog, label: "Catálogo" },
  { href: ROUTES.birthdayCustom, label: "A tu medida" },
];
