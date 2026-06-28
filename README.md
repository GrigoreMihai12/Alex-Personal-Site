# Site-Alex — Sinar Lazăr Alexandru, Antrenor Personal Cluj

Site de prezentare modern, single-page, pentru antrenorul personal **Sinar Lazăr Alexandru** din Cluj-Napoca.

## Tehnologii

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS 4** — temă dark premium
- **React Three Fiber** — fundal 3D animat la scroll
- **Framer Motion** — animații secțiuni
- **Lenis** — smooth scroll
- Deploy pe **Vercel**

## Dezvoltare locală

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

## Editare conținut

Tot conținutul site-ului (texte, prețuri, certificări, FAQ) se editează în:

```
data/content.ts
```

După modificări, salvează fișierul — site-ul se reîncarcă automat în dev mode.

### Adăugare testimoniale / galerie

În `data/content.ts`, completează array-urile:

```typescript
export const galleryItems = [
  { src: "/images/antrenament-1.jpg", alt: "Descriere poză" },
];

export const testimonials = [
  { name: "Maria P.", text: "Experiența mea...", rating: 5 },
];
```

### Formular contact

Formularul a fost eliminat. Contactul se face prin telefon, Instagram sau butonul WhatsApp flotant.

## Deploy pe Vercel

### Pas 1 — GitHub

```bash
git init
git add .
git commit -m "Site prezentare antrenor personal Cluj"
git branch -M main
git remote add origin https://github.com/USER/site-alex.git
git push -u origin main
```

### Pas 2 — Vercel

1. Mergi pe [vercel.com](https://vercel.com) și autentifică-te cu GitHub
2. **Add New Project** → selectează repo-ul
3. Framework: **Next.js** (detectat automat)
4. Click **Deploy**

Site-ul va fi live la `https://site-alex.vercel.app` (sau similar).

### Pas 3 — Domeniu custom (.ro)

#### Recomandări domeniu (prioritate)

1. **`alexsinar.ro`** — scurt, memorabil, match cu Instagram
2. **`sinarfitness.ro`** — alternativă profesională
3. **`antrenorcluj-sinar.ro`** — bun pentru SEO local

#### Unde cumperi

- [rotld.ro](https://rotld.ro) — registrar oficial .ro (~10–12 EUR/an)
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) — preț cost, fără markup

#### Conectare domeniu la Vercel

1. Vercel Dashboard → proiect → **Settings** → **Domains**
2. Adaugă domeniul (ex. `alexsinar.ro`)
3. Vercel îți arată record-urile DNS necesare
4. În panoul registrar-ului, adaugă:
   - **A record:** `76.76.21.21`
   - **CNAME** pentru `www`: `cname.vercel-dns.com`
5. Așteaptă propagarea DNS (5 min – 48h)

#### Email profesional (opțional)

- [Zoho Mail Free](https://www.zoho.com/mail/) — `contact@alexsinar.ro` gratuit
- [ImprovMX](https://improvmx.com) — forwarding email gratuit

### Pas 4 — Actualizare URL în SEO

După ce ai domeniul, actualizează URL-ul în:

- `app/layout.tsx` — `metadataBase`
- `app/sitemap.ts` — URL sitemap
- `app/robots.ts` — URL sitemap
- `components/JsonLd.tsx` — URL-uri schema.org

## Structura site-ului

| Secțiune | ID anchor |
|----------|-----------|
| Hero | — |
| Despre | `#despre` |
| Servicii | `#servicii` |
| Prețuri | `#preturi` |
| Rezultate | `#rezultate` |
| Galerie | `#galerie` |
| Testimoniale | `#testimoniale` |
| Locație | `#locatie` |
| FAQ | `#faq` |
| Contact | `#contact` |

## Performanță

- Fundal 3D dezactivat pe mobile (<768px) și `prefers-reduced-motion`
- Fallback gradient CSS pe dispozitive fără WebGL
- Imagini optimizate cu `next/image` când sunt adăugate

## Contact antrenor

- WhatsApp: [0757 304 261](https://wa.me/40757304261)
- Instagram: [@alexsinar_pt](https://instagram.com/alexsinar_pt)
- Locație: 18gym Park Lake, Cluj-Napoca
