"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_LOCALE,
  detectBrowserLocale,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import {
  MEAL_PERIOD_LABELS,
  getDefaultVerdeAzzulSubTab,
  isDrinksSubTab,
  isVerdeAzzulSubTab,
  isVerdeAzzulSubTabUnavailable,
} from "@/data/sections";
import { DRINKS_MENU_GROUPS } from "@/data/drinks-menu";
import type {
  CartItem,
  HotelSpotId,
  MenuSubTab,
  SectionId,
} from "@/types/menu";
import { HomeLanding } from "./HomeLanding";
import { SectionView } from "./SectionView";
import { OrderDrawer } from "./OrderDrawer";

const STORAGE_KEY = "verde-azzul-menu-locale";
const LEGACY_LOCALE_KEY = "funk-menu-locale";
const CART_STORAGE_KEY = "verde-azzul-menu-cart";
const VALID_SECTIONS: SectionId[] = ["verde-azzul", "drinks"];

function resolveSectionFromParams(
  params: URLSearchParams,
  now: Date
): { section: SectionId | null; subTab?: MenuSubTab } {
  const rawSection = params.get("section");
  const rawTab = params.get("tab") ?? undefined;

  if (rawSection === "drinks") {
    return {
      section: "drinks",
      subTab: isDrinksSubTab(rawTab) ? rawTab : "wines",
    };
  }
  if (rawSection === "verde-azzul") {
    return {
      section: "verde-azzul",
      subTab: isVerdeAzzulSubTab(rawTab) ? rawTab : getDefaultVerdeAzzulSubTab(now),
    };
  }
  // Backwards compatibility for legacy QR codes pointing to ?section=funk or ?section=pizzas
  if (rawSection === "pizzas") {
    return { section: "verde-azzul", subTab: "pizzas" };
  }
  if (rawSection === "funk") {
    return {
      section: "verde-azzul",
      subTab: rawTab === "pm" ? "funk-pm" : getDefaultVerdeAzzulSubTab(now),
    };
  }
  return { section: null };
}

function parseSpotParam(value: string | null): {
  spot: HotelSpotId | null;
  detail: string;
} {
  if (!value) return { spot: null, detail: "" };
  const v = value.trim().toLowerCase();
  if (v === "muelle" || v === "pier" || v === "dock") {
    return { spot: "pier", detail: "" };
  }
  if (v === "pool" || v === "alberca" || v === "piscina") {
    return { spot: "pool", detail: "" };
  }
  if (v === "lagoon" || v === "laguna" || v === "camastros") {
    return { spot: "lagoon", detail: "" };
  }
  if (v === "daypass" || v === "day-pass" || v === "day_pass") {
    return { spot: "daypass", detail: "" };
  }
  if (v.startsWith("hab-") || v.startsWith("room-")) {
    return { spot: "room", detail: value.replace(/^(hab|room)-/i, "") };
  }
  if (v === "room" || v === "habitacion") {
    return { spot: "room", detail: "" };
  }
  return { spot: "other", detail: value };
}

export function MenuApp() {
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<MenuSubTab | undefined>(
    undefined
  );
  const [now, setNow] = useState<Date | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [spot, setSpot] = useState<HotelSpotId | null>(null);
  const [spotDetail, setSpotDetail] = useState("");

  useEffect(() => {
    const initialNow = new Date();
    setNow(initialNow);

    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (isValidLocale(paramLang)) {
      setLocale(paramLang);
    } else {
      const stored =
        window.localStorage.getItem(STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_LOCALE_KEY);
      if (isValidLocale(stored)) {
        setLocale(stored);
      } else {
        setLocale(detectBrowserLocale());
      }
    }

    const resolved = resolveSectionFromParams(params, initialNow);
    if (resolved.section) {
      setActiveSection(resolved.section);
      setActiveSubTab(resolved.subTab);
    }

    const parsedSpot = parseSpotParam(params.get("spot"));
    if (parsedSpot.spot) {
      setSpot(parsedSpot.spot);
      setSpotDetail(parsedSpot.detail);
    }

    try {
      const savedCart = window.sessionStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) {
          const drinks = DRINKS_MENU_GROUPS.flatMap((group) => group.items);
          setCart(
            parsed
              .filter(
                (item): item is CartItem =>
                  Boolean(item) &&
                  typeof item.key === "string" &&
                  VALID_SECTIONS.includes(item.sectionId as SectionId) &&
                  !(item.sectionId === "verde-azzul" && item.subTab === "kitchen") &&
                  !(
                    item.sectionId === "verde-azzul" &&
                    isVerdeAzzulSubTabUnavailable(item.subTab)
                  )
              )
              .map((item) => {
                if (
                  item.sectionId === "verde-azzul" &&
                  (item.subTab === "breakfast" || item.subTab === "funk-pm")
                ) {
                  return { ...item, sectionLabel: MEAL_PERIOD_LABELS[item.subTab] };
                }
                if (item.sectionId !== "drinks") return item;
                const productKey = item.key.split("|", 1)[0];
                const drink = drinks.find((entry) => productKey === `item:${entry.id}`);
                if (drink?.price === undefined || drink.extras?.length) return item;
                return { ...item, price: drink.price };
              })
          );
        }
      }
    } catch {
      // Ignore storage errors
    }
    setCartReady(true);

    const handlePopState = () => {
      const p = new URLSearchParams(window.location.search);
      const next = resolveSectionFromParams(p, new Date());
      setActiveSection(next.section);
      setActiveSubTab(next.subTab);
    };

    window.addEventListener("popstate", handlePopState);
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!cartReady) return;
    try {
      window.sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, cartReady]);

  const handleAddToCart = (
    item: Omit<CartItem, "quantity">,
    qty = 1
  ) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.key === item.key);
      if (existing) {
        return prev.map((i) =>
          i.key === item.key ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
  };

  const handleUpdateItemNote = (key: string, note: string) => {
    setCart((prev) =>
      prev.map((i) =>
        i.key === key ? { ...i, note: note || undefined } : i
      )
    );
  };

  const handleIncrement = (key: string) => {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i))
    );
  };

  const handleDecrement = (key: string) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleClearCart = () => setCart([]);

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.history.replaceState({}, "", url.toString());
  };

  const handleSelectSection = (
    section: SectionId,
    subTab?: MenuSubTab
  ) => {
    const nextSubTab =
      subTab ??
      (section === activeSection ? activeSubTab : undefined) ??
      (section === "drinks" ? "wines" : getDefaultVerdeAzzulSubTab(new Date()));
    setActiveSection(section);
    setActiveSubTab(nextSubTab);
    const url = new URL(window.location.href);
    url.searchParams.set("section", section);
    url.searchParams.set("tab", nextSubTab);
    window.history.pushState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectSubTab = (subTab: MenuSubTab) => {
    setActiveSubTab(subTab);
    const url = new URL(window.location.href);
    if (activeSection) url.searchParams.set("section", activeSection);
    url.searchParams.set("tab", subTab);
    window.history.replaceState({}, "", url.toString());
  };

  const handleBackHome = () => {
    setActiveSection(null);
    setActiveSubTab(undefined);
    const url = new URL(window.location.href);
    url.searchParams.delete("section");
    url.searchParams.delete("tab");
    window.history.pushState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {activeSection ? (
        <SectionView
          key={activeSection}
          sectionId={activeSection}
          activeSubTab={activeSubTab}
          locale={locale}
          onLocaleChange={handleLocaleChange}
          onSelectSection={handleSelectSection}
          onBackHome={handleBackHome}
          onSelectSubTab={handleSelectSubTab}
          now={now}
          cart={cart}
          onAddToCart={handleAddToCart}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      ) : (
        <HomeLanding
          locale={locale}
          onLocaleChange={handleLocaleChange}
          onSelectSection={handleSelectSection}
          now={now}
        />
      )}

      <OrderDrawer
        locale={locale}
        activeSection={activeSection}
        activeSubTab={activeSubTab}
        now={now}
        items={cart}
        isOpen={drawerOpen}
        onOpen={() => setDrawerOpen(true)}
        onClose={() => setDrawerOpen(false)}
        onGoToDrinks={() => {
          setDrawerOpen(false);
          handleSelectSection("drinks");
        }}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
        onUpdateItemNote={handleUpdateItemNote}
        onClear={handleClearCart}
        spot={spot}
        onSpotChange={setSpot}
        spotDetail={spotDetail}
        onSpotDetailChange={setSpotDetail}
      />
    </>
  );
}
