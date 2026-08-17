"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Zap, Scale } from "lucide-react";
import { transformations } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

const categoryIcons: Record<string, typeof TrendingDown> = {
  Slăbit: TrendingDown,
  "Weight loss": TrendingDown,
  "Creștere în forță": Zap,
  "Strength gain": Zap,
  "Creștere în greutate": TrendingUp,
  "Weight gain": TrendingUp,
};

export function Results() {
  const { t } = useLanguage();

  return (
    <section id="rezultate" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.results.label}
          title={t.ui.results.title}
          description={t.ui.results.description}
        />

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-6">
          {t.results.map((result, i) => {
            const Icon = categoryIcons[result.category] || Scale;
            return (
              <motion.div
                key={result.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card group overflow-hidden p-4 transition-all duration-300 hover:border-gold/30 md:p-8"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-gold/10 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-gold md:px-3 md:py-1 md:text-xs">
                      {result.category}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold uppercase leading-tight tracking-wide md:mt-4 md:text-2xl">
                      {result.title}
                    </h3>
                  </div>
                  <div className="flex shrink-0 flex-col items-center">
                    <Icon className="h-5 w-5 text-gold/60 md:h-8 md:w-8" />
                    <span className="mt-1 font-display text-lg font-bold text-gold md:mt-2 md:text-2xl">
                      {result.metric}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-xs leading-snug text-muted md:mt-4 md:text-sm md:leading-relaxed">
                  {result.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 md:mt-12"
        >
          <div className="glass-card mx-auto max-w-3xl p-5 text-center md:p-10">
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-gold md:text-2xl">
              {t.ui.results.beforeAfterTitle}
            </h3>
            <p className="mt-2 text-sm text-muted md:mt-4 md:text-base">
              {t.ui.results.beforeAfterText}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2 md:mt-8 md:gap-4">
              {transformations.map((item) => (
                <div
                  key={item.src}
                  className="relative aspect-square overflow-hidden rounded-lg border border-gold/15 md:rounded-xl"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 20vw, 45vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
