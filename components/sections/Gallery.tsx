"use client";

import { motion } from "framer-motion";
import { Camera, ImageIcon } from "lucide-react";
import { galleryItems } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

export function Gallery() {
  const { t } = useLanguage();
  const placeholders = galleryItems.length > 0 ? galleryItems : Array(6).fill(null);

  return (
    <section id="galerie" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.gallery.label}
          title={t.ui.gallery.title}
          description={t.ui.gallery.description}
        />

        <div className="grid grid-cols-3 gap-2 md:grid-cols-3 md:gap-4">
          {placeholders.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative aspect-square overflow-hidden rounded-lg border border-gold/10 bg-white/[0.02] md:rounded-xl"
            >
              {item ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-1.5 text-muted/40 md:gap-3">
                  <ImageIcon className="h-6 w-6 md:h-10 md:w-10" />
                  <span className="px-1 text-center text-[0.6rem] uppercase leading-tight tracking-wider md:text-xs">
                    {t.ui.gallery.comingSoon}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 flex items-center justify-center gap-2 text-xs text-muted md:mt-8 md:text-sm"
        >
          <Camera className="h-3.5 w-3.5 shrink-0 text-gold md:h-4 md:w-4" />
          <span>{t.ui.gallery.footnote}</span>
        </motion.div>
      </div>
    </section>
  );
}
