import { HeroHeader } from "./hero-header";
import { HeroCategories } from "./hero-categories";

export function Hero() {
  return (
    <section className="relative w-full flex flex-col items-center text-center overflow-x-hidden text-foreground select-none pt-12 sm:pt-16 pb-16 sm:pb-24 px-3 sm:px-6 transition-colors duration-300">
      <HeroHeader />
      <HeroCategories />
    </section>
  );
}
