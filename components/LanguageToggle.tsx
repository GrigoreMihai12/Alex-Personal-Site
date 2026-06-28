"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

export function LanguageToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  const options: { id: Locale; label: string }[] = [
    { id: "ro", label: "RO" },
    { id: "en", label: "EN" },
  ];

  return (
    <div
      className={cn(
        "inline-flex rounded-lg border border-gold/25 bg-white/5 p-0.5",
        className
      )}
      role="group"
      aria-label="Language"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => setLocale(option.id)}
          className={cn(
            "min-w-[2.25rem] rounded-md px-2 py-1 text-xs font-bold tracking-wide transition-all",
            locale === option.id
              ? "bg-gradient-to-r from-gold-light to-gold text-background shadow-sm"
              : "text-muted hover:text-gold"
          )}
          aria-pressed={locale === option.id}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
