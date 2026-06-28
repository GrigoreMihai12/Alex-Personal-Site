"use client";

import { MessageCircle } from "lucide-react";
import { siteMeta } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

export function WhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={`https://wa.me/${siteMeta.whatsapp}?text=${encodeURIComponent(t.ui.whatsapp.message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] md:bottom-6 md:right-6 md:h-14 md:w-14"
      aria-label={t.ui.whatsapp.ariaLabel}
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" />
    </a>
  );
}
