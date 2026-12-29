import type { HeroCategory } from "@/features/home/types/hero.types";

export function publishedHeroCategories(
  categories: readonly HeroCategory[],
): HeroCategory[] {
  return categories.filter((category) => category.isAvailable);
}
