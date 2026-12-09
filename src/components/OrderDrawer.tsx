"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Banknote,
  Clock,
  ConciergeBell,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  PencilLine,
  Plus,
  ShoppingBag,
  Trash2,
  Wine,
  X,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { LOCALE_META } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import { isSectionIdOpen } from "@/data/sections";
import type { CartItem, HotelSpotId, SectionId } from "@/types/menu";

const RECEPTION_WHATSAPP = "529833140001";

const SPOT_IDS: HotelSpotId[] = [
  "pier",
  "pool",
  "lagoon",
  "room",
  "daypass",
  "other",
];

const SPOT_LABELS_ES: Record<HotelSpotId, string> = {
  pier: "Muelle",
  pool: "Alberca / Pool",
  lagoon: "Camastros / Laguna",
  room: "Habitación",
  daypass: "Day Pass",
  other: "Otro lugar",
};

interface ThemePalette {
  barBorder: string;
  barShadow: string;
  badgeBg: string;
  ctaBg: string;
  ctaHover: string;
  accentText: string;
  chipActive: string;
  ringFocus: string;
}

const SECTION_THEMES: Record<SectionId | "home", ThemePalette> = {
  home: {
    barBorder: "border-[#3F7D58]/25",
    barShadow: "shadow-[0_14px_38px_-12px_rgba(63,125,88,0.24)]",
    badgeBg: "bg-[#3F7D58]/12 text-[#3F7D58]",
    ctaBg: "bg-[#3F7D58] text-white",
    ctaHover: "hover:bg-[#336647]",
    accentText: "text-[#3F7D58]",
    chipActive: "border-[#3F7D58] bg-[#3F7D58] text-white",
    ringFocus: "focus:border-[#3F7D58]",
  },
  "verde-azzul": {
    barBorder: "border-[#3F7D58]/25",
    barShadow: "shadow-[0_14px_38px_-12px_rgba(63,125,88,0.24)]",
    badgeBg: "bg-[#3F7D58]/12 text-[#3F7D58]",
    ctaBg: "bg-[#3F7D58] text-white",
    ctaHover: "hover:bg-[#336647]",
    accentText: "text-[#3F7D58]",
    chipActive: "border-[#3F7D58] bg-[#3F7D58] text-white",
    ringFocus: "focus:border-[#3F7D58]",
  },
  drinks: {
    barBorder: "border-[#2847B8]/25",
    barShadow: "shadow-[0_14px_38px_-12px_rgba(40,71,184,0.26)]",
    badgeBg: "bg-[#2847B8]/10 text-[#2847B8]",
    ctaBg: "bg-[#2847B8] text-white",
    ctaHover: "hover:bg-[#1E3692]",
    accentText: "text-[#2847B8]",
    chipActive: "border-[#2847B8] bg-[#2847B8] text-white",
    ringFocus: "focus:border-[#2847B8]",
  },
};

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-MX")}`;
}

interface OrderDrawerProps {
  locale: Locale;
  activeSection: SectionId | null;
  activeSubTab?: string;
  now: Date | null;
  items: CartItem[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onGoToDrinks: () => void;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  onRemove: (key: string) => void;
  onUpdateItemNote: (key: string, note: string) => void;
  onClear: () => void;
  spot: HotelSpotId | null;
  onSpotChange: (spot: HotelSpotId) => void;
  spotDetail: string;
  onSpotDetailChange: (val: string) => void;
}

export function OrderDrawer({
  locale,
  activeSection,
  activeSubTab,
  now,
  items,
  isOpen,
  onOpen,
  onClose,
  onGoToDrinks,
  onIncrement,
  onDecrement,
  onRemove,
  onUpdateItemNote,
  onClear,
  spot,
  onSpotChange,
  spotDetail,
  onSpotDetailChange,
}: OrderDrawerProps) {
  const t = UI_STRINGS[locale];
  const theme = SECTION_THEMES[activeSection ?? "home"];
  const [guestName, setGuestName] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [didPrefillRoom, setDidPrefillRoom] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash" | null>(
    null
  );
  const [notes, setNotes] = useState("");
  const [openNoteKeys, setOpenNoteKeys] = useState<Record<string, boolean>>({});

  // Prefill room once if QR passed ?spot=hab-4, while still letting guest clear or edit it freely
  useEffect(() => {
    if (!didPrefillRoom && spot === "room" && spotDetail) {
      setRoomNumber(spotDetail);
      setDidPrefillRoom(true);
    }
  }, [didPrefillRoom, spot, spotDetail]);

  // Escape key close + body scroll lock when drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const requiresRoom = Boolean(spot && spot !== "daypass");

  const buildLocationEs = () => {
    if (!spot) return null;
    const base = SPOT_LABELS_ES[spot];
    const extra = spotDetail.trim();
    if (spot === "other" && extra) {
      return `${base}: ${extra}`;
    }
    return base;
  };

  const isItemOpen = (item: CartItem, refDate: Date | null) => {
    if (!item.sectionId) return false;
    return isSectionIdOpen(item.sectionId, refDate, item.subTab);
  };

  const handleSendWhatsApp = () => {
    const freshNow = new Date();
    if (items.length === 0 || items.some((i) => !isItemOpen(i, freshNow))) {
      return;
    }

    const locationEs = buildLocationEs();
    const lines: string[] = [];

    lines.push("🍽️ *Nuevo pedido · VerdeAzzul · Hotel BoaBoa*");
    if (locationEs) {
      lines.push(`📍 *Ubicación:* ${locationEs}`);
    }
    if (requiresRoom && roomNumber.trim()) {
      lines.push(`🚪 *Habitación:* ${roomNumber.trim()}`);
    }
    if (guestName.trim()) {
      lines.push(`👤 *Nombre:* ${guestName.trim()}`);
    }
    if (paymentMethod) {
      lines.push(
        paymentMethod === "card"
          ? "💳 *Pago:* Tarjeta"
          : "💵 *Pago:* Efectivo"
      );
    }
    lines.push(`🌐 *Idioma:* ${LOCALE_META[locale].shortLabel}`);
    lines.push("");

    for (const item of items) {
      const lineTotal = item.price * item.quantity;
      const detailsPart = item.detailsEs ? ` [${item.detailsEs}]` : "";
      lines.push(
        `• ${item.quantity}x ${item.nameEs}${detailsPart} (${item.sectionLabel}) — ${formatPrice(lineTotal)} MXN`
      );
      if (item.note && item.note.trim()) {
        lines.push(`   ↳ _Nota: ${item.note.trim()}_`);
      }
    }
    lines.push("");
    lines.push(`*Total estimado: ${formatPrice(totalAmount)} MXN*`);

    if (notes.trim()) {
      lines.push("");
      lines.push(`📝 *Notas:* ${notes.trim()}`);
    }

    const url = `https://wa.me/${RECEPTION_WHATSAPP}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const needsOtherDetail = spot === "other" && spotDetail.trim().length === 0;
  const hasName = guestName.trim().length > 0;
  const hasRoom = !requiresRoom || roomNumber.trim().length > 0;
  const hasPayment = paymentMethod !== null;
  const hasDrink = items.some((item) => item.sectionId === "drinks");
  const hasClosedItems = items.some((item) => !isItemOpen(item, now));
  const isDineInOnlyView =
    activeSection === "verde-azzul" && activeSubTab === "kitchen";
  const isCurrentSectionOpen =
    activeSection !== null &&
    !isDineInOnlyView &&
    isSectionIdOpen(activeSection, now, activeSubTab);
  const canSendOrder =
    items.length > 0 &&
    !hasClosedItems &&
    Boolean(spot) &&
    !needsOtherDetail &&
    hasName &&
    hasRoom &&
    hasPayment;

  const showFloatingBar = totalCount > 0 || isCurrentSectionOpen;

  return (
    <>
      {/* Floating Bottom Order Bar */}
      {showFloatingBar && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-4 pt-2 sm:px-6">
          <div className="mx-auto flex max-w-3xl justify-end">
            {totalCount > 0 ? (
              <button
                type="button"
                onClick={onOpen}
                className={`pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full px-4 py-3.5 shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] sm:w-auto sm:min-w-[320px] ${theme.ctaBg} ${theme.ctaHover} ${theme.barShadow}`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-6 min-w-[1.5rem] shrink-0 items-center justify-center rounded-full bg-white/20 px-1.5 font-display text-xs font-extrabold text-white">
                    {totalCount}
                  </span>
                  <span className="truncate font-display text-sm font-bold tracking-wide text-white">
                    {t.order.barCta}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap border-l border-white/20 pl-3 font-display text-sm font-extrabold text-white">
                  <span>{formatPrice(totalAmount)}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-90" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpen}
                className={`pointer-events-auto inline-flex items-center gap-2 rounded-full px-5 py-3 text-white shadow-xl ring-2 ring-white/80 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${theme.ctaBg} ${theme.ctaHover} ${theme.barShadow}`}
              >
                <ConciergeBell className="h-4 w-4 shrink-0" />
                <span className="whitespace-nowrap font-display text-xs font-bold tracking-wide">
                  {t.order.emptyBarCta}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Order Drawer / Bottom Sheet */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.order.drawerTitle}
          className="fixed inset-0 z-50 flex items-end justify-center bg-neutral-950/45 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={onClose}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] border border-neutral-200/80 bg-[#FAF9F6] text-neutral-900 shadow-2xl sm:rounded-[28px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-neutral-200/70 bg-white px-5 py-4">
              <div>
                <p
                  className={`font-display text-[10px] font-bold uppercase tracking-[0.22em] ${theme.accentText}`}
                >
                  VerdeAzzul · Hotel BoaBoa · Bacalar
                </p>
                <h2 className="mt-0.5 font-display text-lg font-extrabold text-neutral-950">
                  {t.order.drawerTitle}
                </h2>
                <p className="mt-0.5 text-xs text-neutral-500">
                  {t.order.drawerSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.close}
                className="rounded-full border border-neutral-200 bg-white p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {/* Cart Items or Empty State */}
              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300/80 bg-white px-4 py-6 text-center">
                  <ShoppingBag className="mx-auto h-7 w-7 text-neutral-400" />
                  <p className="mt-2 font-display text-sm font-bold text-neutral-900">
                    {t.order.emptyCartTitle}
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {t.order.emptyCartSubtitle}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {t.order.itemsCount(totalCount)}
                    </span>
                    <button
                      type="button"
                      onClick={onClear}
                      className="text-xs font-medium text-neutral-400 transition hover:text-red-600"
                    >
                      {t.order.clearCart}
                    </button>
                  </div>

                  {items.map((item) => {
                    const itemOpen = isItemOpen(item, now);
                    const showNoteInput =
                      Boolean(openNoteKeys[item.key]) || Boolean(item.note);
                    return (
                      <div
                        key={item.key}
                        className={`rounded-2xl border bg-white px-3.5 py-2.5 ${
                          itemOpen
                            ? "border-neutral-200/80"
                            : "border-amber-300 bg-amber-50/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <p className="font-display text-sm font-bold text-neutral-900">
                                {item.displayName[locale]}
                              </p>
                              {!itemOpen && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                                  <Clock className="h-2.5 w-2.5" />
                                  {t.closedNow}
                                </span>
                              )}
                            </div>
                            {item.detailsLocalized?.[locale] && (
                              <p className="mt-0.5 text-xs font-medium text-neutral-600">
                                {item.detailsLocalized[locale]}
                              </p>
                            )}
                            <p className="mt-0.5 text-xs text-neutral-500">
                              {item.sectionLabel} ·{" "}
                              <span
                                className={`font-semibold ${theme.accentText}`}
                              >
                                {formatPrice(item.price * item.quantity)}
                              </span>
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onDecrement(item.key)}
                              aria-label="-"
                              className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-[#FAF9F6] text-neutral-700 transition hover:bg-neutral-100"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center font-display text-sm font-bold text-neutral-900">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrement(item.key)}
                              aria-label="+"
                              className={`flex h-7 w-7 items-center justify-center rounded-full transition ${theme.ctaBg} ${theme.ctaHover}`}
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onRemove(item.key)}
                              aria-label="remove"
                              className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-neutral-400 transition hover:bg-red-50 hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Inline Per-Item Comment ("sin mayonesa", etc.) */}
                        <div className="mt-2 border-t border-neutral-100 pt-2">
                          {showNoteInput ? (
                            <input
                              type="text"
                              value={item.note ?? ""}
                              onChange={(e) =>
                                onUpdateItemNote(item.key, e.target.value)
                              }
                              placeholder={t.order.itemNotePlaceholder}
                              className="w-full rounded-xl border border-neutral-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:outline-none"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setOpenNoteKeys((prev) => ({
                                  ...prev,
                                  [item.key]: true,
                                }))
                              }
                              className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 transition hover:text-neutral-700"
                            >
                              <PencilLine className="h-3 w-3" />
                              <span>{t.order.addItemNote}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Drink Upsell Prompt when no drink/wine is in the cart */}
                  {!hasDrink && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#2847B8]/20 bg-[#2847B8]/[0.04] px-3.5 py-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2847B8]/10 text-[#2847B8]">
                          <Wine className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-xs font-bold text-neutral-900">
                            {t.order.addDrinkTitle}
                          </p>
                          <p className="truncate text-[11px] text-neutral-500">
                            {t.order.addDrinkSubtitle}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onGoToDrinks}
                        className="shrink-0 rounded-full bg-[#2847B8] px-3 py-1.5 font-display text-[11px] font-bold text-white transition hover:bg-[#1E3692]"
                      >
                        {t.order.addDrinkCta}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Location Selector */}
              <div className="space-y-2.5">
                <label className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-neutral-700">
                  <MapPin className={`h-3.5 w-3.5 ${theme.accentText}`} />
                  {t.order.whereAreYou}
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SPOT_IDS.map((id) => {
                    const active = spot === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onSpotChange(id)}
                        className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                          active
                            ? `${theme.chipActive} shadow-xs`
                            : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                        }`}
                      >
                        {t.order.spots[id]}
                      </button>
                    );
                  })}
                </div>

                {spot === "other" && (
                  <input
                    type="text"
                    value={spotDetail}
                    onChange={(e) => onSpotDetailChange(e.target.value)}
                    placeholder={t.order.otherSpotPlaceholder}
                    className={`w-full rounded-2xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${theme.ringFocus}`}
                  />
                )}
              </div>

              {/* Required Name & Room (for non-Day Pass) + Optional Notes */}
              <div className="space-y-3">
                <div
                  className={`grid gap-3 ${
                    requiresRoom ? "sm:grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-neutral-600">
                      {t.order.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t.order.namePlaceholder}
                      className={`w-full rounded-2xl border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${theme.ringFocus}`}
                    />
                  </div>

                  {requiresRoom && (
                    <div className="space-y-1">
                      <label className="text-[11px] font-semibold text-neutral-600">
                        {t.order.roomLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={roomNumber}
                        onChange={(e) => setRoomNumber(e.target.value)}
                        placeholder={t.order.roomPlaceholder}
                        className={`w-full rounded-2xl border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${theme.ringFocus}`}
                      />
                    </div>
                  )}
                </div>

                {/* Required Payment Method */}
                <div className="space-y-1.5">
                  <div>
                    <label className="text-[11px] font-semibold text-neutral-600">
                      {t.order.paymentLabel}
                    </label>
                    <p className="text-[11px] text-neutral-400">
                      {t.order.paymentHint}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                        paymentMethod === "card"
                          ? `${theme.chipActive} shadow-xs`
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      <CreditCard className="h-3.5 w-3.5" />
                      <span>{t.order.paymentCard}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("cash")}
                      className={`inline-flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${
                        paymentMethod === "cash"
                          ? `${theme.chipActive} shadow-xs`
                          : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                      }`}
                    >
                      <Banknote className="h-3.5 w-3.5" />
                      <span>{t.order.paymentCash}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-neutral-500">
                    {t.order.notesLabel}
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.order.notesPlaceholder}
                    className={`w-full rounded-2xl border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none ${theme.ringFocus}`}
                  />
                </div>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="border-t border-neutral-200/70 bg-white px-5 py-4">
              {items.length > 0 && (
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-xs font-medium text-neutral-500">
                    {t.order.totalLabel}
                  </span>
                  <span className="font-display text-xl font-extrabold text-neutral-950">
                    {formatPrice(totalAmount)}{" "}
                    <span className="text-xs font-semibold text-neutral-400">
                      MXN
                    </span>
                  </span>
                </div>
              )}

              {hasClosedItems ? (
                <p className="mb-2 text-center text-[11px] font-semibold text-amber-800">
                  {t.cartClosedWarning}
                </p>
              ) : (
                items.length > 0 &&
                !canSendOrder && (
                  <p className="mb-2 text-center text-[11px] font-medium text-amber-700">
                    {t.order.selectSpotHint}
                  </p>
                )
              )}

              <button
                type="button"
                disabled={!canSendOrder}
                onClick={handleSendWhatsApp}
                className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${theme.ctaBg} ${theme.ctaHover}`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {items.length > 0
                    ? t.order.sendWhatsapp
                    : t.order.directWhatsappCta}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
