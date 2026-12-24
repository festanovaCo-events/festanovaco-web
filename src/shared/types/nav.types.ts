export type NavItem = {
  href: string;
  label: string;
};

export type NavbarContext = {
  navItems: NavItem[];
  advisoryHref: string;
};

export type NavbarContextMatch = NavbarContext & {
  prefix: string;
};
