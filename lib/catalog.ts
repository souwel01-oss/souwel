import { plainName } from "@/lib/display-name";
import { HOSPITALITY_GROUPS, hospitalityItemHref } from "@/lib/hospitality";
import { TERRY_PRODUCTS, terryCardSummary, terryProductHref } from "@/lib/terry-towels";
import { BED_LINEN_PRODUCTS, bedLinenCardSummary, bedLinenProductHref } from "@/lib/bed-linen";
import { FB_PRODUCTS, fbProductHref } from "@/lib/food-beverage";
import { SPA_SALON_PRODUCTS, spaSalonProductHref } from "@/lib/spa-salon";
import { HEALTH_CARE_LINES } from "@/lib/health-care";
import {
  BATH_ROBE_BASE,
  BATH_ROBE_PRODUCTS,
  ECONOMY_TOWEL_PRODUCTS,
  HEALTH_CARE_PRODUCTS,
  economyTowelHref,
  healthCareCardSummary,
  healthCareProductHref,
  type HcProduct,
} from "@/lib/health-care-sheet";
import { COMMERCIAL_ITEMS, commercialItemHref } from "@/lib/commercial";
import { catalogueSummary } from "@/lib/catalogue-summary";
import {
  BATH_ROBE_PRODUCT_PHOTOS,
  BED_LINEN_PHOTOS,
  CARD_SHOTS,
  LINE_PHOTOS,
  terryPhotos,
  type Shot,
} from "@/lib/hospitality-photos";
import { healthCareProductShots } from "@/lib/health-care-photos";
import {
  LINE_PHOTOS as COMMERCIAL_PHOTOS,
  STAND_INS as COMMERCIAL_STAND_INS,
} from "@/lib/commercial-photos";
import { fbImages } from "@/components/hospitality/FoodBevProductDetail";
import { IMAGES as BED_LINEN_STAND_INS } from "@/components/hospitality/BedLinenProductDetail";
import type { HospitalityCardProduct } from "@/components/hospitality/ProductCard";

/**
 * Every product page on the site, for the all-products catalogue (/products).
 *
 * Built from the same data and the same photo lookups as each range's own
 * listing, so a product shows the same card here as on its own page, and a new
 * product appears here the moment it has a page.
 */

export type CatalogSection = { title: string; cards: HospitalityCardProduct[] };
export type CatalogRange = { slug: string; title: string; sections: CatalogSection[] };

const SPA_STAND_INS: Shot[] = [
  { src: "/images/products/towels.jpg", alt: "Stack of folded white towels" },
  { src: "/images/products/other-textile.jpg", alt: "Close-up of plain white woven textile" },
];

function card(
  id: string,
  name: string,
  href: string,
  material: string | null,
  images: Shot[]
): HospitalityCardProduct {
  return {
    id,
    name,
    href,
    quoteHref: href,
    ctaLabel: "View details",
    material: material || null,
    colours: [],
    images: images.slice(0, CARD_SHOTS),
    badge: null,
    rating: null,
  };
}

function hcCard(p: HcProduct, href: string, images: Shot[]) {
  return card(p.slug, plainName(p.name, p.blend), href, healthCareCardSummary(p), images);
}

function build(): CatalogRange[] {
  const hospitality: CatalogSection[] = [
    {
      title: "Terry Towels",
      cards: TERRY_PRODUCTS.map((p) =>
        card(p.slug, plainName(p.name, p.blend), terryProductHref(p), terryCardSummary(p), terryPhotos(p.slug))
      ),
    },
    {
      title: "Economy Bath Towels",
      cards: ECONOMY_TOWEL_PRODUCTS.map((p) =>
        hcCard(p, economyTowelHref(p), healthCareProductShots("towels", p.slug))
      ),
    },
    {
      title: "Bath Robes",
      cards: BATH_ROBE_PRODUCTS.map((p) =>
        hcCard(
          p,
          `${BATH_ROBE_BASE}/${p.slug}`,
          BATH_ROBE_PRODUCT_PHOTOS[p.slug] ?? LINE_PHOTOS["bath-robes"] ?? []
        )
      ),
    },
    {
      title: "Bed Linen",
      cards: BED_LINEN_PRODUCTS.map((p) =>
        card(
          p.slug,
          plainName(p.name, p.blend),
          bedLinenProductHref(p),
          bedLinenCardSummary(p),
          BED_LINEN_PHOTOS[p.slug]?.gallery ?? BED_LINEN_STAND_INS
        )
      ),
    },
    {
      title: "Food & Beverage",
      cards: FB_PRODUCTS.map((p) =>
        card(p.slug, plainName(p.name, p.blend), fbProductHref(p), p.blend, fbImages(p))
      ),
    },
    {
      title: "Spa Salon",
      cards: SPA_SALON_PRODUCTS.map((p) =>
        card(p.slug, p.name, spaSalonProductHref(p), null, LINE_PHOTOS[p.slug] ?? SPA_STAND_INS)
      ),
    },
  ];

  // Lines in the Hospitality menu that are a page of their own rather than a
  // listing of the products above (Bath Mats, the Table Linen napkins).
  const listed = hospitality.flatMap((s) => s.cards.map((c) => c.href));
  const other: HospitalityCardProduct[] = [];
  for (const group of HOSPITALITY_GROUPS) {
    for (const item of group.items) {
      const href = hospitalityItemHref(group, item);
      const isListing = listed.some((h) => h === href || h.startsWith(`${href}/`));
      if (isListing) continue;
      other.push(card(item.slug, item.name, href, null, LINE_PHOTOS[item.slug] ?? group.fallbackImages));
    }
  }
  if (other.length) hospitality.push({ title: "Bath Mats & Table Linen", cards: other });

  const healthCare: CatalogSection[] = HEALTH_CARE_LINES.map((line) => ({
    title: line.name,
    cards: (HEALTH_CARE_PRODUCTS[line.slug] ?? []).map((p) =>
      hcCard(p, healthCareProductHref(line.slug, p), healthCareProductShots(line.slug, p.slug))
    ),
  })).filter((s) => s.cards.length > 0);

  const commercialGroups = new Map<string, HospitalityCardProduct[]>();
  for (const { group, item } of COMMERCIAL_ITEMS) {
    const cards = commercialGroups.get(group.title) ?? [];
    cards.push(
      card(
        item.slug,
        item.name,
        commercialItemHref(item),
        catalogueSummary(item.productSlugs),
        COMMERCIAL_PHOTOS[item.slug] ?? COMMERCIAL_STAND_INS
      )
    );
    commercialGroups.set(group.title, cards);
  }
  const commercial = [...commercialGroups].map(([title, cards]) => ({ title, cards }));

  // One card per page, across the whole catalogue.
  const seen = new Set<string>();
  const dedupe = (sections: CatalogSection[]) =>
    sections
      .map((s) => ({
        ...s,
        cards: s.cards.filter((c) => (seen.has(c.href) ? false : (seen.add(c.href), true))),
      }))
      .filter((s) => s.cards.length > 0);

  return [
    { slug: "hospitality", title: "Hospitality", sections: dedupe(hospitality) },
    { slug: "health-care", title: "Health-Care", sections: dedupe(healthCare) },
    { slug: "commercial", title: "Commercial", sections: dedupe(commercial) },
  ];
}

let catalog: CatalogRange[] | null = null;

export function allProducts(): CatalogRange[] {
  catalog ??= build();
  return catalog;
}
