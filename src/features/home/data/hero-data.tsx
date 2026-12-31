import { HugeiconsIcon } from "@hugeicons/react";
import Suit01Icon from "@hugeicons/core-free-icons/Suit01Icon";
import GraduationCapIcon from "@hugeicons/core-free-icons/GraduationCapIcon";
import BabyBottleIcon from "@hugeicons/core-free-icons/BabyBottleIcon";

import { ROUTES } from "@/shared/config/routes";
import type { HeroCategory } from "@/features/home/types/hero.types";
import { publishedHeroCategories } from "@/features/home/utils/published-hero-categories";

const brandIconClassName = "w-10 h-10 sm:w-11 sm:h-11 text-brand";

export const allCategories: HeroCategory[] = [
  {
    id: "bodas",
    title: "Bodas",
    href: ROUTES.wedding,
    isAvailable: true,
    photoSrc: "/images/categories/wedding.jpg",
  },
  {
    id: "15-anos",
    title: "15 Años",
    href: ROUTES.fifteen,
    isAvailable: true,
    photoSrc: "/images/categories/fifteen.jpg",
  },
  {
    id: "cumpleanos",
    title: "Cumpleaños",
    href: ROUTES.birthday,
    isAvailable: true,
    photoSrc: "/images/categories/birthday.jpg",
  },
  {
    id: "empresarial",
    title: "Empresarial",
    href: ROUTES.home,
    isAvailable: false,
    iconNode: (
      <HugeiconsIcon
        icon={Suit01Icon}
        size={44}
        strokeWidth={1.75}
        className={brandIconClassName}
      />
    ),
  },
  {
    id: "graduacion",
    title: "Graduación",
    href: ROUTES.home,
    isAvailable: false,
    iconNode: (
      <HugeiconsIcon
        icon={GraduationCapIcon}
        size={44}
        strokeWidth={1.75}
        className={brandIconClassName}
      />
    ),
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    href: ROUTES.home,
    isAvailable: false,
    iconNode: (
      <HugeiconsIcon
        icon={BabyBottleIcon}
        size={44}
        strokeWidth={1.75}
        className={brandIconClassName}
      />
    ),
  },
];

export const publishedCategories = publishedHeroCategories(allCategories);
