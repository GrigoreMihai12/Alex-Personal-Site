import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import { ro } from "@/lib/i18n/ro";
import { siteMeta } from "@/data/site";
import { JsonLd } from "@/components/JsonLd";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alexsinar.ro"),
  title: {
    default: `${siteMeta.name} — ${ro.siteConfig.title} ${ro.siteConfig.location} | 18GYM Park Lake`,
    template: `%s | ${siteMeta.name}`,
  },
  description: ro.siteConfig.description,
  keywords: [
    "antrenor personal Cluj",
    "personal trainer Cluj-Napoca",
    "antrenor sala Cluj",
    "plan alimentar Cluj",
    "antrenamente personalizate Cluj",
    "18gym Park Lake",
    "slăbit Cluj",
    "masă musculară Cluj",
  ],
  authors: [{ name: siteMeta.name }],
  creator: siteMeta.name,
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: "https://alexsinar.ro",
    siteName: siteMeta.name,
    title: `${siteMeta.name} — ${ro.siteConfig.title} ${ro.siteConfig.location}`,
    description: ro.siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteMeta.name} — ${ro.siteConfig.title} Cluj`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMeta.name} — ${ro.siteConfig.title} ${ro.siteConfig.location}`,
    description: ro.siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: "https://alexsinar.ro",
  },
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon.svg?v=2",
    apple: "/favicon.svg?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${oswald.variable} ${inter.variable}`}>
      <head />
      <body className="antialiased">
        <LanguageProvider>
          <JsonLd />
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
