"use client";

import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";

export function Hero() {
  const { t } = useLanguage();

  const scrollToServices = () => {
    document.querySelector("#servicii")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-0 items-center justify-center section-padding pt-20 pb-10 md:min-h-screen md:pt-28 md:pb-0">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-3 inline-block rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-gold md:mb-4 md:px-4 md:py-1.5 md:text-xs">
            {t.siteConfig.title} · {t.siteConfig.location}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-[2.35rem] font-bold uppercase leading-[1.05] tracking-wide sm:text-5xl md:text-7xl lg:text-8xl"
        >
          Sinar Lazăr
          <br />
          <span className="text-gradient-gold">Alexandru</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-3 max-w-xl text-base text-muted md:mt-6 md:text-xl"
        >
          {t.siteConfig.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-4 md:mt-10"
        >
          <Button variant="default" size="lg" onClick={scrollToContact}>
            {t.ui.hero.ctaContact}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToServices}>
            {t.ui.hero.ctaServices}
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-2 md:mt-16 md:gap-6"
        >
          {t.stats.map((stat) => (
            <div key={stat.label} className="glass-card p-2.5 md:p-4">
              <div className="font-display text-xl font-bold text-gold md:text-3xl">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[0.65rem] leading-tight text-muted md:mt-1 md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-8 hidden animate-float sm:block md:mt-16"
        >
          <button
            onClick={() =>
              document.querySelector("#despre")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-muted transition-colors hover:text-gold"
            aria-label={t.ui.hero.scrollAbout}
          >
            <ChevronDown className="mx-auto h-8 w-8" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
