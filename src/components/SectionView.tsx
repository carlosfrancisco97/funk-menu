"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Eye,
  Minus,
  PencilLine,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import {
  MEAL_PERIOD_LABELS,
  MENU_SECTIONS,
  VERDE_AZZUL_SUBTAB_SCHEDULES,
  getDefaultVerdeAzzulSubTab,
  isDrinksSubTab,
  isSectionIdOpen,
  isSectionOpenNow,
  isVerdeAzzulSubTab,
  isVerdeAzzulSubTabUnavailable,
} from "@/data/sections";
import { VERDE_AZZUL_MENU_GROUPS } from "@/data/verde-azzul-menu";
import { DRINKS_MENU_GROUPS, WINE_LIST } from "@/data/drinks-menu";
import type {
  AccentTone,
  CartItem,
  MenuGroup,
  MenuItem,
  MenuSubTab,
  SectionId,
  VerdeAzzulSubTab,
  WineItem,
} from "@/types/menu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ItemCustomizerModal } from "./ItemCustomizerModal";
import { ItemPhotoModal } from "./ItemPhotoModal";
import {
  VerdeHeartDivider,
  VerdeLeafIcon,
  VerdeMartiniIcon,
  VerdeMeatIcon,
  VerdeSweetIcon,
  VerdeWaveIcon,
} from "./BrandMarks";

interface SectionViewProps {
  sectionId: SectionId;
  activeSubTab?: MenuSubTab;
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onSelectSection: (section: SectionId, subTab?: MenuSubTab) => void;
  onBackHome: () => void;
  onSelectSubTab: (subTab: MenuSubTab) => void;
  now: Date | null;
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
}

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-MX")}`;
}

function parseGroupPrice(priceNote?: string): number | undefined {
  if (!priceNote) return undefined;
  const cleaned = Number(priceNote.replace(/[^\d.]/g, ""));
  return Number.isFinite(cleaned) && cleaned > 0 ? cleaned : undefined;
}

const ACCENT_TEXT: Record<AccentTone, string> = {
  cobalt: "text-[#1542D8]",
  cerulean: "text-[#0B74E8]",
  sage: "text-[#3F7D58]",
  terracotta: "text-[#C4703F]",
  ocean: "text-[#2847B8]",
  pink: "text-[#C92A8F]",
  mint: "text-[#0D8A6A]",
  ink: "text-neutral-900",
};

const ACCENT_BORDER: Record<AccentTone, string> = {
  cobalt: "border-[#1542D8]/20",
  cerulean: "border-[#0B74E8]/20",
  sage: "border-[#3F7D58]/25",
  terracotta: "border-[#C4703F]/25",
  ocean: "border-[#2847B8]/25",
  pink: "border-[#C92A8F]/20",
  mint: "border-[#0D8A6A]/20",
  ink: "border-neutral-200",
};

const ACCENT_SOLID_BG: Record<AccentTone, string> = {
  cobalt: "bg-[#1542D8] text-white",
  cerulean: "bg-[#0B74E8] text-white",
  sage: "bg-[#3F7D58] text-white",
  terracotta: "bg-[#C4703F] text-white",
  ocean: "bg-[#2847B8] text-white",
  pink: "bg-[#C92A8F] text-white",
  mint: "bg-[#0D8A6A] text-white",
  ink: "bg-neutral-900 text-white",
};

const ACCENT_SUBTLE_BG: Record<AccentTone, string> = {
  cobalt: "bg-[#1542D8]/[0.04]",
  cerulean: "bg-[#0B74E8]/[0.04]",
  sage: "bg-[#3F7D58]/[0.04]",
  terracotta: "bg-[#C4703F]/[0.04]",
  ocean: "bg-[#2847B8]/[0.04]",
  pink: "bg-[#C92A8F]/[0.04]",
  mint: "bg-[#0D8A6A]/[0.04]",
  ink: "bg-neutral-50",
};

const ACCENT_ICON_BTN: Record<AccentTone, string> = {
  cobalt:
    "bg-[#1542D8]/10 text-[#1542D8] ring-[#1542D8]/20 hover:bg-[#1542D8] hover:text-white",
  cerulean:
    "bg-[#0B74E8]/10 text-[#0B74E8] ring-[#0B74E8]/20 hover:bg-[#0B74E8] hover:text-white",
  sage:
    "bg-[#3F7D58]/10 text-[#3F7D58] ring-[#3F7D58]/25 hover:bg-[#3F7D58] hover:text-white",
  terracotta:
    "bg-[#C4703F]/12 text-[#B55426] ring-[#C4703F]/25 hover:bg-[#C4703F] hover:text-white",
  ocean:
    "bg-[#2847B8]/10 text-[#2847B8] ring-[#2847B8]/25 hover:bg-[#2847B8] hover:text-white",
  pink:
    "bg-[#C92A8F]/10 text-[#C92A8F] ring-[#C92A8F]/20 hover:bg-[#C92A8F] hover:text-white",
  mint:
    "bg-[#0D8A6A]/10 text-[#0D8A6A] ring-[#0D8A6A]/20 hover:bg-[#0D8A6A] hover:text-white",
  ink:
    "bg-neutral-900/8 text-neutral-900 ring-neutral-900/15 hover:bg-neutral-900 hover:text-white",
};

function GroupBrandIcon({
  icon,
  className,
}: {
  icon?: MenuGroup["icon"];
  className: string;
}) {
  switch (icon) {
    case "leaf":
      return <VerdeLeafIcon className={`h-7 w-7 ${className}`} />;
    case "wave":
      return <VerdeWaveIcon className={`h-6 w-9 ${className}`} />;
    case "meat":
      return <VerdeMeatIcon className={`h-7 w-7 ${className}`} />;
    case "sweet":
      return <VerdeSweetIcon className={`h-7 w-7 ${className}`} />;
    case "cocktail":
      return <VerdeMartiniIcon className={`h-7 w-7 ${className}`} />;
    default:
      return null;
  }
}

export function SectionView({
  sectionId,
  activeSubTab,
  locale,
  onLocaleChange,
  onSelectSection,
  onBackHome,
  onSelectSubTab,
  now,
  cart,
  onAddToCart,
  onIncrement,
  onDecrement,
}: SectionViewProps) {
  const t = UI_STRINGS[locale];
  const sectionConfig = MENU_SECTIONS.find((s) => s.id === sectionId)!;
  const vaTab = isVerdeAzzulSubTab(activeSubTab) ? activeSubTab : "kitchen";
  const drinksTab = isDrinksSubTab(activeSubTab) ? activeSubTab : "wines";

  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const [customizingTarget, setCustomizingTarget] = useState<{
    item: MenuItem;
    subTab?: string;
    basePrice: number;
    accent: AccentTone;
    sectionBadge: string;
  } | null>(null);
  const [photoTarget, setPhotoTarget] = useState<{
    item: MenuItem;
    subTab?: string;
    effectivePrice?: number;
    accent: AccentTone;
    sectionBadge: string;
    hasConfigurator: boolean;
  } | null>(null);

  const isOpen =
    sectionId === "verde-azzul"
      ? isSectionIdOpen("verde-azzul", now, vaTab)
      : isSectionOpenNow(sectionConfig, now);

  const isTemporarilyUnavailable =
    sectionId === "verde-azzul" && isVerdeAzzulSubTabUnavailable(vaTab);
  const isDineInOnly = sectionId === "verde-azzul" && vaTab === "kitchen";
  const canOrder = isOpen && !isDineInOnly && !isTemporarilyUnavailable;

  const activeScheduleLabel =
    sectionId === "verde-azzul"
      ? VERDE_AZZUL_SUBTAB_SCHEDULES[vaTab].scheduleLabel[locale]
      : sectionConfig.scheduleLabel[locale];

  // Close section dropdown on outside click
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (
        switcherRef.current &&
        !switcherRef.current.contains(e.target as Node)
      ) {
        setSwitcherOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleSectionSwitch = (next: SectionId) => {
    setSwitcherOpen(false);
    onSelectSection(next);
  };

  const activeGroups = useMemo(() => {
    if (sectionId === "verde-azzul") {
      return VERDE_AZZUL_MENU_GROUPS.filter((g) => g.subTab === vaTab);
    }
    if (sectionId === "drinks" && drinksTab !== "wines") {
      return DRINKS_MENU_GROUPS.filter((g) => g.subTab === drinksTab);
    }
    return [];
  }, [sectionId, vaTab, drinksTab]);

  const sectionShortLabel = (id: SectionId) => {
    if (id === "verde-azzul") return "VerdeAzzul";
    return `${t.subTabs.drinksWines} & Drinks`;
  };

  const sectionDotColor = (id: SectionId) => {
    if (id === "verde-azzul") return "bg-[#3F7D58]";
    return "bg-[#2847B8]";
  };

  const vaTabAccentColor: Record<VerdeAzzulSubTab, string> = {
    breakfast: "text-[#0B74E8]",
    "funk-pm": "text-[#1542D8]",
    kitchen: "text-[#3F7D58]",
    pizzas: "text-[#C4703F]",
    desserts: "text-[#C4703F]",
  };

  const vaTabUnderlineBg: Record<VerdeAzzulSubTab, string> = {
    breakfast: "bg-[#0B74E8]",
    "funk-pm": "bg-[#1542D8]",
    kitchen: "bg-[#3F7D58]",
    pizzas: "bg-[#C4703F]",
    desserts: "bg-[#C4703F]",
  };

  const getSectionBadgeEs = (subTab: string) => {
    if (sectionId === "drinks") return "Bebidas";
    if (subTab === "breakfast" || subTab === "funk-pm") {
      return MEAL_PERIOD_LABELS[subTab];
    }
    if (subTab === "pizzas") return "VerdeAzzul · Pizzas";
    if (subTab === "desserts") return "VerdeAzzul · Postres";
    return "VerdeAzzul";
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Single-Row Sticky Top Bar (Back + Carta Dropdown + Language) */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[54px] max-w-3xl items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackHome}
              aria-label={t.backHome}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200/90 bg-white text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Compact Carta Switcher Dropdown */}
            <div ref={switcherRef} className="relative">
              <button
                type="button"
                onClick={() => setSwitcherOpen((prev) => !prev)}
                aria-expanded={switcherOpen}
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-display text-sm font-extrabold tracking-wide text-neutral-950 transition hover:bg-neutral-100/80"
              >
                <span
                  className={`h-2 w-2 rounded-full ${sectionDotColor(sectionId)}`}
                />
                <span>{sectionShortLabel(sectionId)}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-neutral-400 transition-transform ${
                    switcherOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {switcherOpen && (
                <div
                  role="menu"
                  className="absolute left-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-1.5 shadow-xl shadow-black/10"
                >
                  {MENU_SECTIONS.map((sec) => {
                    const active = sec.id === sectionId;
                    const secOpen = isSectionOpenNow(sec, now);
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleSectionSwitch(sec.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition ${
                          active
                            ? "bg-neutral-100/90 font-semibold text-neutral-950"
                            : "text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${sectionDotColor(sec.id)}`}
                            />
                            <span className="truncate font-display text-xs font-bold">
                              {sectionShortLabel(sec.id)}
                            </span>
                            {secOpen && (
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                                title={t.servingNow}
                              />
                            )}
                          </div>
                          <p className="mt-0.5 pl-4 text-[11px] text-neutral-400">
                            {sec.scheduleLabel[locale]}
                          </p>
                        </div>
                        {active && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-neutral-900" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <LanguageSwitcher
            locale={locale}
            onChange={onLocaleChange}
            ariaLabel={t.languageLabel}
          />
        </div>
      </header>

      {/* SECTION VISUAL HERO */}
      {sectionId === "verde-azzul" && (
        <section className="relative mx-auto max-w-3xl overflow-hidden px-4 pb-1 pt-6 sm:px-6 sm:pt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/verde-azzul-brush.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-2 h-44 w-auto opacity-85 mix-blend-multiply sm:h-52"
          />
          <div className="relative z-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/verde-azzul-logo.png"
              alt="VERDE AZZUL"
              className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
            />
            <p className="mt-2 text-sm text-neutral-600">
              {vaTab === "pizzas"
                ? t.woodFireSubtitle
                : sectionConfig.subtitle[locale]}
            </p>
            <div className="mt-2.5 flex flex-col gap-1 pr-24 sm:pr-32">
              <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isTemporarilyUnavailable
                      ? "text-amber-700"
                      : vaTabAccentColor[vaTab]
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {isTemporarilyUnavailable
                    ? t.temporarilyUnavailable
                    : activeScheduleLabel}
                </span>
                {isOpen && !isTemporarilyUnavailable && (
                  <>
                    <span className="text-neutral-300">·</span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {t.servingNow}
                    </span>
                  </>
                )}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {t.byGustavo}
              </p>
            </div>
          </div>
        </section>
      )}

      {sectionId === "drinks" && (
        <section className="mx-auto max-w-3xl">
          {drinksTab === "wines" ? (
            <div className="px-4 pt-5 sm:px-6">
              <div className="grid overflow-hidden rounded-3xl border border-neutral-200 bg-[#FAF9F6] sm:grid-cols-12">
                <div className="relative h-44 sm:col-span-5 sm:h-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/wines-cover.png"
                    alt="VerdeAzzul Wine List"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-5 sm:col-span-7 sm:p-7">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/verde-azzul-logo-dark.png"
                    alt="VERDE AZZUL."
                    className="h-9 w-auto self-start object-contain mix-blend-multiply"
                  />
                  <p className="mt-4 font-display text-xl font-medium italic text-neutral-900 sm:text-2xl">
                    {t.wineQuote}
                  </p>
                  <p className="mt-1 text-sm text-neutral-500">
                    {t.wineSubtitle}
                  </p>
                  <p className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#2847B8]">
                      <Clock className="h-3.5 w-3.5" />
                      {activeScheduleLabel}
                    </span>
                    {isOpen && (
                      <>
                        <span className="text-neutral-300">·</span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {t.servingNow}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative overflow-hidden px-4 pb-1 pt-6 sm:px-6 sm:pt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/verde-azzul-brush.png"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-2 h-40 w-auto opacity-80 mix-blend-multiply sm:h-48"
              />
              <div className="relative z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/verde-azzul-logo.png"
                  alt="VERDE AZZUL"
                  className="h-11 w-auto object-contain mix-blend-multiply sm:h-13"
                />
                <p className="mt-2 text-sm text-neutral-600">
                  {sectionConfig.subtitle[locale]}
                </p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#2847B8]">
                    <Clock className="h-3.5 w-3.5" />
                    {activeScheduleLabel}
                  </span>
                  {isOpen && (
                    <>
                      <span className="text-neutral-300">·</span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {t.servingNow}
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Editorial Underline Sub-Tabs */}
      <nav className="sticky top-[54px] z-30 mt-3 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
        <div className="no-scrollbar mx-auto flex max-w-3xl gap-6 overflow-x-auto px-4 sm:px-6">
          {sectionId === "verde-azzul" &&
            (
              [
                ["breakfast", MEAL_PERIOD_LABELS.breakfast],
                ["funk-pm", MEAL_PERIOD_LABELS["funk-pm"]],
                ["kitchen", t.subTabs.vaKitchen],
                ["pizzas", t.subTabs.vaPizzas],
                ["desserts", t.subTabs.vaDesserts],
              ] as const
            ).map(([key, label]) => {
              const active = vaTab === key;
              const tabOpen = isSectionIdOpen("verde-azzul", now, key);
              const tabUnavailable = isVerdeAzzulSubTabUnavailable(key);
              const keepLabelCase = key === "breakfast" || key === "funk-pm";
              return (
                <button
                  key={key}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectSubTab(key)}
                  className={`relative flex shrink-0 items-center gap-1.5 py-3 font-display text-xs font-bold tracking-[0.14em] transition ${
                    keepLabelCase ? "" : "uppercase"
                  } ${tabUnavailable && !active ? "opacity-55" : ""} ${
                    active
                      ? vaTabAccentColor[key]
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {tabOpen && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                      title={t.servingNow}
                    />
                  )}
                  <span>{label}</span>
                  {active && (
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-full ${vaTabUnderlineBg[key]}`}
                    />
                  )}
                </button>
              );
            })}

          {sectionId === "drinks" &&
            (
              [
                ["wines", t.subTabs.drinksWines],
                ["cocktails", t.subTabs.drinksCocktails],
                ["fresh", t.subTabs.drinksFresh],
              ] as const
            ).map(([key, label]) => {
              const active = drinksTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => onSelectSubTab(key)}
                  className={`relative shrink-0 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition ${
                    active
                      ? "text-[#2847B8]"
                      : "text-neutral-400 hover:text-neutral-700"
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#2847B8]" />
                  )}
                </button>
              );
            })}
        </div>
      </nav>

      {/* MENU CONTENT */}
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:px-6">
        {/* Compact restaurant-only strip for Cocina VerdeAzzul */}
        {isDineInOnly && (
          <p className="mb-4 flex items-start gap-2 rounded-xl border border-[#3F7D58]/20 bg-[#3F7D58]/[0.05] px-3.5 py-2.5 text-xs leading-snug text-neutral-600">
            <UtensilsCrossed className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3F7D58]" />
            <span>
              <strong className="font-semibold text-[#3F7D58]">
                {t.restaurantOnlyBadge}
              </strong>{" "}
              · {t.restaurantOnlyNotice}
            </span>
          </p>
        )}

        {/* Out-of-hours banner: guests can browse freely, ordering opens on schedule */}
        {!isTemporarilyUnavailable && now !== null && !isOpen && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-2xl border border-amber-200/90 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-amber-700" />
              <span className="font-medium">
                <strong className="font-display font-bold uppercase tracking-wide">
                  {t.closedNow}
                </strong>{" "}
                · {t.ordersAvailableNotice(activeScheduleLabel)}
              </span>
            </div>
          </div>
        )}

        {sectionId === "verde-azzul" && vaTab === "breakfast" && (
          <button
            type="button"
            onClick={() => onSelectSection("drinks", "fresh")}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0B74E8]/20 px-3.5 py-2 text-sm font-semibold text-[#0B74E8] transition hover:bg-[#0B74E8]/5"
          >
            {t.order.addDrinkCta}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        )}

        {isTemporarilyUnavailable ? (
          <section className="my-4 rounded-[28px] border border-amber-200/80 bg-[#FAF9F6] px-6 py-10 text-center shadow-xs sm:px-10 sm:py-12">
            <div className="mx-auto flex max-w-md flex-col items-center">
              <VerdeHeartDivider className="h-6 w-28 text-[#C4703F]" />
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-800">
                <Clock className="h-3.5 w-3.5" />
                {t.temporarilyUnavailable}
              </span>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t.temporarilyUnavailableNotice}
              </p>
              <button
                type="button"
                onClick={() =>
                  onSelectSubTab(getDefaultVerdeAzzulSubTab(now))
                }
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3F7D58] px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-[#336647] active:scale-95"
              >
                <span>{t.exploreOtherMenus}</span>
              </button>
            </div>
          </section>
        ) : sectionId === "drinks" && drinksTab === "wines" ? (
          <WineListView
            wines={WINE_LIST}
            locale={locale}
            isOpen={isOpen}
            cart={cart}
            onAddToCart={onAddToCart}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
          />
        ) : (
          <div className="space-y-10">
            {activeGroups.map((group) => {
              const titleColor = ACCENT_TEXT[group.accent];
              const borderColor = ACCENT_BORDER[group.accent];
              const subtleBg = ACCENT_SUBTLE_BG[group.accent];
              const isEditorialCard =
                sectionId === "verde-azzul" &&
                (group.subTab === "kitchen" || group.subTab === "desserts");

              return (
                <section key={group.id} className="space-y-4">
                  {/* Group Heading */}
                  <div className={`border-b pb-3 ${borderColor}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <GroupBrandIcon
                          icon={group.icon}
                          className={titleColor}
                        />
                        <h2
                          className={`font-display text-xl tracking-[0.14em] sm:text-2xl ${
                            typeof group.name === "string" ? "" : "uppercase"
                          } ${
                            isEditorialCard ? "font-semibold" : "font-extrabold"
                          } ${titleColor}`}
                        >
                          {typeof group.name === "string" ? group.name : group.name[locale]}
                        </h2>
                      </div>
                      {group.priceNote && (
                        <span
                          className={`font-display text-base font-bold ${titleColor}`}
                        >
                          {group.priceNote}
                        </span>
                      )}
                    </div>
                    {group.subtitle && (
                      <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                        {group.subtitle[locale]}
                      </p>
                    )}
                  </div>

                  {/* Items List */}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {group.items.map((item) => {
                      const effectivePrice =
                        typeof item.price === "number"
                          ? item.price
                          : parseGroupPrice(group.priceNote);
                      const hasConfigurator = Boolean(
                        item.choiceConfig ||
                          (item.extras && item.extras.length > 0)
                      );
                      const simpleCartKey = `item:${item.id}`;
                      const simpleCartEntry = cart.find(
                        (c) => c.key === simpleCartKey
                      );
                      const configuredCount = cart
                        .filter(
                          (c) =>
                            c.key === simpleCartKey ||
                            c.key.startsWith(`item:${item.id}|`)
                        )
                        .reduce((sum, c) => sum + c.quantity, 0);
                      const sectionBadge = getSectionBadgeEs(group.subTab);

                      const openPhotoPreview = () =>
                        setPhotoTarget({
                          item,
                          subTab: group.subTab,
                          effectivePrice,
                          accent: group.accent,
                          sectionBadge,
                          hasConfigurator,
                        });

                      const openCustomizer = () => {
                        if (typeof effectivePrice !== "number") return;
                        setCustomizingTarget({
                          item,
                          subTab: group.subTab,
                          basePrice: effectivePrice,
                          accent: group.accent,
                          sectionBadge,
                        });
                      };

                      return (
                        <article
                          key={item.id}
                          className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:shadow-sm ${borderColor} ${
                            isEditorialCard ? "bg-white" : subtleBg
                          }`}
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3
                                  className={`font-display text-base uppercase tracking-[0.09em] ${
                                    isEditorialCard
                                      ? "font-semibold"
                                      : "font-bold"
                                  } ${titleColor}`}
                                >
                                  {item.name[locale]}
                                </h3>
                                {item.unitNote && (
                                  <span className="text-xs font-medium text-neutral-500">
                                    ({item.unitNote[locale]})
                                  </span>
                                )}
                                {item.image && (
                                  <button
                                    type="button"
                                    onClick={openPhotoPreview}
                                    title={t.viewPhoto}
                                    aria-label={`${t.viewPhoto}: ${item.name[locale]}`}
                                    className={`relative -my-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ring-1 transition active:scale-90 after:absolute after:-inset-2 after:content-[''] ${ACCENT_ICON_BTN[group.accent]}`}
                                  >
                                    <Eye className="h-3.5 w-3.5 stroke-[2.2]" />
                                  </button>
                                )}
                              </div>
                              {typeof effectivePrice === "number" && (
                                <span
                                  className={`shrink-0 font-display text-base font-bold ${titleColor}`}
                                >
                                  {formatPrice(effectivePrice)}
                                </span>
                              )}
                            </div>

                            {item.description && (
                              <p
                                className={`mt-1.5 text-sm leading-relaxed ${
                                  isEditorialCard
                                    ? `${titleColor} opacity-85`
                                    : "text-neutral-600"
                                }`}
                              >
                                {item.description[locale]}
                              </p>
                            )}

                            {/* Options list */}
                            {item.options && item.options.length > 0 && (
                              <div className="mt-2.5 space-y-1 border-t border-neutral-200/70 pt-2">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                  {t.optionsLabel}
                                </p>
                                <ul className="space-y-0.5 text-xs font-medium text-[#2847B8]">
                                  {item.options.map((opt, idx) => (
                                    <li key={idx}>· {opt[locale]}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {/* Extras list (e.g. Chilaquiles add-ons) */}
                            {item.extras && item.extras.length > 0 && (
                              <div className="mt-3 space-y-1 rounded-xl border border-[#0B74E8]/15 bg-white/90 p-2.5">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#0B74E8]">
                                  {t.extrasLabel}
                                </p>
                                {item.extras.map((ex, idx) => (
                                  <div
                                    key={idx}
                                    className="flex items-center justify-between text-xs text-neutral-700"
                                  >
                                    <span>+ {ex.name[locale]}</span>
                                    <span className="font-display font-semibold text-[#0B74E8]">
                                      {formatPrice(ex.price)}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Quick Order Action — only enabled during sub-tab opening hours and for deliverable menus */}
                          {canOrder && typeof effectivePrice === "number" && (
                            <div className="mt-3.5 flex items-center justify-end gap-1.5 pt-1">
                              {hasConfigurator ? (
                                <button
                                  type="button"
                                  onClick={openCustomizer}
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em] transition active:scale-95 ${
                                    configuredCount > 0
                                      ? ACCENT_SOLID_BG[group.accent]
                                      : `bg-white/90 hover:bg-white ${borderColor} ${titleColor}`
                                  }`}
                                >
                                  <Plus className="h-3 w-3" />
                                  <span>
                                    {t.order.choose}
                                    {configuredCount > 0
                                      ? ` (${configuredCount})`
                                      : ""}
                                  </span>
                                </button>
                              ) : simpleCartEntry ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={openCustomizer}
                                    title={t.order.addItemNote}
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition hover:border-neutral-300 hover:text-neutral-900"
                                  >
                                    <PencilLine className="h-3.5 w-3.5" />
                                  </button>
                                  <div
                                    className={`inline-flex items-center gap-1.5 rounded-full px-1.5 py-1 shadow-xs ${ACCENT_SOLID_BG[group.accent]}`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onDecrement(simpleCartKey)
                                      }
                                      aria-label="-"
                                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
                                    >
                                      <Minus className="h-3 w-3" />
                                    </button>
                                    <span className="min-w-[1.25rem] text-center font-display text-xs font-bold">
                                      {simpleCartEntry.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onIncrement(simpleCartKey)
                                      }
                                      aria-label="+"
                                      className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
                                    >
                                      <Plus className="h-3 w-3" />
                                    </button>
                                  </div>
                                </>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={openCustomizer}
                                    title={t.order.addItemNote}
                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200/80 bg-white/80 text-neutral-400 transition hover:border-neutral-300 hover:bg-white hover:text-neutral-700"
                                  >
                                    <PencilLine className="h-3 w-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      onAddToCart({
                                        key: simpleCartKey,
                                        sectionId,
                                        subTab: group.subTab,
                                        nameEs: item.name.es,
                                        displayName: item.name,
                                        price: effectivePrice,
                                        sectionLabel: sectionBadge,
                                      })
                                    }
                                    className={`inline-flex items-center gap-1 rounded-full border bg-white/90 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em] transition hover:bg-white active:scale-95 ${borderColor} ${titleColor}`}
                                  >
                                    <Plus className="h-3 w-3" />
                                    <span>{t.order.add}</span>
                                  </button>
                                </>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            {/* VerdeAzzul Closing Motif */}
            <div className="flex flex-col items-center gap-2 pt-4">
              <VerdeHeartDivider className="h-6 w-28 text-[#3F7D58]" />
              <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-400">
                {t.byGustavo}
              </p>
            </div>
          </div>
        )}

        {/* Section Footer */}
        <footer className="mt-14 border-t border-neutral-200/80 pt-6 text-center text-xs text-neutral-500">
          <p className="font-medium text-neutral-600">{t.pricesNote}</p>
          <p className="mt-1">{t.allergensNote}</p>
        </footer>
      </main>

      {/* Item Customizer Sheet (Choices, Extras, Per-Item Note) */}
      {canOrder && customizingTarget && (
        <ItemCustomizerModal
          item={customizingTarget.item}
          sectionId={sectionId}
          subTab={customizingTarget.subTab}
          basePrice={customizingTarget.basePrice}
          accent={customizingTarget.accent}
          sectionBadge={customizingTarget.sectionBadge}
          locale={locale}
          onClose={() => setCustomizingTarget(null)}
          onConfirm={(entry, qty) => onAddToCart(entry, qty)}
        />
      )}

      {/* Item Photo Preview Sheet */}
      {photoTarget && photoTarget.item.image && (
        <ItemPhotoModal
          item={photoTarget.item}
          sectionId={sectionId}
          subTab={photoTarget.subTab}
          effectivePrice={photoTarget.effectivePrice}
          accent={photoTarget.accent}
          sectionBadge={photoTarget.sectionBadge}
          hasConfigurator={photoTarget.hasConfigurator}
          isOpen={canOrder}
          dineInOnly={isDineInOnly}
          locale={locale}
          cart={cart}
          onClose={() => setPhotoTarget(null)}
          onAddToCart={onAddToCart}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
          onOpenCustomizer={() => {
            if (typeof photoTarget.effectivePrice === "number") {
              setCustomizingTarget({
                item: photoTarget.item,
                subTab: photoTarget.subTab,
                basePrice: photoTarget.effectivePrice,
                accent: photoTarget.accent,
                sectionBadge: photoTarget.sectionBadge,
              });
            }
            setPhotoTarget(null);
          }}
        />
      )}
    </div>
  );
}

function WineListView({
  wines,
  locale,
  isOpen,
  cart,
  onAddToCart,
  onIncrement,
  onDecrement,
}: {
  wines: WineItem[];
  locale: Locale;
  isOpen: boolean;
  cart: CartItem[];
  onAddToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
}) {
  const t = UI_STRINGS[locale];

  const makeWineDisplayName = (wineName: string, unit: "glass" | "bottle") => ({
    es: `${wineName} (${unit === "glass" ? "Copa" : "Botella"})`,
    en: `${wineName} (${unit === "glass" ? "Glass" : "Bottle"})`,
    fr: `${wineName} (${unit === "glass" ? "Verre" : "Bouteille"})`,
    de: `${wineName} (${unit === "glass" ? "Glas" : "Flasche"})`,
    pt: `${wineName} (${unit === "glass" ? "Taça" : "Garrafa"})`,
    it: `${wineName} (${unit === "glass" ? "Calice" : "Bottiglia"})`,
  });

  const bottled = wines.filter((w) => w.category !== "house");
  const house = wines.filter((w) => w.category === "house");

  return (
    <div className="space-y-8">
      {bottled.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {bottled.map((wine) => (
            <article
              key={wine.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-neutral-200/90 bg-white shadow-xs transition hover:shadow-md"
            >
              {/* Top editorial label & number */}
              <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                <span>{t.wineCategories[wine.category]}</span>
                {wine.number && (
                  <span className="font-mono text-neutral-400">
                    {wine.number}
                  </span>
                )}
              </div>

              {/* Bottle photo stage */}
              {wine.image && (
                <div className="flex h-56 items-center justify-center bg-white px-6 py-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={wine.image}
                    alt={wine.name}
                    className="h-full w-auto object-contain transition duration-500 hover:scale-105"
                  />
                </div>
              )}

              {/* Wine editorial info */}
              <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-2">
                <div>
                  <h3 className="font-display text-lg font-extrabold italic tracking-[0.06em] text-neutral-950">
                    {wine.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-500">
                    {wine.origin[locale]}
                    {wine.volume ? ` · ${wine.volume}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {wine.description[locale]}
                  </p>

                  {wine.pairing && (
                    <p className="mt-3 text-xs text-neutral-700">
                      <span className="font-display font-bold italic uppercase tracking-wider text-neutral-950">
                        {t.pairingLabel}
                      </span>{" "}
                      · {wine.pairing[locale]}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3.5">
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                        {t.glassLabel}
                      </p>
                      <p className="font-display text-base font-bold text-neutral-950">
                        {formatPrice(wine.glassPrice)}
                      </p>
                    </div>
                    {wine.bottlePrice && (
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                          {t.bottleLabel}
                        </p>
                        <p className="font-display text-base font-bold text-neutral-950">
                          {formatPrice(wine.bottlePrice)}
                        </p>
                      </div>
                    )}
                  </div>

                  {isOpen && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(() => {
                        const glassKey = `wine:${wine.id}:glass`;
                        const glassEntry = cart.find((c) => c.key === glassKey);
                        return glassEntry ? (
                          <div className="inline-flex items-center gap-1 rounded-full bg-[#2847B8] px-1.5 py-1 text-white">
                            <button
                              type="button"
                              onClick={() => onDecrement(glassKey)}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-1 font-display text-[11px] font-bold">
                              {glassEntry.quantity} {t.glassLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrement(glassKey)}
                              className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onAddToCart({
                                key: glassKey,
                                sectionId: "drinks",
                                subTab: "wines",
                                nameEs: `${wine.name} (Copa)`,
                                displayName: makeWineDisplayName(
                                  wine.name,
                                  "glass"
                                ),
                                price: wine.glassPrice,
                                sectionLabel: "Vinos",
                              })
                            }
                            className="rounded-full border border-[#2847B8]/25 bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-[#2847B8] transition hover:bg-[#2847B8] hover:text-white"
                          >
                            {t.order.addGlass}
                          </button>
                        );
                      })()}

                      {wine.bottlePrice &&
                        (() => {
                          const bottleKey = `wine:${wine.id}:bottle`;
                          const bottleEntry = cart.find(
                            (c) => c.key === bottleKey
                          );
                          return bottleEntry ? (
                            <div className="inline-flex items-center gap-1 rounded-full bg-[#2847B8] px-1.5 py-1 text-white">
                              <button
                                type="button"
                                onClick={() => onDecrement(bottleKey)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-1 font-display text-[11px] font-bold">
                                {bottleEntry.quantity} {t.bottleLabel}
                              </span>
                              <button
                                type="button"
                                onClick={() => onIncrement(bottleKey)}
                                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                onAddToCart({
                                  key: bottleKey,
                                  sectionId: "drinks",
                                  subTab: "wines",
                                  nameEs: `${wine.name} (Botella)`,
                                  displayName: makeWineDisplayName(
                                    wine.name,
                                    "bottle"
                                  ),
                                  price: wine.bottlePrice!,
                                  sectionLabel: "Vinos",
                                })
                              }
                              className="rounded-full border border-[#2847B8]/25 bg-white px-2.5 py-1 font-display text-[11px] font-semibold text-[#2847B8] transition hover:bg-[#2847B8] hover:text-white"
                            >
                              {t.order.addBottle}
                            </button>
                          );
                        })()}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* House Wines ("De la Casa") */}
      {house.length > 0 && (
        <section className="rounded-3xl border border-neutral-200 bg-[#FAF9F6] p-5 sm:p-7">
          <h3 className="font-display text-xl font-extrabold italic uppercase tracking-[0.14em] text-neutral-950">
            {t.wineCategories.house}
          </h3>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
            {t.glassLabel}
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {house.map((wine) => {
              const glassKey = `wine:${wine.id}:glass`;
              const glassEntry = cart.find((c) => c.key === glassKey);
              return (
                <div
                  key={wine.id}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200/80 bg-white p-4"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-extrabold italic tracking-[0.12em] text-neutral-950">
                        {wine.name}
                      </h4>
                      <span className="font-display text-base font-bold text-neutral-950">
                        {formatPrice(wine.glassPrice)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {wine.description[locale]}
                    </p>
                  </div>
                  {isOpen && (
                    <div className="mt-3 flex justify-end">
                      {glassEntry ? (
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2847B8] px-1.5 py-1 text-white">
                          <button
                            type="button"
                            onClick={() => onDecrement(glassKey)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.25rem] text-center font-display text-xs font-bold">
                            {glassEntry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onIncrement(glassKey)}
                            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onAddToCart({
                              key: glassKey,
                              sectionId: "drinks",
                              subTab: "wines",
                              nameEs: `${wine.name} (Copa)`,
                              displayName: makeWineDisplayName(
                                wine.name,
                                "glass"
                              ),
                              price: wine.glassPrice,
                              sectionLabel: "Vinos",
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-[#2847B8]/25 bg-white px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#2847B8] transition hover:bg-[#2847B8] hover:text-white"
                        >
                          <Plus className="h-3 w-3" />
                          <span>{t.order.add}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-neutral-200/70 pt-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/verde-azzul-logo-dark.png"
              alt="VERDE AZZUL."
              className="h-7 w-auto object-contain mix-blend-multiply"
            />
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
              {t.byGustavo}
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
