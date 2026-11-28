import type { LocalizedText } from "@/i18n/config";
import type { SectionConfig } from "@/types/menu";

export const FUNK_AM_SCHEDULE_LABEL: LocalizedText = {
  es: "10:00 AM – 1:00 PM",
  en: "10:00 AM – 1:00 PM",
  fr: "10h00 – 13h00",
  de: "10:00 – 13:00 Uhr",
  pt: "10:00 – 13:00",
  it: "10:00 – 13:00",
};

export const FUNK_PM_SCHEDULE_LABEL: LocalizedText = {
  es: "1:00 PM – 5:00 PM",
  en: "1:00 PM – 5:00 PM",
  fr: "13h00 – 17h00",
  de: "13:00 – 17:00 Uhr",
  pt: "13:00 – 17:00",
  it: "13:00 – 17:00",
};

export const MENU_SECTIONS: SectionConfig[] = [
  {
    id: "funk",
    title: "FUNK",
    subtitle: {
      es: "Resto-Club · Desayunos, Burgers & Comfort Food",
      en: "Resto-Club · Breakfast, Burgers & Comfort Food",
      fr: "Resto-Club · Petit-déjeuner, Burgers & Comfort Food",
      de: "Resto-Club · Frühstück, Burger & Comfort Food",
      pt: "Resto-Club · Café da Manhã, Burgers & Comfort Food",
      it: "Resto-Club · Colazione, Burger & Comfort Food",
    },
    scheduleLabel: {
      es: "10:00 AM – 5:00 PM",
      en: "10:00 AM – 5:00 PM",
      fr: "10h00 – 17h00",
      de: "10:00 – 17:00 Uhr",
      pt: "10:00 – 17:00",
      it: "10:00 – 17:00",
    },
    openHour: 10,
    closeHour: 17,
  },
  {
    id: "verde-azzul",
    title: "VERDE AZZUL",
    subtitle: {
      es: "Cocina de autor · Tierra, Mar & Fuego",
      en: "Signature Cuisine · Earth, Sea & Fire",
      fr: "Cuisine d'auteur · Terre, Mer & Feu",
      de: "Autorenküche · Erde, Meer & Feuer",
      pt: "Cozinha autoral · Terra, Mar & Fogo",
      it: "Cucina d'autore · Terra, Mare & Fuoco",
    },
    scheduleLabel: {
      es: "5:00 PM – 9:30 PM",
      en: "5:00 PM – 9:30 PM",
      fr: "17h00 – 21h30",
      de: "17:00 – 21:30 Uhr",
      pt: "17:00 – 21:30",
      it: "17:00 – 21:30",
    },
    openHour: 17,
    closeHour: 21.5,
  },
  {
    id: "pizzas",
    title: "WOOD FIRE FUNKY OVEN",
    subtitle: {
      es: "Pizzas al horno de leña & Panuozzos",
      en: "Wood-Fired Pizzas & Panuozzos",
      fr: "Pizzas au feu de bois & Panuozzos",
      de: "Holzofen-Pizzas & Panuozzos",
      pt: "Pizzas no forno a lenha & Panuozzos",
      it: "Pizze al forno a legna & Panuozzi",
    },
    scheduleLabel: {
      es: "2:00 PM – 9:30 PM",
      en: "2:00 PM – 9:30 PM",
      fr: "14h00 – 21h30",
      de: "14:00 – 21:30 Uhr",
      pt: "14:00 – 21:30",
      it: "14:00 – 21:30",
    },
    openHour: 14,
    closeHour: 21.5,
  },
  {
    id: "drinks",
    title: "VINOS & BEBIDAS",
    subtitle: {
      es: "Carta de vinos · Coctelería · Café & Smoothies",
      en: "Wine List · Signature Cocktails · Coffee & Smoothies",
      fr: "Carte des vins · Cocktails · Café & Smoothies",
      de: "Weinkarte · Cocktails · Kaffee & Smoothies",
      pt: "Carta de vinhos · Coquetéis · Café & Smoothies",
      it: "Carta dei vini · Cocktail · Caffè & Smoothies",
    },
    scheduleLabel: {
      es: "Todo el día · 10:00 AM – 9:30 PM",
      en: "All Day · 10:00 AM – 9:30 PM",
      fr: "Toute la journée · 10h00 – 21h30",
      de: "Ganztägig · 10:00 – 21:30 Uhr",
      pt: "O dia todo · 10:00 – 21:30",
      it: "Tutto il giorno · 10:00 – 21:30",
    },
    openHour: 10,
    closeHour: 21.5,
    allDay: true,
  },
];

/**
 * Checks whether a section is currently open in Bacalar local time (America/Cancun, EST UTC-5).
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

export function isSectionOpenNow(
  section: SectionConfig,
  now: Date | null
): boolean {
  const currentDecimal = getBacalarDecimalHour(now);
  if (currentDecimal === null) return false;
  return (
    currentDecimal >= section.openHour && currentDecimal < section.closeHour
  );
}

export function isSectionIdOpen(
  sectionId: SectionConfig["id"],
  now: Date | null,
  subTab?: string
): boolean {
  const currentDecimal = getBacalarDecimalHour(now);
  if (currentDecimal === null) return false;

  if (sectionId === "funk" && subTab === "am") {
    return currentDecimal >= 10 && currentDecimal < 13;
  }
  if (sectionId === "funk" && (subTab === "pm" || subTab === "desserts")) {
    return currentDecimal >= 13 && currentDecimal < 17;
  }

  const sec = MENU_SECTIONS.find((s) => s.id === sectionId);
  return sec
    ? currentDecimal >= sec.openHour && currentDecimal < sec.closeHour
    : false;
}
