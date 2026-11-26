"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_LOCALE,
  detectBrowserLocale,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import type { SectionId } from "@/types/menu";
import { HomeLanding } from "./HomeLanding";
import { SectionView } from "./SectionView";

const STORAGE_KEY = "funk-menu-locale";
const VALID_SECTIONS: SectionId[] = ["funk", "verde-azzul", "pizzas", "drinks"];

function isValidSection(value: string | null): value is SectionId {
  return Boolean(value && VALID_SECTIONS.includes(value as SectionId));
}

export function MenuApp() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (isValidLocale(paramLang)) {
      setLocale(paramLang);
    } else {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (isValidLocale(stored)) {
        setLocale(stored);
      } else {
        setLocale(detectBrowserLocale());
      }
    }

    const paramSection = params.get("section");
    if (isValidSection(paramSection)) {
      setActiveSection(paramSection);
    }

    const handlePopState = () => {
      const p = new URLSearchParams(window.location.search);
      const sec = p.get("section");
      setActiveSection(isValidSection(sec) ? sec : null);
    };

    window.addEventListener("popstate", handlePopState);
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.clearInterval(timer);
    };
  }, []);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url.toString());
  };

  const handleSelectSection = (section: SectionId) => {
    setActiveSection(section);
    const url = new URL(window.location.href);
    url.searchParams.set("section", section);
    window.history.pushState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackHome = () => {
    setActiveSection(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("section");
    window.history.pushState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (activeSection) {
    return (
      <SectionView
        sectionId={activeSection}
        locale={locale}
        onLocaleChange={handleLocaleChange}
        onSelectSection={handleSelectSection}
        onBackHome={handleBackHome}
        now={now}
      />
    );
  }

  return (
    <HomeLanding
      locale={locale}
      onLocaleChange={handleLocaleChange}
      onSelectSection={handleSelectSection}
      now={now}
    />
  );
}
