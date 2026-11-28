"use client";

import { ArrowUpRight, Clock, Flame, Wine } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import { MENU_SECTIONS, isSectionOpenNow } from "@/data/sections";
import type { SectionId } from "@/types/menu";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { FunkSquiggle } from "./BrandMarks";

interface HomeLandingProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  onSelectSection: (section: SectionId) => void;
  now: Date | null;
}

export function HomeLanding({
  locale,
  onLocaleChange,
  onSelectSection,
  now,
}: HomeLandingProps) {
  const t = UI_STRINGS[locale];

  const funkSection = MENU_SECTIONS.find((s) => s.id === "funk")!;
  const vaSection = MENU_SECTIONS.find((s) => s.id === "verde-azzul")!;
  const pizzaSection = MENU_SECTIONS.find((s) => s.id === "pizzas")!;
  const drinksSection = MENU_SECTIONS.find((s) => s.id === "drinks")!;

  const openMap: Record<SectionId, boolean> = {
    funk: isSectionOpenNow(funkSection, now),
    "verde-azzul": isSectionOpenNow(vaSection, now),
    pizzas: isSectionOpenNow(pizzaSection, now),
    drinks: isSectionOpenNow(drinksSection, now),
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-neutral-900">
      {/* Sticky Co-Branded Top Bar */}
      <header className="sticky top-0 z-40 border-b border-neutral-200/70 bg-[#FAF9F6]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/funk-logo-clean.png"
              alt="FUNK Resto-Club"
              className="h-9 w-auto object-contain sm:h-10"
            />
            <span className="h-5 w-px bg-neutral-300" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/verde-azzul-logo.png"
              alt="VERDE AZZUL"
              className="h-6 w-auto object-contain mix-blend-multiply sm:h-7"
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
            <p className="font-script text-xl leading-snug text-[#1542D8] sm:max-w-[230px] sm:text-right sm:text-2xl">
              {t.hotelNote}
            </p>
          </div>
        </section>

        {/* 4 Signature Section Cards */}
        <section
          aria-label={t.heroTitle}
          className="grid gap-5 sm:grid-cols-2"
        >
          {/* 1. FUNK (10:00 AM - 5:00 PM) */}
          <button
            type="button"
            onClick={() => onSelectSection("funk")}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1542D8]/40 hover:shadow-xl hover:shadow-[#1542D8]/10"
          >
            {/* Authentic FUNK spray-paint banner */}
            <div className="relative h-36 w-full overflow-hidden sm:h-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/funk-am-banner.png"
                alt="FUNK Resto-Club"
                className="h-full w-full object-cover object-left transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 pt-4 sm:p-6 sm:pt-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1542D8]/10 px-3 py-1 text-[11px] font-semibold text-[#1542D8]">
                      <Clock className="h-3 w-3" />
                      {funkSection.scheduleLabel[locale]}
                    </span>
                    {openMap.funk && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {t.servingNow}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#1542D8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <h2 className="mt-3.5 font-display text-2xl font-extrabold tracking-wide text-[#1542D8]">
                  FUNK{" "}
                  <span className="font-normal text-[#0B74E8]">am. & pm.</span>
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  {funkSection.subtitle[locale]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                <FunkSquiggle className="h-3.5 w-28 text-[#1542D8]/60" />
                <span className="font-display text-xs font-bold uppercase tracking-widest text-[#1542D8]">
                  {t.exploreMenu}
                </span>
              </div>
            </div>
          </button>

          {/* 2. VERDE AZZUL (5:00 PM - 9:30 PM) */}
          <button
            type="button"
            onClick={() => onSelectSection("verde-azzul")}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#3F7D58]/40 hover:shadow-xl hover:shadow-[#2847B8]/10 sm:p-6"
          >
            {/* Authentic VerdeAzzul brushstroke on top right */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/brand/verde-azzul-brush.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 h-44 w-auto object-contain opacity-90 mix-blend-multiply transition duration-500 group-hover:scale-105"
            />

            <div className="relative z-10 flex items-start justify-between gap-2">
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
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#2847B8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="relative z-10 mt-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/verde-azzul-logo.png"
                alt="VERDE AZZUL"
                className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
              />
              <p className="mt-3 text-sm text-neutral-600">
                {vaSection.subtitle[locale]}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {t.byGustavo}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-neutral-100 pt-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#3F7D58]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2847B8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C4703F]" />
              </div>
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#2847B8]">
                {t.exploreMenu}
              </span>
            </div>
          </button>

          {/* 3. WOOD FIRE FUNKY OVEN · PIZZAS (2:00 PM - 9:30 PM) */}
          <button
            type="button"
            onClick={() => onSelectSection("pizzas")}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#C4703F]/25 bg-gradient-to-br from-[#FFF9F4] via-white to-[#FFF3EB] p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C4703F]/50 hover:shadow-xl hover:shadow-[#C4703F]/10 sm:p-6"
          >
            {/* Decorative warm terracotta glow */}
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#FF6B35]/15 blur-2xl transition duration-500 group-hover:scale-125"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C4703F]/15 px-3 py-1 text-[11px] font-semibold text-[#B55426]">
                  <Clock className="h-3 w-3" />
                  {pizzaSection.scheduleLabel[locale]}
                </span>
                {openMap.pizzas && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {t.servingNow}
                  </span>
                )}
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#B55426] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <div className="relative z-10 mt-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-[#C4703F]">
                <Flame className="h-3.5 w-3.5" />
                <span>Resto Club</span>
              </div>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-neutral-950">
                WOOD FIRE
                <br />
                <span className="text-[#C4703F]">FUNKY OVEN</span>
              </h2>
              <p className="mt-2.5 text-sm text-neutral-600">
                {pizzaSection.subtitle[locale]}
              </p>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#C4703F]/15 pt-4">
              <span className="text-xs font-medium text-neutral-500">
                Pizzas · Panuozzos
              </span>
              <span className="font-display text-xs font-bold uppercase tracking-widest text-[#B55426]">
                {t.exploreMenu}
              </span>
            </div>
          </button>

          {/* 4. VINOS & BEBIDAS (All Day) */}
          <button
            type="button"
            onClick={() => onSelectSection("drinks")}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-neutral-200/80 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2847B8]/40 hover:shadow-xl hover:shadow-[#2847B8]/15"
          >
            {/* Authentic Wine List Art Cover */}
            <div className="relative h-36 w-full overflow-hidden sm:h-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/wines-cover.png"
                alt="Carta de Vinos VerdeAzzul"
                className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/50 via-transparent to-transparent" />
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

                <h2 className="mt-3.5 font-display text-2xl font-extrabold tracking-tight text-neutral-950">
                  {t.subTabs.drinksWines}{" "}
                  <span className="font-light text-neutral-400">&</span>{" "}
                  <span className="text-[#1542D8]">drinks.</span>
                </h2>
                <p className="mt-1.5 text-sm text-neutral-600">
                  {drinksSection.subtitle[locale]}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                <span className="text-xs italic text-neutral-500 line-clamp-1">
                  {t.wineQuote}
                </span>
                <span className="ml-3 shrink-0 font-display text-xs font-bold uppercase tracking-widest text-[#1542D8]">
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
