# MR Studio — One-Page Website Design & Development

**Tagline:** *"Digital Experiences. Real Business Growth."*  
**Founder:** Meet Rathod  
**Location:** Bhavnagar, Gujarat, India  
**Email:** `mrstudio.officialcontact@gmail.com`  
**WhatsApp:** `8758068393` (`https://wa.me/918758068393`)  
**Direct Call:** `9998528511` (`tel:+919998528511`)

---

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (Brand Palette: Forest Green `#123C35`, Warm Ivory `#F6F4EE`, Muted Gold `#C59B63`, Charcoal `#202A26`, Pure White `#FFFFFF`)
- **React Router** (`react-router-dom`)
- **Framer Motion**
- **Lucide React**

---

## Agency Pages

MR Studio's agency website includes six pages:
1. **Home (`/`)** — Hero section, desktop & mobile one-page website mockup, services overview, featured demo projects, Why Choose MR Studio, working process, ₹5,999 pricing preview, and inquiry CTA.
2. **Services (`/services`)** — Focused exclusively on **Professional One-Page Website Design & Development**, detailing all sections included in one scrolling webpage and target customer categories.
3. **Portfolio (`/portfolio`)** — Showcases **BrightPath Academy** and **AuraCare Dental Clinic** clearly labeled as **Demo / Concept Projects** with desktop and mobile mockups and live demo links.
4. **Pricing (`/pricing`)** — Single primary package (**Professional One-Page Website — ₹5,999**, 7-day delivery), delivery policy, and transparent pricing conditions.
5. **About Us (`/about`)** — Introduces founder Meet Rathod, studio mission, development approach, technologies used, and working process.
6. **Contact (`/contact`)** — Separate WhatsApp (`8758068393`), Call (`9998528511`), and Email (`mrstudio.officialcontact@gmail.com`) cards plus a validated 8-field inquiry form routed to WhatsApp.

---

## Custom Logo & SVG Assets

Located in `public/` and `src/components/BrandLogo.jsx`:
- `public/favicon.svg` — Interlocked MR monogram favicon
- `public/logo-monogram.svg` — Standalone SVG monogram
- `public/logo-horizontal.svg` & `public/logo-horizontal-light-bg.svg` — Main horizontal logo (light background)
- `public/logo-horizontal-dark-bg.svg` — Horizontal logo (dark background)
- `public/logo-square.svg` — Square MR logo
- `public/og-image.svg` — Open Graph social preview banner

---

## Local Development

```bash
cd mr-studio
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

The production output is generated in `dist/`.

---

## Upload to GitHub

```bash
git init
git add .
git commit -m "Build MR Studio agency website"
git branch -M main
git remote add origin https://github.com/<your-username>/mr-studio.git
git push -u origin main
```

---

## Deploy to Cloudflare Pages

This repository includes `public/_redirects` (`/* /index.html 200`) for clean React Router SPA routing on Cloudflare Pages.

1. Go to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select your repository.
3. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.

Alternatively, deploy directly via Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name=mr-studio
```
