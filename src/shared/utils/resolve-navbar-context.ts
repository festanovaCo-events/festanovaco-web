import {
  HOME_NAVBAR_CONTEXT,
  NAVBAR_CONTEXTS,
} from "@/shared/data/navbar-contexts";
import type { NavbarContext } from "@/shared/types/nav.types";

export function resolveNavbarContext(pathname: string): NavbarContext {
  const match = NAVBAR_CONTEXTS.find((context) =>
    pathname.startsWith(context.prefix),
  );

  if (!match) {
    return HOME_NAVBAR_CONTEXT;
  }

  return {
    navItems: match.navItems,
    advisoryHref: match.advisoryHref,
  };
}
