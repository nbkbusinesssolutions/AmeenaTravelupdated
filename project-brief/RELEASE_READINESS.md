# Ameena Travels — Pre-Release Readiness Assessment (Stage A4 Gate)

Date: 2026-12-11
Status: **HOLD AT PRE-RELEASE GATE — NOT YET RELEASE-READY FOR PUBLIC LAUNCH**

---

## 1. Release Gate Summary

| Release Gate | Status | Evidence / Blocker |
|---|---|---|
| Core routing & application stability | **PASS** | 15 routes verified (`200` + graceful `404`), 38 Vitest checks pass, `0` console errors in live Chromium pass |
| 35 vehicle records & 6 service categories | **PASS** | Verified against `FLEET_PRESERVATION.csv` (`35/35`) |
| Quotation flow & WhatsApp / Phone / Copy fallbacks | **PASS** | All 3 entry modes, 6 domain schemas, `Asia/Kolkata` timing checks, and review/edit round-trip tested |
| Pricing confidentiality & privacy | **PASS** | `0` rental rates, credentials, or API keys in source, rendered HTML, JSON-LD, or `.output/` bundles |
| Responsive layout (`320px–1920px`) & accessibility | **PASS** | Zero horizontal overflow across 9 viewports, dark-surface `:focus-visible` contrast fixed, labels/landmarks verified |
| **Owner-supplied automotive & brand photography** | **BLOCKED (PENDING)** | `public/images/{brand,editorial,fleet,hero,services}/` contain `.gitkeep` only (`0` photographic assets supplied) |
| **Production hosting target & verified domain** | **PENDING STAGE A5** | Default `cloudflare-module` vs `node-server` (`preview:node`), `VITE_SITE_URL` canonical host, and `sitemap.xml` awaiting hosting decision |
| **Post-asset Lighthouse & CWV lab/field verification** | **PENDING STAGE A5** | Final `LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1` checks require authentic optimized `.webp`/`.avif` photography and production host headers |

---

## 2. Exact Stage A5 Pre-Launch Checklist (Before Deploying Live)

1. **Integrate Owner Photography (`src/lib/ameena-assets.ts` + `public/images/`)**:
   - Place approved `.webp`/`.jpg` files into `public/images/{brand,hero,fleet,services,editorial}/` following `project-brief/IMAGE_REQUIREMENTS.md`.
   - Map each asset key cleanly in `src/lib/ameena-assets.ts` (`type: "image"` with explicit `width`, `height`, and verified alt descriptions; keep missing vehicles on clean temporary silhouettes rather than substituting unverified stock).
   - Visually inspect every integrated vehicle card, service mosaic tile, hero frame, and detail gallery (`/` through `/fleet/$vehicleId`).
2. **Confirm Hosting Adapter & Environment**:
   - Confirm whether production deploys on Cloudflare Workers/Pages (`bun run build`, default Nitro `cloudflare-module`) or Node SSR (`NITRO_PRESET=node-server bun run build`, served via `.output/server/index.mjs`).
   - Configure `VITE_SITE_URL` (e.g. final verified `https://...` domain) at build time so `buildSeoHead` and `buildAutoRentalJsonLd` emit canonical `<link rel="canonical">`, `og:url`, and `url`.
3. **Search Console & Final SEO Assets**:
   - Publish `public/sitemap.xml` covering `/`, `/fleet`, `/services`, `/services/*`, and all 35 `/fleet/$vehicleId` URLs (excluding `/enquiry`), and uncomment/add `Sitemap:` in `public/robots.txt`.
4. **Final Production Smoke Test & Telemetry Baseline**:
   - Verify HTTP 200 / SSL / security headers / zero broken image requests on the staging deployment.
   - Capture final desktop & mobile Lighthouse audits (`Performance`, `Accessibility`, `Best Practices`, `SEO`) with authentic photography loaded.
   - Confirm one controlled internal end-to-end WhatsApp handoff link test with owner sign-off without spamming external numbers.
