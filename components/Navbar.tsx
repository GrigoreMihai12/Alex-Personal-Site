"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-gold/10 shadow-lg"
          : "bg-transparent"
      )}
    >
      <nav className="container-custom flex items-center justify-between gap-3 px-4 py-3 md:px-8 md:py-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex shrink-0 items-center"
          aria-label="Alex Șinar"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/logo-alex-sinar.svg"
            alt="Alex Șinar"
            className="h-10 w-auto max-w-[140px] md:h-12 md:max-w-none"
          />
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {t.navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-muted transition-colors hover:text-gold"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <LanguageToggle />
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/20 lg:hidden md:h-10 md:w-10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? t.ui.nav.closeMenu : t.ui.nav.openMenu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-gold/10 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1 px-4 py-3">
              {t.navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors hover:bg-white/5 hover:text-gold"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
