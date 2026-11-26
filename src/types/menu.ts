import type { LocalizedText } from "@/i18n/config";

export type SectionId = "funk" | "verde-azzul" | "pizzas" | "drinks";

export type DietaryTag =
  | "signature"
  | "vegetarian"
  | "vegan"
  | "glutenFree"
  | "spicy"
  | "organic"
  | "share";

export type AccentTone = "cobalt" | "cerulean" | "sage" | "terracotta" | "ocean" | "pink" | "mint" | "ink";

export interface MenuExtra {
  name: LocalizedText;
  price: number;
}

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  price?: number;
  unitNote?: LocalizedText;
  options?: LocalizedText[];
  extras?: MenuExtra[];
  image?: string;
  tags?: DietaryTag[];
}

export interface MenuGroup {
  id: string;
  subTab: string;
  name: LocalizedText;
  subtitle?: LocalizedText;
  priceNote?: string;
  accent: AccentTone;
  icon?: "leaf" | "wave" | "meat" | "sweet" | "cocktail" | "flame" | "pizza" | "coffee" | "beer" | "sun";
  items: MenuItem[];
}

export interface WineItem {
  id: string;
  category: "sparkling" | "white" | "rose" | "red" | "house";
  number?: string;
  name: string;
  origin: LocalizedText;
  volume?: string;
  description: LocalizedText;
  pairing?: LocalizedText;
  glassPrice: number;
  bottlePrice?: number;
  image?: string;
  organic?: boolean;
}

export interface SectionConfig {
  id: SectionId;
  title: string;
  subtitle: LocalizedText;
  scheduleLabel: LocalizedText;
  /** Opening hour in 24h decimal (e.g. 10 = 10:00, 21.5 = 21:30), Bacalar local time */
  openHour: number;
  closeHour: number;
  allDay?: boolean;
}
