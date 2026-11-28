"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock,
  Minus,
  PencilLine,
  Plus,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import {
  FUNK_AM_SCHEDULE_LABEL,
  FUNK_PM_SCHEDULE_LABEL,
  MENU_SECTIONS,
  getBacalarDecimalHour,
  isSectionIdOpen,
  isSectionOpenNow,
} from "@/data/sections";
import { FUNK_MENU_GROUPS } from "@/data/funk-menu";
import { VERDE_AZZUL_MENU_GROUPS } from "@/data/verde-azzul-menu";
import { PIZZAS_MENU_GROUPS } from "@/data/pizzas-menu";
import { DRINKS_MENU_GROUPS, WINE_LIST } from "@/data/drinks-menu";
import type {
  AccentTone,
  CartItem,
  MenuGroup,
  MenuItem,
  SectionId,
  WineItem,
} from "@/types/menu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ItemCustomizerModal } from "./ItemCustomizerModal";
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
  cart,
  onAddToCart,
  onIncrement,
  onDecrement,
}: SectionViewProps) {
  const t = UI_STRINGS[locale];
  const sectionConfig = MENU_SECTIONS.find((s) => s.id === sectionId)!;

  const [switcherOpen, setSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);
  const [funkTab, setFunkTab] = useState<"am" | "pm" | "desserts">("pm");
  const [drinksTab, setDrinksTab] = useState<"wines" | "cocktails" | "fresh">(
    "wines"
  );
  const [customizingTarget, setCustomizingTarget] = useState<{
    item: MenuItem;
    subTab?: string;
    basePrice: number;
    accent: AccentTone;
    sectionBadge: string;
  } | null>(null);

  const isOpen =
    sectionId === "funk"
      ? isSectionIdOpen("funk", now, funkTab)
      : isSectionOpenNow(sectionConfig, now);

  const activeScheduleLabel =
    sectionId === "funk"
      ? funkTab === "am"
        ? FUNK_AM_SCHEDULE_LABEL[locale]
        : FUNK_PM_SCHEDULE_LABEL[locale]
      : sectionConfig.scheduleLabel[locale];

  // Auto-select FUNK AM (< 1:00 PM) vs PM (>= 1:00 PM) once when entering
  const didAutoSelectFunkRef = useRef(false);
  useEffect(() => {
    if (didAutoSelectFunkRef.current) return;
    const decimal = getBacalarDecimalHour(now);
    if (decimal === null) return;
    didAutoSelectFunkRef.current = true;
    setFunkTab(decimal < 13 ? "am" : "pm");
  }, [now]);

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

  // Menu groups: full continuous scroll for VerdeAzzul & Pizzas; underline sub-tabs for FUNK & Drinks
  const activeGroups = useMemo(() => {
    if (sectionId === "funk") {
      return FUNK_MENU_GROUPS.filter((g) => g.subTab === funkTab);
    }
    if (sectionId === "verde-azzul") {
      return VERDE_AZZUL_MENU_GROUPS;
    }
    if (sectionId === "pizzas") {
      return PIZZAS_MENU_GROUPS;
    }
    if (sectionId === "drinks" && drinksTab !== "wines") {
      return DRINKS_MENU_GROUPS.filter((g) => g.subTab === drinksTab);
    }
    return [];
  }, [sectionId, funkTab, drinksTab]);

  const sectionShortLabel = (id: SectionId) => {
    if (id === "funk") return "FUNK";
    if (id === "verde-azzul") return "VerdeAzzul";
    if (id === "pizzas") return "Wood Fire Pizzas";
    return `${t.subTabs.drinksWines} & Drinks`;
  };

  const sectionDotColor = (id: SectionId) => {
    if (id === "funk") return "bg-[#1542D8]";
    if (id === "verde-azzul") return "bg-[#3F7D58]";
    if (id === "pizzas") return "bg-[#C4703F]";
    return "bg-[#2847B8]";
  };

  const headerAccentText =
    sectionId === "funk"
      ? "text-[#1542D8]"
      : sectionId === "verde-azzul"
        ? "text-[#3F7D58]"
        : sectionId === "pizzas"
          ? "text-[#B55426]"
          : "text-[#2847B8]";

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
                  className="absolute left-0 mt-2 w-64 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-1.5 shadow-xl shadow-black/10 z-50"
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

      {/* SECTION-SPECIFIC VISUAL HERO (Clean inline typography instead of badge pills) */}
      {sectionId === "funk" && (
        <section className="mx-auto max-w-3xl">
          <div className="overflow-hidden bg-[#FAF9F6] sm:mx-6 sm:mt-4 sm:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                funkTab === "am"
                  ? "/images/brand/funk-am-banner.png"
                  : "/images/brand/funk-pm-banner.png"
              }
              alt="FUNK Resto-Club"
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 pt-3.5 sm:px-6">
            <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
              <span className={`inline-flex items-center gap-1 font-semibold ${headerAccentText}`}>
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
            {locale !== "en" && (
              <p className="font-script text-base text-[#0B74E8]">
                {t.hotelNote}
              </p>
            )}
          </div>
        </section>
      )}

      {sectionId === "verde-azzul" && (
        <section className="relative mx-auto max-w-3xl overflow-hidden px-4 pb-1 pt-7 sm:px-6 sm:pt-9">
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
            <p className="mt-2.5 text-sm text-neutral-600">
              {sectionConfig.subtitle[locale]}
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
              <span className="inline-flex items-center gap-1 font-semibold text-[#3F7D58]">
                <Clock className="h-3.5 w-3.5" />
                {sectionConfig.scheduleLabel[locale]}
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
        </section>
      )}

      {sectionId === "pizzas" && (
        <section className="mx-auto max-w-3xl px-4 pb-1 pt-5 sm:px-6 sm:pt-7">
          <div className="relative overflow-hidden rounded-3xl border border-[#C4703F]/20 bg-gradient-to-br from-[#FFF8F2] via-white to-[#FFEDE0] p-6 sm:p-8">
            <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
              <span className="inline-flex items-center gap-1 font-semibold text-[#B55426]">
                <Clock className="h-3.5 w-3.5" />
                {sectionConfig.scheduleLabel[locale]}
              </span>
              {isOpen && (
                <>
                  <span className="text-[#C4703F]/40">·</span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {t.servingNow}
                  </span>
                </>
              )}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-neutral-950 sm:text-4xl">
              WOOD FIRE <span className="text-[#C4703F]">FUNKY OVEN</span>
            </h1>
            <p className="mt-1 text-sm text-neutral-600">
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
            <div className="overflow-hidden bg-[#FAF9F6] sm:mx-6 sm:mt-4 sm:rounded-3xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  drinksTab === "cocktails"
                    ? "/images/brand/funk-drinks-banner.png"
                    : "/images/brand/funk-fresh-banner.png"
                }
                alt="FUNK Drinks"
                className="h-auto w-full object-contain"
              />
            </div>
          )}
        </section>
      )}

      {/* Minimal Editorial Underline Tabs — ONLY shown in FUNK & Drinks (zero pill clutter) */}
      {(sectionId === "funk" || sectionId === "drinks") && (
        <nav className="sticky top-[54px] z-30 mt-3 border-b border-neutral-200/80 bg-white/95 backdrop-blur-md">
          <div className="no-scrollbar mx-auto flex max-w-3xl gap-6 overflow-x-auto px-4 sm:px-6">
            {sectionId === "funk" &&
              (
                [
                  ["am", t.subTabs.funkAm],
                  ["pm", t.subTabs.funkPm],
                  ["desserts", t.subTabs.funkDesserts],
                ] as const
              ).map(([key, label]) => {
                const active = funkTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFunkTab(key)}
                    className={`relative shrink-0 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition ${
                      active
                        ? "text-[#1542D8]"
                        : "text-neutral-400 hover:text-neutral-700"
                    }`}
                  >
                    {label}
                    {active && (
                      <span className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#1542D8]" />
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
                    onClick={() => setDrinksTab(key)}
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
      )}

      {/* MENU CONTENT */}
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:px-6">
        {/* Out-of-hours banner: guests can browse freely, ordering opens on schedule */}
        {now !== null && !isOpen && (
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

        {sectionId === "drinks" && drinksTab === "wines" ? (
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
                            className={`font-display text-xl uppercase tracking-[0.14em] sm:text-2xl ${isVerdeAzzul ? "font-medium" : "font-extrabold"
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
                    className={`grid gap-3.5 ${group.items.every((i) => !i.description)
                      ? "sm:grid-cols-2"
                      : "sm:grid-cols-2"
                      }`}
                  >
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
                      const sectionBadge =
                        sectionId === "funk"
                          ? "FUNK"
                          : sectionId === "verde-azzul"
                            ? "VerdeAzzul"
                            : sectionId === "pizzas"
                              ? "Pizzas"
                              : "Bebidas";

                      return (
                        <article
                          key={item.id}
                          className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:shadow-sm ${borderColor} ${isVerdeAzzul ? "bg-white" : subtleBg
                            }`}
                        >
                          <div>
                            <div className="flex items-baseline justify-between gap-3">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <h3
                                  className={`font-display text-base uppercase tracking-[0.09em] ${isVerdeAzzul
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
                                className={`mt-1.5 text-sm leading-relaxed ${isVerdeAzzul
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

                          {/* Quick Order Action — only enabled during section opening hours */}
                          {isOpen && typeof effectivePrice === "number" && (
                            <div className="mt-3.5 flex items-center justify-end gap-1.5 pt-1">
                              {hasConfigurator ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCustomizingTarget({
                                      item,
                                      subTab: group.subTab,
                                      basePrice: effectivePrice,
                                      accent: group.accent,
                                      sectionBadge,
                                    })
                                  }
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
                                    onClick={() =>
                                      setCustomizingTarget({
                                        item,
                                        subTab: group.subTab,
                                        basePrice: effectivePrice,
                                        accent: group.accent,
                                        sectionBadge,
                                      })
                                    }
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
                                    onClick={() =>
                                      setCustomizingTarget({
                                        item,
                                        subTab: group.subTab,
                                        basePrice: effectivePrice,
                                        accent: group.accent,
                                        sectionBadge,
                                      })
                                    }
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

      {/* Item Customizer Sheet (Choices, Tacos Mix & Match, Extras, Per-Item Note) */}
      {isOpen && customizingTarget && (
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
