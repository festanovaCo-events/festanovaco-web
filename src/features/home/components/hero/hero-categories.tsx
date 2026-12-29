import { HeroCard } from "./hero-card";
import { publishedCategories } from "@/features/home/data/hero-data";

export function HeroCategories() {
  return (
    <div className="relative z-10 w-full max-w-6xl mx-auto mt-6 sm:mt-8 mb-0 px-3 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">
        {publishedCategories.map((cat) => (
          <HeroCard key={cat.id} cat={cat} />
        ))}
      </div>
    </div>
  );
}
