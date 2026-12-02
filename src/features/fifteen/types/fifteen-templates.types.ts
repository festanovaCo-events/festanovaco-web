export type FifteenTemplateCategory = "classic" | "romantic" | "garden";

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

export interface FifteenTemplate {
  id: string;
  number: string;
  name: string;
  celebrantName: string;
  dateExample: string;
  locationExample: string;
  styleTag: string;
  category: FifteenTemplateCategory;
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

export type FifteenTemplatesGridProps = {
  templates: FifteenTemplate[];
};

export type FifteenTemplateDetailProps = {
  template: FifteenTemplate;
  allTemplates: FifteenTemplate[];
};

export type FifteenTemplateCardProps = {
  template: FifteenTemplateCardData;
  index?: number;
};

export type FifteenTemplateCardData = Pick<
  FifteenTemplate,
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
