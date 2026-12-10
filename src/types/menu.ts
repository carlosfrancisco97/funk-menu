import type { LocalizedText } from "@/i18n/config";

export type SectionId = "verde-azzul" | "drinks";

export type VerdeAzzulSubTab = "breakfast" | "funk-pm" | "kitchen" | "pizzas" | "desserts";

export type DrinksSubTab = "wines" | "cocktails" | "fresh";

export type MenuSubTab = VerdeAzzulSubTab | DrinksSubTab;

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
  id?: string;
  name: LocalizedText;
  price: number;
}

export interface ChoiceOption {
  id: string;
  label: LocalizedText;
}

export type MenuChoiceConfig =
  | {
      mode: "single";
      label: LocalizedText;
      options: ChoiceOption[];
    }
  | {
      mode: "exact-count";
      total: number;
      label: LocalizedText;
      options: ChoiceOption[];
    };

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  price?: number;
  unitNote?: LocalizedText;
  options?: LocalizedText[];
  choiceConfig?: MenuChoiceConfig;
  extras?: MenuExtra[];
  image?: string;
  tags?: DietaryTag[];
}

export interface MenuGroup {
  id: string;
  subTab: string;
  name: LocalizedText | string;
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
  comingSoon?: boolean;
}

export type HotelSpotId = "pier" | "pool" | "lagoon" | "room" | "daypass" | "other";

export interface CartItem {
  key: string;
  sectionId: SectionId;
  subTab?: string;
  nameEs: string;
  displayName: LocalizedText;
  detailsEs?: string;
  detailsLocalized?: LocalizedText;
  note?: string;
  price: number;
  quantity: number;
  sectionLabel: string;
}
