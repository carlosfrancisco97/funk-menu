"use client";

import { useEffect, useState } from "react";
import { Check, Minus, Plus, Sparkles, X } from "lucide-react";
import { LOCALES, type Locale, type LocalizedText } from "@/i18n/config";
import { UI_STRINGS } from "@/i18n/ui";
import type { AccentTone, CartItem, MenuItem, SectionId } from "@/types/menu";

function formatPrice(amount: number) {
  return `$${amount.toLocaleString("es-MX")}`;
}

const ACCENT_BUTTON: Record<AccentTone, string> = {
  cobalt: "bg-[#1542D8] hover:bg-[#1035B0] text-white",
  cerulean: "bg-[#0B74E8] hover:bg-[#095EC0] text-white",
  sage: "bg-[#3F7D58] hover:bg-[#336647] text-white",
  terracotta: "bg-[#C4703F] hover:bg-[#A95B2E] text-white",
  ocean: "bg-[#2847B8] hover:bg-[#1E3692] text-white",
  pink: "bg-[#C92A8F] hover:bg-[#A62175] text-white",
  mint: "bg-[#0D8A6A] hover:bg-[#0A6E54] text-white",
  ink: "bg-neutral-900 hover:bg-neutral-800 text-white",
};

const ACCENT_ACTIVE_RING: Record<AccentTone, string> = {
  cobalt: "border-[#1542D8] bg-[#1542D8]/[0.06] text-[#1542D8]",
  cerulean: "border-[#0B74E8] bg-[#0B74E8]/[0.06] text-[#0B74E8]",
  sage: "border-[#3F7D58] bg-[#3F7D58]/[0.06] text-[#3F7D58]",
  terracotta: "border-[#C4703F] bg-[#C4703F]/[0.06] text-[#B55426]",
  ocean: "border-[#2847B8] bg-[#2847B8]/[0.06] text-[#2847B8]",
  pink: "border-[#C92A8F] bg-[#C92A8F]/[0.06] text-[#C92A8F]",
  mint: "border-[#0D8A6A] bg-[#0D8A6A]/[0.06] text-[#0D8A6A]",
  ink: "border-neutral-900 bg-neutral-900/[0.05] text-neutral-900",
};

interface ItemCustomizerModalProps {
  item: MenuItem;
  sectionId: SectionId;
  subTab?: string;
  basePrice: number;
  accent: AccentTone;
  sectionBadge: string;
  locale: Locale;
  onClose: () => void;
  onConfirm: (entry: Omit<CartItem, "quantity">, quantity: number) => void;
}

export function ItemCustomizerModal({
  item,
  sectionId,
  subTab,
  basePrice,
  accent,
  sectionBadge,
  locale,
  onClose,
  onConfirm,
}: ItemCustomizerModalProps) {
  const t = UI_STRINGS[locale];
  const choiceConfig = item.choiceConfig;

  const [singleChoiceId, setSingleChoiceId] = useState<string | null>(
    choiceConfig?.mode === "single" && choiceConfig.options.length === 1
      ? choiceConfig.options[0].id
      : null
  );

  // Exact-count map: optionId -> count (e.g. Tacos x3)
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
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
  }, [onClose]);

  const exactTotalSelected =
    choiceConfig?.mode === "exact-count"
      ? Object.values(counts).reduce((sum, v) => sum + v, 0)
      : 0;

  const handleSetOneOfEach = () => {
    if (choiceConfig?.mode !== "exact-count") return;
    const next: Record<string, number> = {};
    let remaining = choiceConfig.total;
    for (const opt of choiceConfig.options) {
      if (remaining <= 0) break;
      next[opt.id] = 1;
      remaining -= 1;
    }
    setCounts(next);
  };

  const handleIncrementPiece = (optId: string) => {
    if (choiceConfig?.mode !== "exact-count") return;
    if (exactTotalSelected >= choiceConfig.total) return;
    setCounts((prev) => ({ ...prev, [optId]: (prev[optId] ?? 0) + 1 }));
  };

  const handleDecrementPiece = (optId: string) => {
    setCounts((prev) => {
      const curr = prev[optId] ?? 0;
      if (curr <= 0) return prev;
      return { ...prev, [optId]: curr - 1 };
    });
  };

  const toggleExtra = (extraKey: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraKey)
        ? prev.filter((k) => k !== extraKey)
        : [...prev, extraKey]
    );
  };

  const extrasUnitTotal = (item.extras ?? []).reduce((sum, ex, idx) => {
    const key = ex.id ?? `extra-${idx}`;
    return selectedExtras.includes(key) ? sum + ex.price : sum;
  }, 0);

  const unitPrice = basePrice + extrasUnitTotal;
  const totalPrice = unitPrice * quantity;

  const isChoiceValid =
    !choiceConfig ||
    (choiceConfig.mode === "single" && Boolean(singleChoiceId)) ||
    (choiceConfig.mode === "exact-count" &&
      exactTotalSelected === choiceConfig.total);

  const handleAdd = () => {
    if (!isChoiceValid) return;

    const buildDetailsForLocale = (loc: Locale): string => {
      const parts: string[] = [];

      if (choiceConfig?.mode === "single" && singleChoiceId) {
        const chosen = choiceConfig.options.find(
          (o) => o.id === singleChoiceId
        );
        if (chosen) parts.push(chosen.label[loc]);
      } else if (choiceConfig?.mode === "exact-count") {
        const pieceParts: string[] = [];
        for (const opt of choiceConfig.options) {
          const c = counts[opt.id] ?? 0;
          if (c > 0) {
            pieceParts.push(`${c} ${opt.label[loc]}`);
          }
        }
        if (pieceParts.length > 0) parts.push(pieceParts.join(", "));
      }

      if (item.extras && selectedExtras.length > 0) {
        for (let i = 0; i < item.extras.length; i++) {
          const ex = item.extras[i];
          const k = ex.id ?? `extra-${i}`;
          if (selectedExtras.includes(k)) {
            parts.push(`+ ${ex.name[loc]}`);
          }
        }
      }

      return parts.join(" · ");
    };

    const detailsLocalized = {} as LocalizedText;
    for (const loc of LOCALES) {
      detailsLocalized[loc] = buildDetailsForLocale(loc);
    }
    const detailsEs = detailsLocalized.es;
    const trimmedNote = note.trim();

    // Unique cart key per combination of choices + extras + note
    const signature = [
      `item:${item.id}`,
      singleChoiceId ?? "",
      choiceConfig?.mode === "exact-count"
        ? choiceConfig.options
            .map((o) => `${o.id}:${counts[o.id] ?? 0}`)
            .join(",")
        : "",
      [...selectedExtras].sort().join(","),
      trimmedNote.toLowerCase(),
    ].join("|");

    onConfirm(
      {
        key: signature,
        sectionId,
        subTab,
        nameEs: item.name.es,
        displayName: item.name,
        detailsEs: detailsEs || undefined,
        detailsLocalized: detailsEs ? detailsLocalized : undefined,
        note: trimmedNote || undefined,
        price: unitPrice,
        sectionLabel: sectionBadge,
      },
      quantity
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-neutral-950/45 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-t-[28px] border border-neutral-200/80 bg-[#FAF9F6] text-neutral-900 shadow-2xl sm:rounded-[28px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-neutral-200/70 bg-white px-5 py-4">
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <h3 className="font-display text-lg font-extrabold uppercase tracking-wide text-neutral-950">
                {item.name[locale]}
              </h3>
              {item.unitNote && (
                <span className="text-xs font-medium text-neutral-400">
                  ({item.unitNote[locale]})
                </span>
              )}
            </div>
            {item.description && (
              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                {item.description[locale]}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="shrink-0 rounded-full border border-neutral-200 bg-white p-1.5 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {/* Single Choice (e.g. Salsa verde/roja, XX Lager/Bohemia, Ron/Vodka) */}
          {choiceConfig?.mode === "single" && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-neutral-800">
                  {choiceConfig.label[locale]}
                </span>
                <span className="rounded-full bg-neutral-200/70 px-2 py-0.5 text-[10px] font-semibold text-neutral-600">
                  {t.order.requiredBadge}
                </span>
              </div>
              <div className="grid gap-2">
                {choiceConfig.options.map((opt) => {
                  const active = singleChoiceId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSingleChoiceId(opt.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        active
                          ? ACCENT_ACTIVE_RING[accent]
                          : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300"
                      }`}
                    >
                      <span>{opt.label[locale]}</span>
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                          active
                            ? "border-current bg-current text-white"
                            : "border-neutral-300"
                        }`}
                      >
                        {active && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Exact-Count Mix & Match (e.g. Tacos x3 pzas) */}
          {choiceConfig?.mode === "exact-count" && (
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-neutral-800">
                    {choiceConfig.label[locale]}
                  </span>
                  <p className="text-[11px] font-medium text-neutral-500">
                    {t.order.selectedPieces(
                      exactTotalSelected,
                      choiceConfig.total
                    )}
                  </p>
                </div>

                {choiceConfig.options.length === choiceConfig.total && (
                  <button
                    type="button"
                    onClick={handleSetOneOfEach}
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
                  >
                    <Sparkles className="h-3 w-3 text-amber-500" />
                    <span>{t.order.oneOfEach}</span>
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {choiceConfig.options.map((opt) => {
                  const count = counts[opt.id] ?? 0;
                  const canAddMore = exactTotalSelected < choiceConfig.total;
                  return (
                    <div
                      key={opt.id}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition ${
                        count > 0
                          ? ACCENT_ACTIVE_RING[accent]
                          : "border-neutral-200 bg-white text-neutral-800"
                      }`}
                    >
                      <span className="text-sm font-semibold">
                        {opt.label[locale]}
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={count === 0}
                          onClick={() => handleDecrementPiece(opt.id)}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition hover:bg-neutral-100 disabled:opacity-35"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-display text-sm font-extrabold text-neutral-900">
                          {count}
                        </span>
                        <button
                          type="button"
                          disabled={!canAddMore}
                          onClick={() => handleIncrementPiece(opt.id)}
                          className={`flex h-7 w-7 items-center justify-center rounded-full transition disabled:opacity-30 ${ACCENT_BUTTON[accent]}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Optional Paid Extras (e.g. Chilaquiles add-ons) */}
          {item.extras && item.extras.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-neutral-800">
                  {t.extrasLabel}
                </span>
                <span className="text-[10px] font-medium text-neutral-400">
                  {t.order.optionalBadge}
                </span>
              </div>
              <div className="space-y-2">
                {item.extras.map((ex, idx) => {
                  const key = ex.id ?? `extra-${idx}`;
                  const active = selectedExtras.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleExtra(key)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-left text-sm transition ${
                        active
                          ? ACCENT_ACTIVE_RING[accent]
                          : "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300"
                      }`}
                    >
                      <span className="font-medium">+ {ex.name[locale]}</span>
                      <span className="flex items-center gap-2 font-display text-xs font-bold">
                        <span>+{formatPrice(ex.price)}</span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                            active
                              ? "border-current bg-current text-white"
                              : "border-neutral-300 bg-white"
                          }`}
                        >
                          {active && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Per-Item Special Instructions (e.g. "sin mayonesa", "término medio") */}
          <div className="space-y-1.5">
            <label className="block font-display text-xs font-bold uppercase tracking-[0.12em] text-neutral-700">
              {t.order.itemNoteLabel}
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t.order.itemNotePlaceholder}
              className="w-full rounded-2xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer: Quantity + Confirm Button */}
        <div className="flex items-center gap-3 border-t border-neutral-200/70 bg-white px-5 py-4">
          <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-[#FAF9F6] px-2 py-1.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-700 shadow-2xs transition hover:bg-neutral-100"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-6 text-center font-display text-sm font-extrabold text-neutral-900">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-neutral-700 shadow-2xs transition hover:bg-neutral-100"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            disabled={!isChoiceValid}
            onClick={handleAdd}
            className={`flex flex-1 items-center justify-between rounded-full px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.1em] shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40 ${ACCENT_BUTTON[accent]}`}
          >
            <span>{t.order.confirmAdd}</span>
            <span>{formatPrice(totalPrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
