"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, PencilLine, Plus, Sparkles, UtensilsCrossed, X } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import type { AccentTone, CartItem, MenuItem, SectionId } from "@/types/menu";

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-MX")}`;
}

const ACCENT_BUTTON: Record<AccentTone, string> = {
  cobalt: "bg-[#1542D8] hover:bg-[#1035B0] text-white shadow-[#1542D8]/20",
  cerulean: "bg-[#0B74E8] hover:bg-[#095EC0] text-white shadow-[#0B74E8]/20",
  sage: "bg-[#3F7D58] hover:bg-[#336647] text-white shadow-[#3F7D58]/20",
  terracotta: "bg-[#C4703F] hover:bg-[#A95B2E] text-white shadow-[#C4703F]/20",
  ocean: "bg-[#2847B8] hover:bg-[#1E3692] text-white shadow-[#2847B8]/20",
  pink: "bg-[#C92A8F] hover:bg-[#A62175] text-white shadow-[#C92A8F]/20",
  mint: "bg-[#0D8A6A] hover:bg-[#0A6E54] text-white shadow-[#0D8A6A]/20",
  ink: "bg-neutral-900 hover:bg-neutral-800 text-white shadow-neutral-900/20",
};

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

const ACCENT_BADGE: Record<AccentTone, string> = {
  cobalt: "bg-[#1542D8]/10 text-[#1542D8]",
  cerulean: "bg-[#0B74E8]/10 text-[#0B74E8]",
  sage: "bg-[#3F7D58]/10 text-[#3F7D58]",
  terracotta: "bg-[#C4703F]/12 text-[#B55426]",
  ocean: "bg-[#2847B8]/10 text-[#2847B8]",
  pink: "bg-[#C92A8F]/10 text-[#C92A8F]",
  mint: "bg-[#0D8A6A]/10 text-[#0D8A6A]",
  ink: "bg-neutral-100 text-neutral-800",
};

const EXIT_DURATION_MS = 340;

interface ItemPhotoModalProps {
  item: MenuItem;
  sectionId: SectionId;
  subTab?: string;
  effectivePrice?: number;
  accent: AccentTone;
  sectionBadge: string;
  hasConfigurator: boolean;
  isOpen: boolean;
  dineInOnly?: boolean;
  locale: Locale;
  cart: CartItem[];
  onClose: () => void;
  onAddToCart: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  onIncrement: (key: string) => void;
  onDecrement: (key: string) => void;
  onOpenCustomizer: () => void;
}

/** Editorial full-bleed mobile bottom-sheet / modal with fluid bottom-up slide & swipe-to-dismiss. */
export function ItemPhotoModal({
  item,
  sectionId,
  subTab,
  effectivePrice,
  accent,
  sectionBadge,
  hasConfigurator,
  isOpen,
  dineInOnly,
  locale,
  cart,
  onClose,
  onAddToCart,
  onIncrement,
  onDecrement,
  onOpenCustomizer,
}: ItemPhotoModalProps) {
  const t = UI_STRINGS[locale];
  const [isShown, setIsShown] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const requestClose = useCallback(
    (afterClose?: () => void) => {
      if (closingRef.current) return;
      closingRef.current = true;
      setDragY(0);
      setIsDragging(false);
      setIsShown(false);
      closeTimerRef.current = window.setTimeout(() => {
        if (afterClose) {
          afterClose();
        } else {
          onClose();
        }
      }, EXIT_DURATION_MS);
    },
    [onClose]
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Two animation frames ensure the initial off-screen translate-y-full frame is painted first
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsShown(true);
      });
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [requestClose]);

  if (!item.image) return null;

  const simpleCartKey = `item:${item.id}`;
  const simpleCartEntry = cart.find((c) => c.key === simpleCartKey);
  const configuredCount = cart
    .filter(
      (c) =>
        c.key === simpleCartKey || c.key.startsWith(`item:${item.id}|`)
    )
    .reduce((sum, c) => sum + c.quantity, 0);
  const isSignature = Boolean(item.tags?.includes("signature"));

  const handleTouchStart = (e: React.TouchEvent) => {
    if (closingRef.current) return;
    touchStartYRef.current = e.touches[0].clientY;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null || closingRef.current) return;
    const delta = e.touches[0].clientY - touchStartYRef.current;
    if (delta > 0) {
      setDragY(delta);
    } else {
      setDragY(0);
    }
  };

  const handleTouchEnd = () => {
    if (touchStartYRef.current === null) return;
    touchStartYRef.current = null;
    setIsDragging(false);
    if (dragY > 90) {
      requestClose();
    } else {
      setDragY(0);
    }
  };

  const handleSwitchToCustomizer = () => {
    requestClose(onOpenCustomizer);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.name[locale]}
      onClick={() => requestClose()}
      className={`fixed inset-0 z-50 flex items-end justify-center bg-neutral-950/65 backdrop-blur-md transition-opacity sm:items-center sm:p-4 ${
        isShown
          ? "opacity-100 duration-400 ease-out"
          : "opacity-0 duration-300 ease-in"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={
          dragY > 0
            ? { transform: `translate3d(0, ${dragY}px, 0)` }
            : undefined
        }
        className={`relative flex max-h-[95dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[30px] bg-white text-neutral-900 shadow-2xl ring-1 ring-black/10 will-change-transform sm:rounded-[30px] ${
          isDragging
            ? "transition-none"
            : isShown
              ? "translate-y-0 transition-all duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:scale-100 sm:opacity-100"
              : "translate-y-full transition-all duration-[340ms] ease-[cubic-bezier(0.32,0,0.67,0)] sm:translate-y-12 sm:scale-95 sm:opacity-0"
        }`}
      >
        {/* Full-Bleed Hero Image Stage */}
        <div className="relative aspect-[4/5] max-h-[68dvh] w-full shrink-0 overflow-hidden bg-neutral-900 sm:aspect-square sm:max-h-[66dvh]">
          {!imgLoaded && !imgError && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-neutral-800"
            />
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={(el) => {
              if (el?.complete && el.naturalWidth > 0) setImgLoaded(true);
            }}
            src={
              item.image.startsWith("/") && !item.image.includes("?")
                ? `${item.image}?v=orig`
                : item.image
            }
            alt={item.name[locale]}
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              setImgLoaded(true);
            }}
            className={`h-full w-full object-cover object-center transition-opacity duration-300 ${
              imgLoaded && !imgError ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Top contrast vignette for grabber + close button */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent"
          />

          {/* Mobile sheet grabber */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-2.5 flex justify-center sm:hidden"
          >
            <span className="h-1 w-10 rounded-full bg-white/70" />
          </div>

          {/* Floating frosted close button */}
          <button
            type="button"
            onClick={() => requestClose()}
            aria-label={t.close}
            className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-black/60 active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Overlapping Curved Editorial Body */}
        <div className="relative z-10 -mt-4 flex flex-col overflow-y-auto rounded-t-[26px] bg-white px-5 pb-6 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-400">
              {sectionBadge}
            </span>
            {isSignature && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${ACCENT_BADGE[accent]}`}
              >
                <Sparkles className="h-2.5 w-2.5" />
                {t.tags.signature}
              </span>
            )}
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="font-display text-xl font-extrabold uppercase tracking-wide text-neutral-950 sm:text-2xl">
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
                className={`shrink-0 font-display text-xl font-extrabold sm:text-2xl ${ACCENT_TEXT[accent]}`}
              >
                {formatPrice(effectivePrice)}
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {item.description[locale]}
            </p>
          )}

          {dineInOnly && (
            <div className="mt-4 inline-flex items-center gap-1.5 self-start rounded-full border border-[#3F7D58]/25 bg-[#3F7D58]/[0.08] px-3 py-1.5 text-[11px] font-semibold text-[#3F7D58]">
              <UtensilsCrossed className="h-3.5 w-3.5" />
              <span>{t.restaurantOnlyBadge}</span>
            </div>
          )}

          {isOpen && typeof effectivePrice === "number" && (
            <div className="mt-5 flex items-center gap-2.5">
              {hasConfigurator ? (
                <button
                  type="button"
                  onClick={handleSwitchToCustomizer}
                  className={`flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-display text-xs font-bold uppercase tracking-[0.12em] shadow-md transition active:scale-[0.98] ${ACCENT_BUTTON[accent]}`}
                >
                  <Plus className="h-4 w-4" />
                  <span>
                    {t.order.choose}
                    {configuredCount > 0 ? ` (${configuredCount})` : ""}
                  </span>
                </button>
              ) : simpleCartEntry ? (
                <>
                  <div
                    className={`flex h-12 flex-1 items-center justify-between rounded-full px-2 shadow-md ${ACCENT_BUTTON[accent]}`}
                  >
                    <button
                      type="button"
                      onClick={() => onDecrement(simpleCartKey)}
                      aria-label="-"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-display text-sm font-extrabold">
                      {simpleCartEntry.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onIncrement(simpleCartKey)}
                      aria-label="+"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleSwitchToCustomizer}
                    title={t.order.addItemNote}
                    aria-label={t.order.addItemNote}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 transition hover:border-neutral-300 hover:bg-white hover:text-neutral-900"
                  >
                    <PencilLine className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        key: simpleCartKey,
                        sectionId,
                        subTab,
                        nameEs: item.name.es,
                        displayName: item.name,
                        price: effectivePrice,
                        sectionLabel: sectionBadge,
                      })
                    }
                    className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 font-display text-xs font-bold uppercase tracking-[0.12em] shadow-md transition active:scale-[0.98] ${ACCENT_BUTTON[accent]}`}
                  >
                    <Plus className="h-4 w-4" />
                    <span>
                      {t.order.add} · {formatPrice(effectivePrice)}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSwitchToCustomizer}
                    title={t.order.addItemNote}
                    aria-label={t.order.addItemNote}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 transition hover:border-neutral-300 hover:bg-white hover:text-neutral-900"
                  >
                    <PencilLine className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
