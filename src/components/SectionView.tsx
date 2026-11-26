"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Clock,
  Search,
  X,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import { MENU_SECTIONS, isSectionOpenNow } from "@/data/sections";
import { FUNK_MENU_GROUPS } from "@/data/funk-menu";
import { VERDE_AZZUL_MENU_GROUPS } from "@/data/verde-azzul-menu";
import { PIZZAS_MENU_GROUPS } from "@/data/pizzas-menu";
import { DRINKS_MENU_GROUPS, WINE_LIST } from "@/data/drinks-menu";
import type {
  AccentTone,
  MenuGroup,
  SectionId,
  WineItem,
} from "@/types/menu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  FunkSquiggle,
  VerdeHeartDivider,
  VerdeLeafIcon,
  VerdeMartiniIcon,
  VerdeMeatIcon,
  VerdeSweetIcon,
  VerdeWaveIcon,
} from "./BrandMarks";

interface SectionViewProps {
  sectionId: SectionId;
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onSelectSection: (section: SectionId) => void;
  onBackHome: () => void;
  now: Date | null;
}

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-MX")}`;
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
  locale,
  onLocaleChange,
  onSelectSection,
  onBackHome,
  now,
}: SectionViewProps) {
  const t = UI_STRINGS[locale];
  const sectionConfig = MENU_SECTIONS.find((s) => s.id === sectionId)!;
  const isOpen = isSectionOpenNow(sectionConfig, now);

  const [search, setSearch] = useState("");
  const [funkTab, setFunkTab] = useState<"am" | "pm" | "desserts">("pm");
  const [vaTab, setVaTab] = useState<"all" | "food" | "desserts">("all");
  const [pizzaTab, setPizzaTab] = useState<"all" | "pizzas" | "panuozzos">("all");
  const [drinksTab, setDrinksTab] = useState<"wines" | "cocktails" | "fresh">("wines");
  const [wineCat, setWineCat] = useState<
    "all" | "sparkling" | "white" | "rose" | "red" | "house"
  >("all");

  const handleSectionSwitch = (next: SectionId) => {
    setSearch("");
    onSelectSection(next);
  };

  // Filtered menu groups for non-wine views
  const activeGroups = useMemo(() => {
    let source: MenuGroup[] = [];
    if (sectionId === "funk") {
      source = FUNK_MENU_GROUPS.filter((g) => g.subTab === funkTab);
    } else if (sectionId === "verde-azzul") {
      source =
        vaTab === "all"
          ? VERDE_AZZUL_MENU_GROUPS
          : VERDE_AZZUL_MENU_GROUPS.filter((g) => g.subTab === vaTab);
    } else if (sectionId === "pizzas") {
      source =
        pizzaTab === "all"
          ? PIZZAS_MENU_GROUPS
          : PIZZAS_MENU_GROUPS.filter((g) => g.subTab === pizzaTab);
    } else if (sectionId === "drinks" && drinksTab !== "wines") {
      source = DRINKS_MENU_GROUPS.filter((g) => g.subTab === drinksTab);
    }

    const q = search.trim().toLowerCase();
    if (!q) return source;

    return source
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => {
          const nameMatch = item.name[locale].toLowerCase().includes(q);
          const descMatch = item.description?.[locale]
            .toLowerCase()
            .includes(q);
          const optMatch = item.options?.some((o) =>
            o[locale].toLowerCase().includes(q)
          );
          return nameMatch || Boolean(descMatch) || Boolean(optMatch);
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [sectionId, funkTab, vaTab, pizzaTab, drinksTab, search, locale]);

  // Filtered wines
  const filteredWines = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WINE_LIST.filter((wine) => {
      if (wineCat !== "all" && wine.category !== wineCat) return false;
      if (!q) return true;
      return (
        wine.name.toLowerCase().includes(q) ||
        wine.origin[locale].toLowerCase().includes(q) ||
        wine.description[locale].toLowerCase().includes(q) ||
        Boolean(wine.pairing?.[locale].toLowerCase().includes(q))
      );
    });
  }, [wineCat, search, locale]);

  const sectionShortLabel = (id: SectionId) => {
    if (id === "funk") return "FUNK";
    if (id === "verde-azzul") return "VerdeAzzul";
    if (id === "pizzas") return "Pizzas";
    return t.subTabs.drinksWines + " & Drinks";
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.backHome}</span>
          </button>

          <LanguageSwitcher
            locale={locale}
            onChange={onLocaleChange}
            ariaLabel={t.languageLabel}
          />
        </div>

        {/* Quick 4-Section Switcher Bar */}
        <div className="border-t border-neutral-100">
          <div className="no-scrollbar mx-auto flex max-w-3xl gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
            {MENU_SECTIONS.map((sec) => {
              const active = sec.id === sectionId;
              const activeClass =
                sec.id === "funk"
                  ? "bg-[#1542D8] text-white"
                  : sec.id === "verde-azzul"
                  ? "bg-[#3F7D58] text-white"
                  : sec.id === "pizzas"
                  ? "bg-[#C4703F] text-white"
                  : "bg-neutral-900 text-white";

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSectionSwitch(sec.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition ${
                    active
                      ? activeClass
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-900"
                  }`}
                >
                  {sectionShortLabel(sec.id)}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* SECTION-SPECIFIC VISUAL HERO */}
      {sectionId === "funk" && (
        <section className="mx-auto max-w-3xl">
          <div className="relative overflow-hidden sm:mt-4 sm:mx-6 sm:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                funkTab === "am"
                  ? "/images/brand/funk-am-banner.png"
                  : "/images/brand/funk-pm-banner.png"
              }
              alt="FUNK Resto-Club"
              className="h-36 w-full object-cover object-left sm:h-48"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1542D8]/10 px-3 py-1 text-xs font-semibold text-[#1542D8]">
                <Clock className="h-3.5 w-3.5" />
                {sectionConfig.scheduleLabel[locale]}
              </span>
              {isOpen && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t.servingNow}
                </span>
              )}
            </div>
            <p className="font-script text-lg text-[#0B74E8]">
              {t.hotelNote}
            </p>
          </div>
        </section>
      )}

      {sectionId === "verde-azzul" && (
        <section className="relative mx-auto max-w-3xl overflow-hidden px-4 pb-2 pt-7 sm:px-6 sm:pt-9">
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
              className="h-14 w-auto object-contain mix-blend-multiply sm:h-16"
            />
            <p className="mt-3 text-sm text-neutral-600">
              {sectionConfig.subtitle[locale]}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F7D58]/10 px-3 py-1 text-xs font-semibold text-[#3F7D58]">
                <Clock className="h-3.5 w-3.5" />
                {sectionConfig.scheduleLabel[locale]}
              </span>
              {isOpen && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t.servingNow}
                </span>
              )}
            </div>
          </div>
        </section>
      )}

      {sectionId === "pizzas" && (
        <section className="mx-auto max-w-3xl px-4 pb-2 pt-6 sm:px-6 sm:pt-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#C4703F]/25 bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFEDE0] p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C4703F]/15 px-3 py-1 text-xs font-semibold text-[#B55426]">
                <Clock className="h-3.5 w-3.5" />
                {sectionConfig.scheduleLabel[locale]}
              </span>
              {isOpen && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-emerald-700 shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {t.servingNow}
                </span>
              )}
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-neutral-950 sm:text-4xl">
              WOOD FIRE <span className="text-[#C4703F]">FUNKY OVEN</span>
            </h1>
            <p className="mt-1.5 text-sm text-neutral-600">
              {t.woodFireSubtitle}
            </p>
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
                </div>
              </div>
            </div>
          ) : (
            <div className="relative overflow-hidden sm:mx-6 sm:mt-4 sm:rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  drinksTab === "cocktails"
                    ? "/images/brand/funk-drinks-banner.png"
                    : "/images/brand/funk-fresh-banner.png"
                }
                alt="FUNK Drinks"
                className="h-36 w-full object-cover object-left sm:h-48"
              />
            </div>
          )}
        </section>
      )}

      {/* Sub-Tabs & Search Controls */}
      <div className="mx-auto max-w-3xl space-y-3 px-4 pt-5 sm:px-6">
        {/* Sub-Tabs */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
          {sectionId === "funk" &&
            (
              [
                ["am", t.subTabs.funkAm],
                ["pm", t.subTabs.funkPm],
                ["desserts", t.subTabs.funkDesserts],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFunkTab(key)}
                className={`shrink-0 rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                  funkTab === key
                    ? "bg-[#1542D8] text-white shadow-sm"
                    : "border border-[#1542D8]/20 bg-white text-[#1542D8] hover:bg-[#1542D8]/5"
                }`}
              >
                {label}
              </button>
            ))}

          {sectionId === "verde-azzul" &&
            (
              [
                ["all", t.subTabs.vaAll],
                ["food", t.subTabs.vaFood],
                ["desserts", t.subTabs.vaDesserts],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setVaTab(key)}
                className={`shrink-0 rounded-full px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider transition ${
                  vaTab === key
                    ? "bg-[#3F7D58] text-white shadow-sm"
                    : "border border-[#3F7D58]/25 bg-white text-[#3F7D58] hover:bg-[#3F7D58]/5"
                }`}
              >
                {label}
              </button>
            ))}

          {sectionId === "pizzas" &&
            (
              [
                ["all", t.subTabs.pizzaAll],
                ["pizzas", t.subTabs.pizzas],
                ["panuozzos", t.subTabs.panuozzos],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPizzaTab(key)}
                className={`shrink-0 rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                  pizzaTab === key
                    ? "bg-[#C4703F] text-white shadow-sm"
                    : "border border-[#C4703F]/25 bg-white text-[#B55426] hover:bg-[#C4703F]/5"
                }`}
              >
                {label}
              </button>
            ))}

          {sectionId === "drinks" &&
            (
              [
                ["wines", t.subTabs.drinksWines],
                ["cocktails", t.subTabs.drinksCocktails],
                ["fresh", t.subTabs.drinksFresh],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setDrinksTab(key)}
                className={`shrink-0 rounded-full px-4 py-2 font-display text-xs font-bold uppercase tracking-wider transition ${
                  drinksTab === key
                    ? "bg-neutral-900 text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
                }`}
              >
                {label}
              </button>
            ))}
        </div>

        {/* Wine Category Filter Pills */}
        {sectionId === "drinks" && drinksTab === "wines" && (
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            {(
              ["all", "sparkling", "white", "rose", "red", "house"] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setWineCat(cat)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                  wineCat === cat
                    ? "bg-[#2847B8] text-white"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70"
                }`}
              >
                {t.wineCategories[cat]}
              </button>
            ))}
          </div>
        )}

        {/* Search Input */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-2xl border border-neutral-200 bg-[#FAF9F6] py-2.5 pl-10 pr-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#1542D8]/50 focus:bg-white focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label={t.clearFilters}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* MENU CONTENT */}
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-7 sm:px-6">
        {sectionId === "drinks" && drinksTab === "wines" ? (
          <WineListView
            wines={filteredWines}
            locale={locale}
            onClear={() => {
              setSearch("");
              setWineCat("all");
            }}
          />
        ) : activeGroups.length === 0 ? (
          <EmptyState
            title={t.noResultsTitle}
            subtitle={t.noResultsSubtitle}
            clearLabel={t.clearFilters}
            onClear={() => setSearch("")}
          />
        ) : (
          <div className="space-y-10">
            {activeGroups.map((group) => {
              const titleColor = ACCENT_TEXT[group.accent];
              const borderColor = ACCENT_BORDER[group.accent];
              const subtleBg = ACCENT_SUBTLE_BG[group.accent];
              const isVerdeAzzul = sectionId === "verde-azzul";
              const isFunk = sectionId === "funk" || sectionId === "drinks";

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
                        {!(isVerdeAzzul && group.subTab === "food") && (
                          <h2
                            className={`font-display text-xl uppercase tracking-[0.14em] sm:text-2xl ${
                              isVerdeAzzul ? "font-medium" : "font-extrabold"
                            } ${titleColor}`}
                          >
                            {group.name[locale]}
                          </h2>
                        )}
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
                      <p className="mt-1 text-xs text-neutral-500">
                        {group.subtitle[locale]}
                      </p>
                    )}
                  </div>

                  {/* Items List */}
                  <div
                    className={`grid gap-3.5 ${
                      group.items.every((i) => !i.description)
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-2"
                    }`}
                  >
                    {group.items.map((item) => (
                      <article
                        key={item.id}
                        className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:shadow-sm ${borderColor} ${
                          isVerdeAzzul ? "bg-white" : subtleBg
                        }`}
                      >
                        <div>
                          <div className="flex items-baseline justify-between gap-3">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <h3
                                className={`font-display text-base uppercase tracking-[0.09em] ${
                                  isVerdeAzzul
                                    ? "font-medium"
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
                            </div>
                            {typeof item.price === "number" && (
                              <span
                                className={`shrink-0 font-display text-base font-bold ${titleColor}`}
                              >
                                {formatPrice(item.price)}
                              </span>
                            )}
                          </div>

                          {item.description && (
                            <p
                              className={`mt-1.5 text-sm leading-relaxed ${
                                isVerdeAzzul
                                  ? `${titleColor} opacity-85`
                                  : isFunk
                                  ? "text-[#1542D8]/85"
                                  : "text-neutral-600"
                              }`}
                            >
                              {item.description[locale]}
                            </p>
                          )}

                          {/* Options list (e.g. Tacos) */}
                          {item.options && item.options.length > 0 && (
                            <div className="mt-2.5 space-y-1 border-t border-neutral-200/70 pt-2">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                {t.optionsLabel}
                              </p>
                              <ul className="space-y-0.5 text-xs font-medium text-[#1542D8]">
                                {item.options.map((opt, idx) => (
                                  <li key={idx}>· {opt[locale]}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Extras list (e.g. Chilaquiles add-ons) */}
                          {item.extras && item.extras.length > 0 && (
                            <div className="mt-3 space-y-1 rounded-xl bg-white/90 p-2.5 border border-[#0B74E8]/15">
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
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}

            {/* Authentic decorative closing motif */}
            {sectionId === "funk" && (
              <div className="flex justify-center pt-2">
                <FunkSquiggle className="h-4 w-48 text-[#1542D8]/70" />
              </div>
            )}
            {sectionId === "verde-azzul" && (
              <div className="flex flex-col items-center gap-2 pt-4">
                <VerdeHeartDivider className="h-6 w-28 text-[#3F7D58]" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-400">
                  {t.byGustavo}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Section Footer */}
        <footer className="mt-14 border-t border-neutral-200/80 pt-6 text-center text-xs text-neutral-500">
          <p className="font-medium text-neutral-600">{t.pricesNote}</p>
          <p className="mt-1">{t.allergensNote}</p>
        </footer>
      </main>
    </div>
  );
}

function WineListView({
  wines,
  locale,
  onClear,
}: {
  wines: WineItem[];
  locale: Locale;
  onClear: () => void;
}) {
  const t = UI_STRINGS[locale];

  if (wines.length === 0) {
    return (
      <EmptyState
        title={t.noResultsTitle}
        subtitle={t.noResultsSubtitle}
        clearLabel={t.clearFilters}
        onClear={onClear}
      />
    );
  }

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

                <div className="mt-5 flex items-center gap-6 border-t border-neutral-100 pt-3.5">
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
            {house.map((wine) => (
              <div
                key={wine.id}
                className="rounded-2xl border border-neutral-200/80 bg-white p-4"
              >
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
            ))}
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

function EmptyState({
  title,
  subtitle,
  clearLabel,
  onClear,
}: {
  title: string;
  subtitle: string;
  clearLabel: string;
  onClear: () => void;
}) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-[#FAF9F6] px-6 py-12 text-center">
      <p className="font-display text-lg font-bold text-neutral-900">{title}</p>
      <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-full bg-neutral-900 px-5 py-2 text-xs font-semibold text-white transition hover:bg-neutral-700"
      >
        {clearLabel}
      </button>
    </div>
  );
}
