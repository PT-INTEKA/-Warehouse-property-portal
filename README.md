# Warehouse Property Portal

A lightweight, SEO-focused bilingual (**English / Indonesian**) landing page built for an independent **industrial & commercial property marketing agency**. Designed to rank on Google for product-intent search queries (such as *warehouse for rent*, *warehouse for sale*, *industrial property agent*, and *sewa/jual gudang*) and convert visitors directly via **WhatsApp**, **Email**, or **Phone**.

> **Status:** Initial Prototype — Ready for client branding, area coverage, and contact details.

---

## Key Features

- **Focused, Simple Layout** — Streamlined 3-section structure: Hero, **What We Offer**, and **Direct Contact** (WhatsApp, Email, Direct Phone + quick inquiry form supporting both WhatsApp and Email).
- **SEO-Ready Architecture** — Semantic HTML5, meta tags, Open Graph & Twitter Cards, `hreflang` alternates, `robots.txt`, `sitemap.xml`, and `RealEstateAgent` JSON-LD structured data.
- **Bilingual (`EN` default / `ID`)** — Instant language toggle with smooth transitions and URL parameter support (`?lang=en` / `?lang=id`).
- **All-Platform Responsive** — Fluid layout adapting across compact phones (`320px+`), smartphones, tablets (including iPad Pro 13" mobile layout), laptops, and ultrawide monitors with safe-area support (`viewport-fit=cover`).
- **Smooth Micro-Interactions** — Scroll progress bar, ScrollSpy nav underline, button ripple feedback, cursor-tracking card spotlight, inertia-based hero tilt, staggered scroll-reveal, click-to-copy contact actions, and live toast notifications.
- **Zero Build Step & Copyright-Safe** — Pure HTML, CSS, and vanilla JavaScript with original AI-generated architectural visuals, inline custom SVGs, and SIL OFL Google Fonts.

---

## Project Structure

```text
warehouse-property-portal/
├── index.html                  # Semantic SEO markup, Open Graph & JSON-LD schema
├── styles.css                  # Responsive styles, animations & visual effects
├── config.js                   # Centralized client branding & contact configuration
├── script.js                   # Bilingual toggle, WhatsApp/Email inquiry & interactions
├── wrangler.jsonc              # Cloudflare Workers / Wrangler local dev & routing config
├── .assetsignore               # Excludes internal/config files from public static assets
├── .gitignore                  # Git ignore rules (.wrangler/, node_modules/, etc.)
├── robots.txt                  # Search engine crawler rules
├── sitemap.xml                 # XML sitemap with bilingual hreflang links
├── README.md                   # Project documentation
└── assets/
    └── images/
        ├── hero-warehouse.jpg      # Original warehouse exterior illustration
        ├── warehouse-interior.jpg  # Original warehouse interior illustration
        └── commercial-estate.jpg   # Original industrial & commercial estate illustration
```

---

## Quick Customization (Client Data)

1. **Update Branding & Contact Info (`config.js`)**
   Edit `window.SITE_CONFIG` in `config.js`:
   ```js
   window.SITE_CONFIG = {
     brandName: "Your Company / Agency Name",
     agentName: "Agent / Marketing Team Name",
     whatsappNumber: "6281200000000", // International format without "+" or spaces
     phoneDisplay: "+62 812-0000-0000",
     email: "contact@yourdomain.com",
     defaultLang: "en"
   };
   ```
   All WhatsApp buttons, `mailto:` links, `tel:` links, copy buttons, and brand labels update automatically.

2. **Update Live Domain & SEO Metadata**
   Replace `https://domain-anda.com` with your production domain in:
   - `index.html` (`canonical`, `hreflang`, `og:url`, `og:image`, `twitter:image`, and JSON-LD)
   - `robots.txt`
   - `sitemap.xml`

---

## Local Simulation (Cloudflare Wrangler) & Deployment

Simulate Cloudflare routing locally without deploying:

- **Cloudflare Pages simulation** (runs at `http://localhost:8788`):
  ```bash
  npx wrangler pages dev .
  ```
- **Cloudflare Workers Static Assets simulation** (runs at `http://localhost:8787`):
  ```bash
  npx wrangler dev
  ```

### Routing Verification
- Existing files (`/styles.css`, `/script.js`, `/assets/images/*`, `/robots.txt`, `/sitemap.xml`) are served normally.
- Any unknown or nested path (e.g., `/warehouse`, `/rent/gudang`, `/unknown-page`) automatically falls back to `index.html` with HTTP `200` instead of `404` (handled natively by Cloudflare Pages SPA mode when no `404.html` is present, and via `not_found_handling: "single-page-application"` in `wrangler.jsonc` for Workers Static Assets).
- Internal files (`wrangler.jsonc`, `README.md`, `.git`, `.wrangler`) are excluded from public serving via `.assetsignore`.

### Deploy
Connect this repository directly to **Cloudflare Pages** or deploy via `npx wrangler deploy`.

---

## Post-Launch SEO Checklist

1. Verify the live domain in **Google Search Console** and submit `sitemap.xml`.
2. Add target cities/industrial zones (e.g., *Cikarang*, *Karawang*, *Bekasi*, *Tangerang*) to the page `<title>`, `<meta name="description">`, and JSON-LD `areaServed`.
3. Connect the live URL to a **Google Business Profile** for stronger local search visibility.

---

## Copyright & Legal Notice

- All property visuals in `assets/images/` are original AI-generated assets free of third-party trademarks, logos, or watermarks, used strictly as representative illustrations.
- Icons are custom inline SVGs; fonts (`Plus Jakarta Sans` and `Inter`) are loaded under the open-source SIL Open Font License.
