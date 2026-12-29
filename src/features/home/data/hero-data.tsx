import { HugeiconsIcon } from "@hugeicons/react";
import WeddingIcon from "@hugeicons/core-free-icons/WeddingIcon";
import CrownIcon from "@hugeicons/core-free-icons/CrownIcon";
import BalloonsIcon from "@hugeicons/core-free-icons/BalloonsIcon";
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
    subtitle: "Modelos de boda",
    href: ROUTES.wedding,
    isAvailable: true,
    iconNode: (
      <HugeiconsIcon
        icon={WeddingIcon}
        size={44}
        strokeWidth={1.75}
        className={brandIconClassName}
      />
    ),
  },
  {
    id: "15-anos",
    title: "15 Años",
    subtitle: "Modelos de quince",
    href: ROUTES.fifteen,
    isAvailable: true,
    iconNode: (
      <div className="flex flex-col items-center justify-center">
        <HugeiconsIcon
          icon={CrownIcon}
          size={32}
          strokeWidth={1.75}
          className="w-8 h-8 sm:w-9 sm:h-9 text-brand"
        />
        <span className="font-serif-luxury text-lg sm:text-xl font-semibold text-brand-deep leading-none mt-1">
          15
        </span>
      </div>
    ),
  },
  {
    id: "cumpleanos",
    title: "Cumpleaños",
    subtitle: "Modelos de cumpleaños",
    href: ROUTES.birthday,
    isAvailable: true,
    iconNode: (
      <HugeiconsIcon
        icon={BalloonsIcon}
        size={44}
        strokeWidth={1.75}
        className={brandIconClassName}
      />
    ),
  },
  {
    id: "empresarial",
    title: "Empresarial",
    subtitle: "Eventos de empresa",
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
    subtitle: "Invitaciones de grado",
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
    subtitle: "Invitaciones de baby shower",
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
