import React from "react";

export function FunkSquiggle({ className = "w-44 h-4 text-[#1542D8]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 13C10 3 18 3 22 12C26 17 34 3 41 11C48 16 56 3 63 11C70 16 78 4 86 11C93 15 103 8 112 10C132 12 200 10 258 10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VerdeLeafIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 24C6 14 14 7 27 7C25 18 19 25 7 24.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 24C11 19 17 14 25 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VerdeWaveIcon({ className = "w-9 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 14C9 14 15 5 23 5C27 5 27 11 23 12C19 13 21 17 28 16C34 15.5 39 14.5 42 14.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function VerdeMeatIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 21C4.5 18 6 12 11 10C15 8.5 21 7 25 10C28 12.5 26 19 20 22C15 24.5 9.5 24 7 21Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="19" cy="14" r="2.3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function VerdeSweetIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 17C8 11 12 9 16 12C20 9 24 11 26 17C24 22 20 24 16 24C12 24 8 22 6 17Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 17.5C12 19 20 19 23 17.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VerdeMartiniIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 8H25L16 18L7 8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M16 18V26" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M11 26H21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M18 11L21 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="12.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function VerdeHeartDivider({ className = "w-24 h-6 text-[#3F7D58]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 12H36" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M74 12H104" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M55 19C55 19 46 13.8 46 8.8C46 6.2 48 4.5 50.3 4.5C52.1 4.5 53.8 5.6 55 7.4C56.2 5.6 57.9 4.5 59.7 4.5C62 4.5 64 6.2 64 8.8C64 13.8 55 19 55 19Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
