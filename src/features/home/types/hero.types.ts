import type { ReactNode } from "react";

export interface HeroCategory {
  id: string;
  title: string;
  href: string;
  subtitle: string;
  isAvailable: boolean;
  iconNode: ReactNode;
}

export type HeroCardProps = {
  cat: HeroCategory;
};
