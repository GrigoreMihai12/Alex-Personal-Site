"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryItems } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";

export function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="galerie" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.gallery.label}
          title={t.ui.gallery.title}
          description={t.ui.gallery.description}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative aspect-[3/4] overflow-hidden rounded-lg border border-gold/10 bg-white/[0.02] md:rounded-xl"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
