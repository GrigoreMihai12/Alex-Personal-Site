"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  Monitor,
  UtensilsCrossed,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

const iconMap = {
  dumbbell: Dumbbell,
  monitor: Monitor,
  utensils: UtensilsCrossed,
  clipboard: ClipboardList,
  message: MessageSquare,
};

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="servicii" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.services.label}
          title={t.ui.services.title}
          description={t.ui.services.description}
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {t.services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card group relative overflow-hidden p-3.5 transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_40px_rgba(207,207,207,0.12)] md:p-8"
              >
                <div className="absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gold/5 transition-all group-hover:bg-gold/10 md:h-24 md:w-24" />
                <div className="relative">
                  <div className="mb-3 inline-flex rounded-lg bg-gold/10 p-2 md:mb-5 md:rounded-xl md:p-3">
                    <Icon className="h-4 w-4 text-gold md:h-6 md:w-6" />
                  </div>
                  <h3 className="font-display text-sm font-bold uppercase leading-tight tracking-wide md:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-xs leading-snug text-muted md:mt-3 md:text-sm md:leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
