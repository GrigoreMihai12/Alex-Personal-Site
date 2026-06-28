"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="preturi" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.pricing.label}
          title={t.ui.pricing.title}
          description={t.ui.pricing.description}
        />

        <div className="mobile-scroll-x md:grid-cols-3 md:gap-8">
          {t.pricing.map((plan, i) => (
            <motion.div
              key={plan.sessions}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative flex flex-col rounded-2xl p-5 transition-all duration-300 md:p-8 ${
                plan.popular
                  ? "glass-card gold-glow border-gold/40 bg-gold/5 md:scale-105 md:pt-10"
                  : "glass-card hover:border-gold/25"
              }`}
            >
              {plan.popular && (
                <div className="mb-3 flex justify-center md:absolute md:-top-4 md:mb-0 md:left-1/2 md:-translate-x-1/2">
                  <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-gold-light to-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-background md:px-4 md:text-xs">
                    <Star className="h-3 w-3" />
                    {t.ui.pricing.popular}
                  </div>
                </div>
              )}

              <div className="text-center">
                <p className="text-xs font-medium uppercase tracking-widest text-muted md:text-sm">
                  {plan.sessions} {t.ui.pricing.sessions}
                </p>
                <div className="mt-2 flex items-baseline justify-center gap-1 md:mt-4">
                  <span className="font-display text-4xl font-bold text-gold md:text-5xl">
                    {plan.price}
                  </span>
                  <span className="text-base text-muted md:text-lg">{plan.currency}</span>
                </div>
              </div>

              <ul className="my-5 flex-1 space-y-2 md:my-8 md:space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-xs text-muted md:gap-3 md:text-sm"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-gold md:h-4 md:w-4" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? "default" : "outline"}
                className="w-full"
                onClick={() =>
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {t.ui.pricing.choosePlan}
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-5 text-center text-xs text-muted md:mt-8 md:text-sm"
        >
          {t.ui.pricing.footnote}{" "}
          <button
            type="button"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-gold underline-offset-2 hover:underline"
          >
            {t.ui.pricing.contactMe}
          </button>
          .
        </motion.p>
      </div>
    </section>
  );
}
