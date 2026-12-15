import type { LocalizedText } from "@/i18n/config";
import type { DrinksSubTab, SectionConfig, VerdeAzzulSubTab } from "@/types/menu";

export const MEAL_PERIOD_LABELS = {
  breakfast: "am",
  "funk-pm": "pm",
} as const;

export interface SubTabSchedule {
  openHour: number;
  closeHour: number;
  scheduleLabel: LocalizedText;
  allDay?: boolean;
  temporarilyUnavailable?: boolean;
}

export const VERDE_AZZUL_SUBTAB_SCHEDULES: Record<
  VerdeAzzulSubTab,
  SubTabSchedule
> = {
  breakfast: {
    openHour: 10,
    closeHour: 14,
    scheduleLabel: {
      es: "10:00 AM – 2:00 PM",
      en: "10:00 AM – 2:00 PM",
      fr: "10h00 – 14h00",
      de: "10:00 – 14:00 Uhr",
      pt: "10:00 – 14:00",
      it: "10:00 – 14:00",
    },
  },
  "funk-pm": {
    openHour: 13,
    closeHour: 17,
    scheduleLabel: {
      es: "1:00 PM – 5:00 PM",
      en: "1:00 PM – 5:00 PM",
      fr: "13h00 – 17h00",
      de: "13:00 – 17:00 Uhr",
      pt: "13:00 – 17:00",
      it: "13:00 – 17:00",
    },
  },
  kitchen: {
    openHour: 14,
    closeHour: 22,
    scheduleLabel: {
      es: "2:00 PM – 10:00 PM",
      en: "2:00 PM – 10:00 PM",
      fr: "14h00 – 22h00",
      de: "14:00 – 22:00 Uhr",
      pt: "14:00 – 22:00",
      it: "14:00 – 22:00",
    },
  },
  pizzas: {
    openHour: 15,
    closeHour: 22,
    temporarilyUnavailable: true,
    scheduleLabel: {
      es: "3:00 PM – 10:00 PM",
      en: "3:00 PM – 10:00 PM",
      fr: "15h00 – 22h00",
      de: "15:00 – 22:00 Uhr",
      pt: "15:00 – 22:00",
      it: "15:00 – 22:00",
    },
  },
  desserts: {
    openHour: 10,
    closeHour: 22,
    allDay: true,
    scheduleLabel: {
      es: "Todo el día · 10:00 AM – 10:00 PM",
      en: "All Day · 10:00 AM – 10:00 PM",
      fr: "Toute la journée · 10h00 – 22h00",
      de: "Ganztägig · 10:00 – 22:00 Uhr",
      pt: "O dia todo · 10:00 – 22:00",
      it: "Tutto il giorno · 10:00 – 22:00",
    },
  },
};

export const MENU_SECTIONS: SectionConfig[] = [
  {
    id: "verde-azzul",
    title: "VERDE AZZUL",
    subtitle: {
      es: "Desayunos · Comida & Cena · Pizzas a la leña · Postres",
      en: "Breakfast · Lunch & Dinner · Wood-Fired Pizzas · Desserts",
      fr: "Petit-déjeuner · Déjeuner & Dîner · Pizzas au feu de bois · Desserts",
      de: "Frühstück · Mittag- & Abendessen · Holzofen-Pizzas · Desserts",
      pt: "Café da manhã · Almoço & Jantar · Pizzas na lenha · Sobremesas",
      it: "Colazione · Pranzo & Cena · Pizze a legna · Dolci",
    },
    scheduleLabel: {
      es: "10:00 AM – 10:00 PM",
      en: "10:00 AM – 10:00 PM",
      fr: "10h00 – 22h00",
      de: "10:00 – 22:00 Uhr",
      pt: "10:00 – 22:00",
      it: "10:00 – 22:00",
    },
    openHour: 10,
    closeHour: 22,
  },
  {
    id: "drinks",
    title: "VINOS & BEBIDAS",
    subtitle: {
      es: "Carta de vinos · Coctelería VerdeAzzul · Café & Smoothies",
      en: "Wine List · VerdeAzzul Cocktails · Coffee & Smoothies",
      fr: "Carte des vins · Cocktails VerdeAzzul · Café & Smoothies",
      de: "Weinkarte · VerdeAzzul Cocktails · Kaffee & Smoothies",
      pt: "Carta de vinhos · Coquetéis VerdeAzzul · Café & Smoothies",
      it: "Carta dei vini · Cocktail VerdeAzzul · Caffè & Smoothies",
    },
    scheduleLabel: {
      es: "Todo el día · 10:00 AM – 10:00 PM",
      en: "All Day · 10:00 AM – 10:00 PM",
      fr: "Toute la journée · 10h00 – 22h00",
      de: "Ganztägig · 10:00 – 22:00 Uhr",
      pt: "O dia todo · 10:00 – 22:00",
      it: "Tutto il giorno · 10:00 – 22:00",
    },
    openHour: 10,
    closeHour: 22,
    allDay: true,
  },
];

/**
 * Checks the current Bacalar local hour in 24h decimal (America/Cancun, EST UTC-5).
 */
export function getBacalarDecimalHour(now: Date | null): number | null {
  if (!now) return null;
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Cancun",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const rawHour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    return hour + minute / 60;
  } catch {
    return null;
  }
}

export function isVerdeAzzulSubTab(value?: string): value is VerdeAzzulSubTab {
  return (
    value === "breakfast" ||
    value === "funk-pm" ||
    value === "kitchen" ||
    value === "pizzas" ||
    value === "desserts"
  );
}

export function isDrinksSubTab(value?: string): value is DrinksSubTab {
  return value === "wines" || value === "cocktails" || value === "fresh";
}

export function getDefaultVerdeAzzulSubTab(now: Date | null): VerdeAzzulSubTab {
  const decimal = getBacalarDecimalHour(now);
  if (decimal !== null && decimal < 14) {
    return "breakfast";
  }
  return "kitchen";
}

export function isSectionOpenNow(
  section: SectionConfig,
  now: Date | null
): boolean {
  if (section.comingSoon) return false;
  const currentDecimal = getBacalarDecimalHour(now);
  if (currentDecimal === null) return false;
  return (
    currentDecimal >= section.openHour && currentDecimal < section.closeHour
  );
}

export function isVerdeAzzulSubTabUnavailable(subTab?: string): boolean {
  return (
    isVerdeAzzulSubTab(subTab) &&
    Boolean(VERDE_AZZUL_SUBTAB_SCHEDULES[subTab].temporarilyUnavailable)
  );
}

export function isSectionIdOpen(
  sectionId: SectionConfig["id"],
  now: Date | null,
  subTab?: string
): boolean {
  const sec = MENU_SECTIONS.find((s) => s.id === sectionId);
  if (!sec || sec.comingSoon) return false;

  const currentDecimal = getBacalarDecimalHour(now);
  if (currentDecimal === null) return false;

  if (sectionId === "verde-azzul" && isVerdeAzzulSubTab(subTab)) {
    const subSchedule = VERDE_AZZUL_SUBTAB_SCHEDULES[subTab];
    if (subSchedule.temporarilyUnavailable) return false;
    return (
      currentDecimal >= subSchedule.openHour &&
      currentDecimal < subSchedule.closeHour
    );
  }

  return currentDecimal >= sec.openHour && currentDecimal < sec.closeHour;
}
