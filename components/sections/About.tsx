"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading, fadeInUp } from "@/components/SectionHeading";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="despre" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.about.label}
          title={t.ui.about.title}
          description={t.aboutContent.intro}
        />

        <div className="grid items-stretch gap-4 md:gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-gold/15 lg:aspect-auto lg:h-full lg:min-h-[420px]"
          >
            <Image
              src="/antrenor/trainer-barbell.jpg"
              alt="Sinar Lazăr Alexandru, antrenor personal la 18GYM Park Lake"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </motion.div>

          <div className="flex flex-col gap-4 md:gap-6">
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="glass-card gold-glow card-p md:p-10"
            >
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-gold md:text-2xl">
                {t.ui.about.storyTitle}
              </h3>
              <p className="mt-3 text-sm leading-snug text-muted md:mt-4 md:text-base md:leading-relaxed">
                {t.aboutContent.story}
              </p>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="glass-card card-p md:p-10"
            >
              <div className="mb-3 flex items-center gap-2 md:mb-4 md:gap-3">
                <Users className="h-5 w-5 text-gold md:h-6 md:w-6" />
                <h3 className="font-display text-lg font-bold uppercase tracking-wide md:text-2xl">
                  {t.ui.about.audienceTitle}
                </h3>
              </div>
              <ul className="space-y-2 md:space-y-3">
                {t.aboutContent.audience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-muted before:mt-1.5 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-gold md:gap-3 md:text-base md:before:mt-2"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 md:mt-16"
        >
          <div className="mb-5 flex items-center justify-center gap-2 md:mb-8 md:gap-3">
            <Award className="h-5 w-5 text-gold md:h-6 md:w-6" />
            <h3 className="font-display text-lg font-bold uppercase tracking-wide md:text-2xl">
              {t.ui.about.certificationsTitle}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {t.certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card group p-3.5 transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(207,207,207,0.1)] md:p-6"
              >
                <div className="mb-2 h-1 w-6 rounded-full bg-gradient-to-r from-gold-light to-gold transition-all group-hover:w-12 md:mb-3 md:w-8" />
                <h4 className="text-sm font-semibold text-foreground md:text-base">
                  {cert.title}
                </h4>
                <p className="mt-1.5 text-xs leading-snug text-muted md:mt-2 md:text-sm md:leading-relaxed">
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
