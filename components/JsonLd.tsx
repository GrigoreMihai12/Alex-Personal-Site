"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { siteMeta } from "@/data/site";

export function JsonLd() {
  const { t } = useLanguage();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "#person",
        name: siteMeta.name,
        jobTitle: t.siteConfig.title,
        description: t.siteConfig.description,
        url: "https://alexsinar.ro",
        sameAs: [siteMeta.instagram],
        telephone: `+${siteMeta.whatsapp}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cluj-Napoca",
          addressCountry: "RO",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": "#business",
        name: `${siteMeta.name} — ${t.siteConfig.title}`,
        description: t.siteConfig.description,
        url: "https://alexsinar.ro",
        telephone: `+${siteMeta.whatsapp}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: t.siteConfig.gymAddress,
          addressLocality: "Cluj-Napoca",
          addressCountry: "RO",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteMeta.mapsCoordinates.lat,
          longitude: siteMeta.mapsCoordinates.lng,
        },
        priceRange: "$$",
        image: "https://alexsinar.ro/opengraph-image",
      },
      ...t.pricing.map((plan) => ({
        "@type": "Offer",
        name: `${plan.sessions} ${t.ui.pricing.sessions}`,
        price: plan.price,
        priceCurrency: "RON",
        description: plan.features.join(", "),
        offeredBy: { "@id": "#business" },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
