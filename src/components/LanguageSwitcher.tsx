"use client";

import { useState, useRef, useEffect } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  onChange: (next: Locale) => void;
  ariaLabel: string;
}

export function LanguageSwitcher({
  locale,
  onChange,
  ariaLabel,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = LOCALE_META[locale];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={ariaLabel}
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/90 px-3 py-1.5 text-xs font-semibold tracking-wider text-neutral-800 shadow-sm backdrop-blur-md transition hover:border-[#1542D8]/40 hover:text-[#1542D8]"
      >
        <Globe className="h-3.5 w-3.5 text-[#1542D8]" />
        <span>{current.shortLabel}</span>
        <ChevronDown
          className={`h-3 w-3 text-neutral-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border border-neutral-200/90 bg-white/95 p-1.5 shadow-xl shadow-neutral-900/10 backdrop-blur-xl z-50"
        >
          {LOCALES.map((code) => {
            const meta = LOCALE_META[code];
            const active = code === locale;
            return (
              <button
                key={code}
                type="button"
                role="menuitem"
                onClick={() => {
                  onChange(code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                  active
                    ? "bg-[#1542D8]/10 text-[#1542D8] font-semibold"
                    : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span>{meta.flag}</span>
                  <span>{meta.nativeName}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 text-[#1542D8]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
