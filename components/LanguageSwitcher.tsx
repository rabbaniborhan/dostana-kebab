"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  variant?: "pill" | "button" | "dropdown";
  className?: string;
}

export default function LanguageSwitcher({
  variant = "pill",
  className = "",
}: LanguageSwitcherProps) {
  const { language, setLanguage } = useLanguage();

  if (variant === "button") {
    return (
      <button
        onClick={() => setLanguage(language === "pl" ? "en" : "pl")}
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#f26522]/60 text-xs font-semibold text-neutral-200 hover:text-white transition-all backdrop-blur-md shadow-sm ${className}`}
        aria-label={`Change language, current is ${language.toUpperCase()}`}
        title={language === "pl" ? "Switch to English" : "Zmień na Polski"}
      >
        <Globe className="w-3.5 h-3.5 text-[#f26522]" />
        <span className="font-bold tracking-wide">
          {language === "pl" ? "🇵🇱 PL" : "🇬🇧 EN"}
        </span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center p-1 rounded-xl bg-neutral-900/90 border border-white/15 shadow-inner backdrop-blur-md transition-all ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("pl")}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
          language === "pl"
            ? "bg-[#f26522] text-white shadow-md shadow-[#f26522]/30 scale-[1.02]"
            : "text-neutral-400 hover:text-white hover:bg-white/5"
        }`}
        aria-pressed={language === "pl"}
        title="Język Polski"
      >
        <span className="text-sm leading-none">🇵🇱</span>
        <span>PL</span>
      </button>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
          language === "en"
            ? "bg-[#f26522] text-white shadow-md shadow-[#f26522]/30 scale-[1.02]"
            : "text-neutral-400 hover:text-white hover:bg-white/5"
        }`}
        aria-pressed={language === "en"}
        title="English Language"
      >
        <span className="text-sm leading-none">🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
}
