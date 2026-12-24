import { ROUTES } from "@/shared/config/routes";
import type { NavItem } from "@/shared/types/nav.types";

export const homeNavItems: NavItem[] = [
  { href: ROUTES.howItWorks, label: "Cómo obtenerla" },
  { href: ROUTES.faq, label: "Preguntas frecuentes" },
  { href: ROUTES.contact, label: "Contacto" },
];

export const weddingNavItems: NavItem[] = [
  { href: ROUTES.weddingFeatures, label: "Características" },
  { href: ROUTES.weddingCatalog, label: "Catálogo" },
  { href: ROUTES.weddingCustom, label: "Personalizable" },
];

export const fifteenNavItems: NavItem[] = [
  { href: ROUTES.fifteenFeatures, label: "Características" },
  { href: ROUTES.fifteenCatalog, label: "Catálogo" },
  { href: ROUTES.fifteenCustom, label: "Personalizable" },
];

export const birthdayNavItems: NavItem[] = [
  { href: ROUTES.birthdayFeatures, label: "Características" },
  { href: ROUTES.birthdayCatalog, label: "Catálogo" },
  { href: ROUTES.birthdayCustom, label: "Personalizable" },
];
