"use client";

import { motion } from "framer-motion";
import { Instagram, Phone, MapPin } from "lucide-react";
import { siteMeta } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.contact.label}
          title={t.ui.contact.title}
          description={t.ui.contact.description}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-2 md:gap-6"
        >
          <div className="glass-card p-5 text-center sm:p-3 md:p-8">
            <div className="mx-auto mb-2 inline-flex rounded-lg bg-gold/10 p-2 md:mb-4 md:rounded-xl md:p-3">
              <Phone className="h-5 w-5 text-gold sm:h-4 sm:w-4 md:h-6 md:w-6" />
            </div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide sm:text-[0.65rem] md:text-lg">
              {t.ui.contact.phone}
            </h3>
            <a
              href={`tel:+${siteMeta.phone}`}
              className="mt-1.5 block text-base font-medium text-gold transition-colors hover:text-gold-light sm:text-xs md:mt-3 md:text-lg"
            >
              {siteMeta.phoneDisplay}
            </a>
          </div>

          <div className="glass-card p-5 text-center sm:p-3 md:p-8">
            <div className="mx-auto mb-2 inline-flex rounded-lg bg-gold/10 p-2 md:mb-4 md:rounded-xl md:p-3">
              <Instagram className="h-5 w-5 text-gold sm:h-4 sm:w-4 md:h-6 md:w-6" />
            </div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide sm:text-[0.65rem] md:text-lg">
              {t.ui.contact.instagram}
            </h3>
            <a
              href={siteMeta.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 block break-all text-base text-gold transition-colors hover:text-gold-light sm:text-xs md:mt-3 md:text-base"
            >
              {siteMeta.instagramHandle}
            </a>
          </div>

          <div className="glass-card p-5 text-center sm:p-3 md:p-8">
            <div className="mx-auto mb-2 inline-flex rounded-lg bg-gold/10 p-2 md:mb-4 md:rounded-xl md:p-3">
              <MapPin className="h-5 w-5 text-gold sm:h-4 sm:w-4 md:h-6 md:w-6" />
            </div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide sm:text-[0.65rem] md:text-lg">
              {t.ui.contact.location}
            </h3>
            <p className="mt-1.5 text-sm leading-snug text-muted sm:text-[0.65rem] md:mt-3 md:text-sm md:leading-relaxed">
              {siteMeta.gym}
              <br />
              {t.siteConfig.location}
            </p>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-4 max-w-xl text-center text-xs text-muted md:mt-8 md:text-sm"
        >
          {t.ui.contact.scheduleNote}
        </motion.p>
      </div>
    </section>
  );
}
