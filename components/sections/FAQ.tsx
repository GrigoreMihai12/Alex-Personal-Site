"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { SectionHeading } from "@/components/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          label={t.ui.faq.label}
          title={t.ui.faq.title}
          description={t.ui.faq.description}
        />

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="glass-card rounded-xl px-4 md:rounded-2xl md:px-8">
            {t.faq.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
