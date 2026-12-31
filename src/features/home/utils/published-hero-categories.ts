import type {
  HeroCategory,
  PublishedHeroCategory,
} from "@/features/home/types/hero.types";

export function publishedHeroCategories(
  categories: readonly HeroCategory[],
): PublishedHeroCategory[] {
  return categories.filter((category) => category.isAvailable);
}
