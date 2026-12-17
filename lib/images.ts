/**
 * Single source of truth for image paths used in code.
 * Files live in /public/images. Sizes and aspect ratios: see docs/IMAGE_GUIDE.md.
 * (Images referenced from the content in /data/*.json keep their path there.)
 */
export const IMAGES = {
  gallery: {
    blogBatteryCare: "/images/gallery/blog-battery-care.webp",
    blogDesignPhilosophy: "/images/gallery/blog-design-philosophy.webp",
    blogLifeWithMhero: "/images/gallery/blog-life-with-mhero.webp",
    nightExterior: "/images/gallery/night-exterior.webp",
  },
  heroes: {
    aboutHero: "/images/heroes/about-hero.webp",
    afterSalesHero: "/images/heroes/after-sales-hero.webp",
    blogHero: "/images/heroes/blog-hero.webp",
    bookServiceHero: "/images/heroes/book-service-hero.webp",
    contactHero: "/images/heroes/contact-hero.webp",
    heroesH1: "/images/heroes/heroes-h1.png",
    heroesH2: "/images/heroes/heroes-h2.png",
    heroesH3: "/images/heroes/heroes-h3.png",
    heroesH4: "/images/heroes/heroes-h4.png",
    legalHero: "/images/heroes/legal-hero.webp",
    modelsHero: "/images/heroes/models-hero.png",
    offersHero: "/images/heroes/offers-hero.webp",
    testDriveHero: "/images/heroes/test-drive-hero.webp",
  },
  models: {
    x700ComingSoon: "/images/models/x700-coming-soon-desert.webp",
    accessoryCargoNet: "/images/models/accessory-cargo-net.webp",
    accessoryRoofPlatform: "/images/models/accessory-roof-platform.webp",
    accessoryRoofRack: "/images/models/accessory-roof-rack.webp",
    accessoryTowing: "/images/models/accessory-towing.webp",
    cabinPremium: "/images/models/cabin-premium.webp",
    mhero1BestOfBoth: "/images/models/mhero-1-best-of-both.webp",
    mhero1Campaign: "/images/models/mhero-1-campaign-trim-s.png",
    mhero2BestOfBoth: "/images/models/mhero-2-best-of-both.webp",
    mhero2Campaign: "/images/models/mhero-2-campaign-trim-s.png",
    serviceMaintenance: "/images/models/service-maintenance.webp",
    serviceSoftware: "/images/models/service-software.webp",
  },
  root: {
    aboutLogoM: "/images/about-logo-m.png",
    aboutLogoStatue: "/images/about-logo-statue.png",
    alGhurairShowroom: "/images/al-ghurair-showroom.png",
    bestOfBothMhero1: "/images/best-of-both-mhero-1.webp",
    bestOfBothMhero2: "/images/best-of-both-mhero-2.webp",
    mheroLogo: "/images/mhero-logo.png",
    mheroTechnologyPark: "/images/mhero-technology-park.png",
  },
} as const;
