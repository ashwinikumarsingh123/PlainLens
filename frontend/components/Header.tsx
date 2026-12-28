"use client";

import { ScanText } from "lucide-react";
import { Language } from "@/types/analysis";

interface HeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  disabled?: boolean;
}

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "english", label: "English" },
  { value: "hindi", label: "हिन्दी" },
  { value: "hinglish", label: "Hinglish" },
];

export function Header({
  language,
  onLanguageChange,
  disabled = false,
}: HeaderProps) {
  return (
    <header className="flex flex-col items-center text-center gap-4 pt-2 pb-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1d6f5f] text-white shadow-sm">
          <ScanText className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#1f2421]">
          PlainLens
        </h1>
      </div>

      <p className="max-w-sm text-base leading-relaxed text-[#5b625d]">
        Snap a photo of any confusing paper. Get a simple answer.
      </p>

      <div
        role="tablist"
        aria-label="Choose explanation language"
        className="inline-flex w-full max-w-xs items-center rounded-full bg-[#efeae2] p-1"
      >
        {LANGUAGE_OPTIONS.map((option) => {
          const isActive = language === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={disabled}
              onClick={() => onLanguageChange(option.value)}
              className={`min-h-[44px] flex-1 rounded-full px-3 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d6f5f] disabled:opacity-60 ${
                isActive
                  ? "bg-white text-[#1d6f5f] shadow-sm"
                  : "text-[#4e5550] hover:text-[#1f2421]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
