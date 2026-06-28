"use client";

import { motion } from "framer-motion";
import { MapPin, ExternalLink } from "lucide-react";
import { siteMeta } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

export function Location() {
  const { t } = useLanguage();

  return (
    <section id="locatie" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.location.label}
          title={t.ui.location.title}
          description={t.ui.location.description}
        />

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 space-y-4 lg:order-1 lg:space-y-6"
          >
            <div className="glass-card card-p md:p-8">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="rounded-lg bg-gold/10 p-2 md:rounded-xl md:p-3">
                  <MapPin className="h-5 w-5 text-gold md:h-6 md:w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold uppercase tracking-wide md:text-xl">
                    {siteMeta.gym}
                  </h3>
                  <p className="mt-1 text-sm text-muted md:text-base">
                    {t.siteConfig.gymAddress}
                  </p>
                  <p className="mt-0.5 text-sm text-muted md:mt-1 md:text-base">
                    {t.siteConfig.location}
                  </p>
                </div>
              </div>
            </div>

            <Button variant="outline" asChild>
              <a href={siteMeta.mapsLink} target="_blank" rel="noopener noreferrer">
                {t.ui.location.openMaps}
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 overflow-hidden rounded-xl border border-gold/10 lg:order-2 lg:rounded-2xl"
          >
            <iframe
              title={t.ui.location.mapTitle}
              src={siteMeta.mapsEmbed}
              width="100%"
              height="280"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
