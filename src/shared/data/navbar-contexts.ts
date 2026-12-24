import { ROUTES } from "@/shared/config/routes";
import {
  birthdayNavItems,
  fifteenNavItems,
  homeNavItems,
  weddingNavItems,
} from "@/shared/data/nav-items";
import type {
  NavbarContext,
  NavbarContextMatch,
} from "@/shared/types/nav.types";

export const HOME_NAVBAR_CONTEXT: NavbarContext = {
  navItems: homeNavItems,
  advisoryHref: ROUTES.contact,
};

export const NAVBAR_CONTEXTS: NavbarContextMatch[] = [
  {
    prefix: ROUTES.wedding,
    navItems: weddingNavItems,
    advisoryHref: ROUTES.weddingCustom,
  },
  {
    prefix: ROUTES.fifteen,
    navItems: fifteenNavItems,
    advisoryHref: ROUTES.fifteenCustom,
  },
  {
    prefix: ROUTES.birthday,
    navItems: birthdayNavItems,
    advisoryHref: ROUTES.birthdayCustom,
  },
];
