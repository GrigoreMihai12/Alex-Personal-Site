"use client";

import { siteMeta } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/10 bg-background/80 backdrop-blur-sm">
      <div className="container-custom flex flex-col items-center justify-between gap-2 px-4 py-5 text-center md:flex-row md:gap-4 md:px-8 md:py-8 md:text-left">
        <p className="text-xs text-muted">
          © {year} {siteMeta.name}. {t.ui.footer.rights}
        </p>
        <p className="text-xs text-muted">
          {t.ui.footer.certified} · {t.siteConfig.location}
        </p>
      </div>
    </footer>
  );
}
