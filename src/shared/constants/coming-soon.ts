import type {
  ComingSoonTone,
  ComingSoonToneClasses,
} from "@/shared/types/coming-soon.types";

export const comingSoonToneClassName: Record<
  ComingSoonTone,
  ComingSoonToneClasses
> = {
  honey: {
    accent: "text-honey",
  },
  blush: {
    accent: "text-blush",
  },
};
