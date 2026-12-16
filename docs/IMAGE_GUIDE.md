# MHERO image guide

All image paths used in code live in **`lib/images.ts`** (`IMAGES.<folder>.<name>`). Images referenced from the content files (`data/*.json`) keep their path there. Files live in `public/images/<folder>/`.

## Rules

- **Format:** WebP for photos (quality 80-85). PNG only for logos or artwork that needs transparency. SVG for logos and icons.
- **Size:** export at 2x the largest size shown. Keep photos under 400 KB and hero images under 600 KB.
- **Names:** lowercase, hyphens, no spaces (for example `mhero-2-campaign.webp`). Colour variants end in the colour name.
- **Safe area:** `object-cover` crops to fill the frame, so keep the subject and any logo or text in the centre 70% of the image.
- **To replace an image:** save the new file over the old one with the same name, or add it to `public/images/<folder>/` and update `lib/images.ts` (or the `data/*.json` field).

## Recommended sizes by use

| Use | Shown at | Aspect ratio | Export size |
|---|---|---|---|
| Page hero (all inner pages) | full width, 640 px tall | 16:9 (crop is centred) | 2400 x 1350 |
| Home hero slider | full width, 88 vh | 16:9 | 2560 x 1440 |
| Model hero / campaign image | square card or full width | 1:1 | 1600 x 1600 |
| Model card (home, menu) | square or 4:3 | 1:1 | 1200 x 1200 |
| Test-drive preview and tiles | square / 4:3 | 1:1 | 1200 x 1200 |
| Offer image (card, detail) | 560 x 560 detail, 560 px tall card | 1:1 | 1200 x 1200 |
| News / blog card | 315 px tall card | 16:9 | 1280 x 720 |
| Accessory photo | 232 px tall card, 4:3 on its page | 4:3 | 1200 x 900 |
| Showroom card | 16:9, top-aligned | 16:9 | 1280 x 720 |
| Colour viewer photos | full container width, uncropped | as shot (about 16:9) | 2000 px wide |
| Pre-owned vehicle card | 4:3 | 4:3 | 1200 x 900 |
| Logos | height 24-40 px | n/a | SVG, or PNG at 2x |

## Current files

| File | Pixels | KB | Used in |
|---|---|---|---|
| `/images/about-logo-m.png` | 79 x 93 | 1 | `components/discover/LogoStoryHero.tsx` |
| `/images/about-logo-statue.png` | 193 x 157 | 39 | `components/discover/LogoStoryHero.tsx` |
| `/images/al-ghurair-showroom.png` | 2020 x 1152 | 2384 | `components/home/AlGhurairSection.tsx`, `lib/showrooms.ts` |
| `/images/best-of-both-mhero-1-v2.webp` | 2752 x 1536 | 116 | no direct reference (built from a pattern, or unused) |
| `/images/best-of-both-mhero-1.webp` | 2752 x 1536 | 116 | `components/home/BestOfBothWorlds.tsx` |
| `/images/best-of-both-mhero-2-v2.webp` | 2752 x 1536 | 89 | no direct reference (built from a pattern, or unused) |
| `/images/best-of-both-mhero-2.webp` | 2752 x 1536 | 89 | `app/models/[slug]/page.tsx` |
| `/images/gallery/blog-battery-care.webp` | 1080 x 664 | 30 | `app/discover/blog/[slug]/page.tsx`, `app/discover/blog/page.tsx` |
| `/images/gallery/blog-design-philosophy.webp` | 1200 x 1001 | 95 | `app/discover/blog/[slug]/page.tsx`, `app/discover/blog/page.tsx` |
| `/images/gallery/blog-life-with-mhero.webp` | 1200 x 800 | 50 | `app/discover/blog/page.tsx`, `app/discover/news/[slug]/page.tsx`, `app/discover/news/page.tsx` |
| `/images/gallery/mhero-photo-01.webp` | 1600 x 1068 | 410 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-02.webp` | 3000 x 2001 | 323 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-03.webp` | 2000 x 1334 | 127 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-04.webp` | 2600 x 1734 | 137 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-05.webp` | 3000 x 3000 | 182 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-06.webp` | 1080 x 720 | 146 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-07.webp` | 2700 x 1801 | 688 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-08.webp` | 1080 x 720 | 162 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-09.webp` | 2000 x 1333 | 146 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-10.webp` | 2600 x 1733 | 272 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-11.webp` | 3200 x 2133 | 264 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-12.webp` | 2435 x 1370 | 258 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-13.webp` | 3600 x 2400 | 218 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-14.webp` | 1600 x 1067 | 111 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-15.webp` | 3200 x 2133 | 329 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-16.webp` | 2000 x 1333 | 177 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-17.webp` | 2000 x 1333 | 433 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-18.webp` | 1080 x 664 | 32 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-19.webp` | 2000 x 2000 | 1063 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-20.webp` | 2600 x 1950 | 276 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-21.webp` | 2000 x 1575 | 524 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-22.webp` | 2000 x 1500 | 356 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-23.webp` | 2000 x 3618 | 165 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-24.webp` | 1600 x 1200 | 292 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-25.webp` | 2000 x 1726 | 719 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-26.webp` | 2000 x 1125 | 544 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-27.webp` | 3000 x 1900 | 94 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-28.webp` | 3000 x 1979 | 208 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-29.webp` | 1080 x 754 | 200 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-30.webp` | 1600 x 1335 | 164 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-31.webp` | 2000 x 1669 | 254 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-32.webp` | 3200 x 2179 | 492 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-33.webp` | 1600 x 1200 | 273 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-34.webp` | 2000 x 966 | 143 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-35.webp` | 2922 x 1586 | 316 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-36.webp` | 2000 x 966 | 141 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-37.webp` | 1380 x 848 | 63 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-38.webp` | 2700 x 1801 | 462 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-39.webp` | 2700 x 1801 | 688 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-40.webp` | 1080 x 720 | 193 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-41.webp` | 1600 x 1067 | 478 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-42.webp` | 1380 x 848 | 58 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-43.webp` | 1284 x 1284 | 44 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-44.webp` | 2500 x 1668 | 193 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/mhero-photo-45.webp` | 2000 x 2000 | 475 | no direct reference (built from a pattern, or unused) |
| `/images/gallery/night-exterior.webp` | 2000 x 1333 | 84 | `app/discover/about/page.tsx` |
| `/images/heroes/about-hero.webp` | 2000 x 1125 | 534 | `app/discover/about/page.tsx` |
| `/images/heroes/after-sales-hero.webp` | 2000 x 1669 | 239 | `app/after-sales/page.tsx` |
| `/images/heroes/blog-hero.webp` | 2000 x 1333 | 117 | `app/discover/blog/page.tsx` |
| `/images/heroes/book-service-hero.webp` | 1080 x 754 | 195 | `app/after-sales/book-service/page.tsx` |
| `/images/heroes/contact-hero.webp` | 2922 x 1586 | 301 | `app/contact/page.tsx`, `app/faqs/page.tsx`, `app/models/compare/page.tsx` |
| `/images/heroes/heroes-h1.png` | 1504 x 846 | 1604 | `components/discover/StackingHeroCards.tsx` |
| `/images/heroes/heroes-h2.png` | 1504 x 846 | 1994 | `components/discover/StackingHeroCards.tsx` |
| `/images/heroes/heroes-h3.png` | 1504 x 855 | 498 | `components/discover/StackingHeroCards.tsx` |
| `/images/heroes/heroes-h4.png` | 1504 x 846 | 1324 | `components/discover/StackingHeroCards.tsx` |
| `/images/heroes/legal-hero.webp` | 2000 x 2000 | 1042 | `app/cookies-policy/page.tsx`, `app/pre-owned/page.tsx`, `app/privacy-policy/page.tsx`, `app/terms/page.tsx` |
| `/images/heroes/models-hero.png` | 1280 x 720 | 1610 | `app/models/page.tsx` |
| `/images/heroes/offers-hero.webp` | 2000 x 1086 | 181 | `app/offers/page.tsx` |
| `/images/heroes/test-drive-hero.webp` | 1600 x 1068 | 412 | `app/models/test-drive/page.tsx` |
| `/images/mhero-1-colour-matte-grey.webp` | 1080 x 720 | 42 | `data/models.json` |
| `/images/mhero-1-colour-obsidian-black.webp` | 1916 x 1277 | 96 | `data/ar/models.json`, `data/models.json` |
| `/images/mhero-1-colour-racing-green.webp` | 1916 x 1277 | 98 | `data/ar/models.json`, `data/models.json` |
| `/images/mhero-2-colour-clouds-white.png` | 2302 x 818 | 1102 | `data/ar/models.json`, `data/models.json` |
| `/images/mhero-2-colour-olive-green.png` | 2292 x 822 | 1433 | `data/ar/models.json`, `data/models.json` |
| `/images/mhero-2-colour-piano-black.png` | 2292 x 820 | 1219 | `data/ar/models.json`, `data/models.json` |
| `/images/mhero-logo.png` | 392 x 79 | 3 | `components/layout/Footer.tsx`, `components/layout/Navbar.tsx` |
| `/images/mhero-technology-park.png` | 960 x 640 | 1557 | `app/discover/about/page.tsx` |
| `/images/models/accessory-cargo-net.webp` | 1200 x 792 | 41 | `lib/accessories.ts` |
| `/images/models/accessory-roof-platform.webp` | 1200 x 800 | 196 | `lib/accessories.ts` |
| `/images/models/accessory-roof-rack.webp` | 1200 x 675 | 213 | `lib/accessories.ts` |
| `/images/models/accessory-towing.webp` | 1200 x 800 | 194 | `lib/accessories.ts` |
| `/images/models/cabin-premium.webp` | 1800 x 1200 | 81 | `app/models/[slug]/page.tsx`, `app/models/finance-calculator/page.tsx` |
| `/images/models/interior-beige.png` | 2866 x 1148 | 3841 | `data/ar/models.json`, `data/models.json` |
| `/images/models/interior-black.png` | 2324 x 830 | 3774 | `data/ar/models.json`, `data/models.json` |
| `/images/models/mhero-1-best-of-both.webp` | 474 x 316 | 10 | `app/models/[slug]/page.tsx` |
| `/images/models/mhero-1-campaign-trim.png` | 1223 x 1264 | 2608 | `components/finance/FinanceCalculator.tsx`, `components/forms/TestDriveForm.tsx`, `components/layout/ModelsMegaMenu.tsx`, `components/models/CompareDragDrop.tsx`, `data/ar/models.json`, `data/models.json` |
| `/images/models/mhero-2-best-of-both.webp` | 3840 x 2176 | 248 | `components/home/BestOfBothWorlds.tsx` |
| `/images/models/mhero-2-campaign-trim.png` | 1188 x 1194 | 2250 | `components/finance/FinanceCalculator.tsx`, `components/forms/TestDriveForm.tsx`, `components/layout/ModelsMegaMenu.tsx`, `components/models/CompareDragDrop.tsx`, `data/ar/models.json`, `data/models.json` |
| `/images/models/service-maintenance.webp` | 1000 x 1000 | 336 | `app/after-sales/page.tsx`, `lib/showrooms.ts` |
| `/images/models/service-software.webp` | 1000 x 750 | 111 | `app/after-sales/page.tsx` |
| `/images/offers/mhero-0-percent-5-years-mhero2.png` | 1702 x 1698 | 4573 | `data/ar/offers.json`, `data/offers.json` |
| `/images/offers/mhero-0-percent-5-years.png` | 1702 x 1700 | 4462 | `data/ar/offers.json`, `data/offers.json` |
