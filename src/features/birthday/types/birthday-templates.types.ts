export type BirthdayTemplateCategory = "classic" | "formal" | "night";

export interface ColorSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface MusicSuggestion {
  title: string;
  artist: string;
  genre: string;
  vibe: string;
  playback: string;
}

export interface PhotoStat {
  count: number;
  label: string;
}

export interface PhotoCapacity {
  stats: PhotoStat[];
  description: string;
}

export interface IncludedModule {
  title: string;
  description: string;
  tag: string;
}

export interface BirthdayTemplate {
  id: string;
  number: string;
  name: string;
  celebrantName: string;
  dateExample: string;
  locationExample: string;
  styleTag: string;
  category: BirthdayTemplateCategory;
  description: string;
  isAvailable: boolean;
  badge: string;
  previewImage?: string;
  theme: {
    accent: string;
    accentGradient: string;
    glowColor: string;
    pillBg: string;
    borderHover: string;
  };
  features: string[];
  demoHref?: string;
  whatsappMessage: string;
  story: string;
  colors: ColorSwatch[];
  music: MusicSuggestion;
  photoCapacity: PhotoCapacity;
  includedModules: IncludedModule[];
  customizationNotes: string[];
}

export type BirthdayTemplatesGridProps = {
  templates: BirthdayTemplate[];
};

export type BirthdayTemplateDetailProps = {
  template: BirthdayTemplate;
  allTemplates: BirthdayTemplate[];
};

export type BirthdayTemplateCardProps = {
  template: BirthdayTemplateCardData;
  index?: number;
};

export type BirthdayTemplateCardData = Pick<
  BirthdayTemplate,
  | "id"
  | "number"
  | "name"
  | "celebrantName"
  | "styleTag"
  | "isAvailable"
  | "badge"
  | "previewImage"
  | "demoHref"
>;
