# Head-to-Head SEO & Page-1 Playbook: Outranking Basin Pool Designs & Master Pools Guild
**Client:** Pools By Elio (`https://www.poolsbyelio.net/`)  
**Target Competitors:** `https://basinpooldesigns.com/` & `https://www.masterpoolsguild.com/`  
**Date:** December 3, 2026  

---

## 1. Why Those Two Competitors Currently Rank on Page 1

### A. Basin Pool Designs (`basinpooldesigns.com`)
- **What they do well:**
  1. **Ultra-luxury neighborhood targeting:** Explicit pages/copy targeting **Belle Meade**, **Forest Hills**, **Green Hills**, **Oak Hill**, **Franklin**, and **Brentwood** gated enclaves (Governors Club, Annandale, Witherspoon).
  2. **Architectural & engineering vocabulary:** Targets high-ticket terms like **Lautner-edge / perimeter-overflow pools**, **sloped/hillside gunite engineering**, **plunge/cocktail pools**, and **3D pool modeling**.
  3. **High-trust third-party authority links:** Active **Houzz Pro** portfolio, **Pool Magazine** editorial feature, **Fine Nashville**, and **PoolPad** listings.
- **Where Pools By Elio beats them:**
  - **25+ years in Nashville** vs. a newer rebranded firm (formerly Bloom Outdoor Environments).
  - **100% in-house crew (zero subcontractors)** with co-founder Jonathan Elio Rodriguez on site daily.
  - **Major commercial aquatic pedigree** (Sound Waves lazy river at Gaylord Opryland + downtown Nashville hospitality pool bars) — Basin is residential-only.

### B. Master Pools Guild (`masterpoolsguild.com`)
- **What they do well:**
  1. **Complete pool-style taxonomy:** Dedicated canonical landing pages for every luxury pool type (`Geometric`, `Infinity`, `Plunge / Cocktail`, `Lap`, `Spas`, `Freeform`, `Indoor`).
  2. **High national domain authority:** Aggregated links from dozens of member builders across the US.
- **Where Pools By Elio beats them locally:**
  - Master Pools Guild is a **national directory**, not a local Nashville builder (their nearest listed members include out-of-state Huntsville builders like Burleson).
  - Google's local algorithm heavily favors a **physically headquartered Nashville business (`412 Ezell Pike, Nashville, TN 37217`)** with strong local neighborhood pages, Google Business Profile signals, and genuine Middle Tennessee homeowner reviews.

---

## 2. On-Site Gaps Closed Today (8 New Canonical Pages Added — 40 Total Indexed URLs)

| Gap Identified Against Competitors | New Canonical Page Implemented | Target Keywords |
|---|---|---|
| Master Pools Guild & Basin rank for modern/Lautner-edge pools | [`/geometric-modern-pools`](https://www.poolsbyelio.net/geometric-modern-pools) | geometric swimming pools Nashville TN, modern gunite pool builder, perimeter overflow / knife-edge pool |
| Booming urban Nashville small-lot pool demand | [`/plunge-cocktail-pools`](https://www.poolsbyelio.net/plunge-cocktail-pools) | plunge pool builder Nashville TN, cocktail pool Nashville, custom gunite spool Brentwood |
| Master Pools Guild lap pool style page | [`/lap-pools`](https://www.poolsbyelio.net/lap-pools) | lap pool builders Nashville TN, custom inground lap pool Tennessee |
| Dedicated spa & pool-spa combination page | [`/custom-spas-hot-tubs`](https://www.poolsbyelio.net/custom-spas-hot-tubs) | custom inground spa builder Nashville, spillover spa construction Franklin Brentwood |
| Basin dominates Belle Meade / Forest Hills / Green Hills | [`/pool-builders-belle-meade-tn`](https://www.poolsbyelio.net/pool-builders-belle-meade-tn) | pool builders Belle Meade TN, luxury pool builders Green Hills, custom pools Forest Hills Oak Hill |
| Lake-view Middle TN corridor gap | [`/pool-builders-hendersonville-mt-juliet-tn`](https://www.poolsbyelio.net/pool-builders-hendersonville-mt-juliet-tn) | pool builders Hendersonville TN, pool builders Mount Juliet TN, Old Hickory Lake infinity pool |
| Basin's #1 engineering differentiator (steep slopes/limestone) | [`/resources/sloped-lot-hillside-pool-construction-tennessee`](https://www.poolsbyelio.net/resources/sloped-lot-hillside-pool-construction-tennessee) | sloped yard pool construction Nashville TN, hillside infinity pool builder Tennessee |
| Architectural edge comparison queries | [`/resources/infinity-edge-vs-perimeter-overflow-pools`](https://www.poolsbyelio.net/resources/infinity-edge-vs-perimeter-overflow-pools) | infinity edge vs perimeter overflow pool, Lautner edge / knife edge pool explained |

All 8 new URLs are automatically wired into `/sitemap.xml` (now **40 canonical `https://www.poolsbyelio.net` URLs**), `JsonLdSchema.tsx` (`OfferCatalog` + `knowsAbout`), `Footer.tsx`, `FaqMapSection.tsx` (homepage community links), and `public/llms.txt`.

---

## 3. What Actually Moves You onto Page 1 Next (Off-Page & Authority Checklist)

Your on-site technical SEO, schema, internal linking, and 40-page topical architecture now match or exceed both competitors. To overtake `basinpooldesigns.com` and `masterpoolsguild.com` on Page 1 of Google over the next 60–120 days, focus on the **4 off-page ranking levers code alone cannot build**:

1. **Google Business Profile (Map Pack = Top of Page 1 above organic links):**
   - Ask every satisfied past and current client for a detailed Google Review mentioning their city (*"custom gunite pool in Brentwood"*, *"spillover spa in Belle Meade"*, *"pool remodeling in Franklin"*).
   - Post 4–6 original job-site photos/month directly to GBP and reply to every review within 48 hours.
2. **Match & Beat Basin's Exact Authority Backlinks:**
   - **Claim & build out a Houzz Pro profile** (`houzz.com/professionals`) with 15–20 real tagged projects in Nashville, Belle Meade, Franklin, and Brentwood linking to `https://www.poolsbyelio.net/`.
   - **Pitch `Pool Magazine` (`poolmagazine.com`) & `Fine Nashville` / `Nashville Lifestyles` / `StyleBlueprint`** with high-resolution twilight photography of your best Nashville backyard or downtown pool-bar build (these exact editorial domains currently power Basin's authority!).
   - **Get listed in manufacturer & trade directories:** Pentair / Hayward / Jandy dealer locators, **PHTA** (`phta.org`), **HBAMT** (`hbamt.org`), and **Nashville Area Chamber of Commerce**.
3. **Publish 3–5 Real Documented Case Studies Under `/projects/`:**
   - Upload real, owner-approved before/after & twilight photography for 1 Belle Meade build, 1 Franklin hillside build, 1 Brentwood outdoor-living build, and your Sound Waves / downtown hospitality work with real dimensions, materials, and homeowner quotes.
4. **Google Search Console Indexing Kickstart (5 Minutes Right After Deploy):**
   - In Google Search Console for `https://www.poolsbyelio.net/`, resubmit `https://www.poolsbyelio.net/sitemap.xml` and use **URL Inspection → Request Indexing** on your top 8 priority landing pages (`/`, `/pool-builders-nashville-tn`, `/pool-builders-belle-meade-tn`, `/pool-builders-franklin-tn`, `/pool-builders-brentwood-tn`, `/gunite-pool-construction`, `/geometric-modern-pools`, `/plunge-cocktail-pools`).
   - *(Geo-blocking note: Because `src/proxy.ts` allows `US` and `NP`, US-based Googlebot crawls normally. Keep in mind that non-US SEO audit bots like Europe-hosted Ahrefs/Semrush crawlers will receive `403` unless US proxies are used.)*
