"use client";

import { ArrowUpRight, Clock, Wine } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import {
  MEAL_PERIOD_LABELS,
  MENU_SECTIONS,
  VERDE_AZZUL_SUBTAB_SCHEDULES,
  isSectionIdOpen,
  isSectionOpenNow,
} from "@/data/sections";
import type { SectionId, VerdeAzzulSubTab } from "@/types/menu";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HomeLandingProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onSelectSection: (section: SectionId, subTab?: VerdeAzzulSubTab) => void;
  now: Date | null;
}

export function HomeLanding({
  locale,
  onLocaleChange,
  onSelectSection,
  now,
}: HomeLandingProps) {
  const t = UI_STRINGS[locale];

  const vaSection = MENU_SECTIONS.find((s) => s.id === "verde-azzul")!;
  const drinksSection = MENU_SECTIONS.find((s) => s.id === "drinks")!;

  const openMap: Record<SectionId, boolean> = {
    "verde-azzul": isSectionOpenNow(vaSection, now),
    drinks: isSectionOpenNow(drinksSection, now),
  };

  const foodScheduleRows: {
    key: VerdeAzzulSubTab;
    label: string;
    hours: string;
    open: boolean;
    unavailable?: boolean;
  }[] = [
    {
      key: "breakfast",
      label: MEAL_PERIOD_LABELS.breakfast,
      hours: VERDE_AZZUL_SUBTAB_SCHEDULES.breakfast.scheduleLabel[locale],
      open: isSectionIdOpen("verde-azzul", now, "breakfast"),
      unavailable: VERDE_AZZUL_SUBTAB_SCHEDULES.breakfast.temporarilyUnavailable,
    },
    {
      key: "funk-pm",
      label: MEAL_PERIOD_LABELS["funk-pm"],
      hours: VERDE_AZZUL_SUBTAB_SCHEDULES["funk-pm"].scheduleLabel[locale],
      open: isSectionIdOpen("verde-azzul", now, "funk-pm"),
      unavailable: VERDE_AZZUL_SUBTAB_SCHEDULES["funk-pm"].temporarilyUnavailable,
    },
    {
      key: "kitchen",
      label: t.subTabs.vaKitchen,
      hours: VERDE_AZZUL_SUBTAB_SCHEDULES.kitchen.scheduleLabel[locale],
      open: isSectionIdOpen("verde-azzul", now, "kitchen"),
      unavailable: VERDE_AZZUL_SUBTAB_SCHEDULES.kitchen.temporarilyUnavailable,
    },
    {
      key: "pizzas",
      label: t.subTabs.vaPizzas,
      hours: VERDE_AZZUL_SUBTAB_SCHEDULES.pizzas.scheduleLabel[locale],
      open: isSectionIdOpen("verde-azzul", now, "pizzas"),
      unavailable: VERDE_AZZUL_SUBTAB_SCHEDULES.pizzas.temporarilyUnavailable,
    },
    {
      key: "desserts",
      label: t.subTabs.vaDesserts,
      hours: VERDE_AZZUL_SUBTAB_SCHEDULES.desserts.scheduleLabel[locale],
      open: isSectionIdOpen("verde-azzul", now, "desserts"),
      unavailable: VERDE_AZZUL_SUBTAB_SCHEDULES.desserts.temporarilyUnavailable,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900">
      {/* Sticky Unified VerdeAzzul Top Bar */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-[#FAF9F6]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/verde-azzul-logo.png"
              alt="VERDE AZZUL"
              className="h-7 w-auto object-contain mix-blend-multiply sm:h-8"
            />
          </div>

          <LanguageSwitcher
            locale={locale}
            onChange={onLocaleChange}
            ariaLabel={t.languageLabel}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 pb-28 pt-8 sm:px-6 sm:pt-12">
        {/* Hero Intro */}
        <section className="relative mb-8 sm:mb-10">
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-[#3F7D58]">
            {t.heroKicker}
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t.heroSubtitle}
              </p>
            </div>
            <p className="font-script text-xl leading-snug text-[#2847B8] sm:max-w-[240px] sm:text-right sm:text-2xl">
              {t.hotelNote}
            </p>
          </div>
        </section>

        {/* 2 Unified Signature Cards: VERDE AZZUL & DRINKS */}
        <section
          aria-label={t.heroTitle}
          className="grid gap-5 sm:grid-cols-2"
        >
          {/* 1. VERDE AZZUL (Desayunos · Comida & Cena · Pizzas · Postres) */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#3F7D58]/40 hover:shadow-xl hover:shadow-[#3F7D58]/10">
            <button
              type="button"
              onClick={() => onSelectSection("verde-azzul")}
              className="flex flex-1 flex-col text-left"
            >
              {/* Authentic VerdeAzzul Cover Artwork */}
              <div className="relative h-48 w-full overflow-hidden sm:h-52">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/brand/verde-azzul-cover.jpg?v=orig"
                  alt="VERDE AZZUL"
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/45 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 pt-4 sm:p-6 sm:pt-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3F7D58]/10 px-3 py-1 text-[11px] font-semibold text-[#3F7D58]">
                        <Clock className="h-3 w-3" />
                        {vaSection.scheduleLabel[locale]}
                      </span>
                      {openMap["verde-azzul"] && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {t.servingNow}
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#3F7D58] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/brand/verde-azzul-logo.png"
                    alt="VERDE AZZUL"
                    className="mt-4 h-10 w-auto object-contain mix-blend-multiply sm:h-11"
                  />
                  <p className="mt-2 text-sm text-neutral-600">
                    {vaSection.subtitle[locale]}
                  </p>
                </div>
              </div>
            </button>

            {/* Quick Sub-Menu Schedule Shortcuts */}
            <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-neutral-100 bg-[#FAF9F6] p-2">
                {foodScheduleRows.map((row) => (
                  <button
                    key={row.key}
                    type="button"
                    onClick={() => onSelectSection("verde-azzul", row.key)}
                    className={`flex flex-col rounded-xl bg-white/90 px-2.5 py-2 text-left transition hover:bg-white hover:shadow-2xs ${
                      row.unavailable ? "opacity-60" : ""
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-display text-[11px] font-bold text-neutral-900">
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          row.open ? "bg-emerald-500" : "bg-neutral-300"
                        }`}
                      />
                      <span className="truncate">{row.label}</span>
                    </span>
                    <span
                      className={`mt-0.5 pl-3 text-[10px] ${
                        row.unavailable
                          ? "font-medium text-amber-700"
                          : "text-neutral-500"
                      }`}
                    >
                      {row.unavailable ? t.temporarilyUnavailable : row.hours}
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onSelectSection("verde-azzul")}
                className="mt-4 flex w-full items-center justify-between border-t border-neutral-100 pt-4 text-left"
              >
                <span className="text-xs italic text-neutral-500 line-clamp-1">
                  {t.foodQuote}
                </span>
                <span className="ml-3 shrink-0 font-display text-xs font-bold uppercase tracking-widest text-[#3F7D58]">
                  {t.exploreMenu}
                </span>
              </button>
            </div>
          </div>

          {/* 2. VINOS & BEBIDAS (Todo el día) */}
          <button
            type="button"
            onClick={() => onSelectSection("drinks")}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2847B8]/40 hover:shadow-xl hover:shadow-[#2847B8]/15"
          >
            {/* VerdeAzzul Signature Drinks Cover */}
            <div className="relative h-48 w-full overflow-hidden bg-neutral-100 sm:h-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/drinks-cover.jpg?v=orig"
                alt="Vinos y Bebidas VerdeAzzul"
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 pt-4 sm:p-6 sm:pt-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2847B8]/10 px-3 py-1 text-[11px] font-semibold text-[#2847B8]">
                      <Wine className="h-3 w-3" />
                      {drinksSection.scheduleLabel[locale]}
                    </span>
                    {openMap.drinks && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {t.servingNow}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#2847B8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-neutral-950">
                  {t.subTabs.drinksWines}{" "}
                  <span className="font-light text-neutral-400">&amp;</span>{" "}
                  <span className="text-[#2847B8]">drinks.</span>
                </h2>
                <p className="mt-2 text-sm text-neutral-600">
                  {drinksSection.subtitle[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-neutral-200/80 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                    {t.subTabs.drinksWines}
                  </span>
                  <span className="rounded-full border border-neutral-200/80 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                    {t.subTabs.drinksCocktails}
                  </span>
                  <span className="rounded-full border border-neutral-200/80 bg-[#FAF9F6] px-2.5 py-1 text-[11px] font-medium text-neutral-600">
                    {t.subTabs.drinksFresh}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                <span className="text-xs italic text-neutral-500 line-clamp-1">
                  {t.wineQuote}
                </span>
                <span className="ml-3 shrink-0 font-display text-xs font-bold uppercase tracking-widest text-[#2847B8]">
                  {t.exploreMenu}
                </span>
              </div>
            </div>
          </button>
        </section>

        {/* Subtle Footer */}
        <footer className="mt-12 border-t border-neutral-200/80 pt-6 text-center text-xs text-neutral-500">
          <p className="font-medium text-neutral-600">{t.pricesNote}</p>
          <p className="mt-1">{t.allergensNote}</p>
        </footer>
      </main>
    </div>
  );
}
