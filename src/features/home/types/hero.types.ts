import type { ReactNode } from "react";

interface HeroCategoryBase {
  id: string;
  title: string;
  href: string;
}

export interface PublishedHeroCategory extends HeroCategoryBase {
  isAvailable: true;
  photoSrc: string;
}

export interface UpcomingHeroCategory extends HeroCategoryBase {
  isAvailable: false;
  iconNode: ReactNode;
}

export type HeroCategory = PublishedHeroCategory | UpcomingHeroCategory;

export type HeroCardProps = {
  cat: PublishedHeroCategory;
};
