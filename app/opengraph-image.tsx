import { ImageResponse } from "next/og";
import { ro } from "@/lib/i18n/ro";
import { siteMeta } from "@/data/site";

export const runtime = "edge";
export const alt = `${siteMeta.name} — ${ro.siteConfig.title} Cluj-Napoca`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a1510 50%, #0a0a0a 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#d4a853",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          {ro.siteConfig.title} · {ro.siteConfig.location}
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: "#f5f5f5",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          Sinar Lazăr Alexandru
        </div>
        <div
          style={{
            fontSize: 32,
            color: "#d4a853",
            marginTop: 24,
          }}
        >
          {ro.siteConfig.tagline}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 20,
            color: "#a3a3a3",
          }}
        >
          {siteMeta.gym} · WhatsApp {siteMeta.whatsappDisplay}
        </div>
      </div>
    ),
    { ...size }
  );
}
