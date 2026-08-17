"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section id="testimoniale" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.testimonials.label}
          title={t.ui.testimonials.title}
          description={t.ui.testimonials.description}
        />

        <div className="mobile-scroll-x md:grid-cols-3 md:gap-6">
          {t.testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card relative p-4 md:p-8"
            >
              <Quote className="absolute right-4 top-4 h-6 w-6 text-gold/20 md:right-6 md:top-6 md:h-8 md:w-8" />
              <div className="mb-2 flex gap-0.5 md:mb-4 md:gap-1">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="h-3 w-3 fill-gold text-gold md:h-4 md:w-4" />
                ))}
              </div>
              <p className="text-xs leading-snug text-muted italic md:text-sm md:leading-relaxed">
                &ldquo;{item.text}&rdquo;
              </p>
              <p className="mt-2 text-sm font-semibold text-foreground md:mt-4">
                {item.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
