import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { allProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/hospitality/ProductCard";
import { Reveal } from "@/components/animation/Reveal";
import { RangeQuotePrompt } from "@/components/marketing/RangeQuotePrompt";

/**
 * The all-products catalogue: every product page on the site, grouped by range
 * and then by line, on one page. The homepage's "View All Products" lands here.
 */

export const metadata: Metadata = {
  title: "All Products | Catalog",
  description:
    "Every Souwel product in one catalog: hospitality towels and linen, health-care textiles and commercial lines.",
  alternates: { canonical: "/products" },
};

const anchor = (range: string, section: string) =>
  `${range}-${section.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;

export default function AllProductsPage() {
  const ranges = allProducts();
  const total = ranges.reduce(
    (n, r) => n + r.sections.reduce((m, s) => m + s.cards.length, 0),
    0
  );

  return (
    <main className="bg-background">
      <section className="border-premium/20 border-b">
        <div className="mx-auto w-full max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-14">
          <nav aria-label="Breadcrumb">
            <ol className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-[13px]">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight aria-hidden className="size-3.5 shrink-0" />
              <li className="text-foreground font-medium">All Products</li>
            </ol>
          </nav>

          <Reveal variant="fade-up">
            <h1 className="font-heading text-foreground mt-6 text-3xl leading-[1.1] font-semibold sm:text-4xl lg:text-5xl">
              All Products
            </h1>
            <p className="text-muted-foreground mt-5 max-w-2xl text-[15.5px] leading-relaxed text-pretty">
              Our full catalog of {total} products across Hospitality, Health-Care and Commercial.
              Open any product for its sizes, weights and stock codes, and request a quote.
            </p>
          </Reveal>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {ranges.map((r) => (
              <li key={r.slug}>
                <a
                  href={`#${r.slug}`}
                  className="border-premium/35 hover:border-premium text-foreground/80 hover:text-foreground focus-visible:ring-ring inline-flex rounded-full border px-4 py-2 text-[13.5px] transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  {r.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {ranges.map((range) => (
        <section
          key={range.slug}
          id={range.slug}
          className="border-premium/20 scroll-mt-24 border-b py-12 sm:py-16"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <h2 className="font-heading text-foreground text-2xl font-semibold sm:text-3xl">
              {range.title}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13.5px]">
              {range.sections.map((s) => (
                <li key={s.title}>
                  <a
                    href={`#${anchor(range.slug, s.title)}`}
                    className="text-muted-foreground hover:text-foreground underline-offset-4 transition-colors hover:underline"
                  >
                    {s.title} ({s.cards.length})
                  </a>
                </li>
              ))}
            </ul>

            {range.sections.map((s) => (
              <div key={s.title} id={anchor(range.slug, s.title)} className="mt-12 scroll-mt-24">
                <h3 className="text-muted-foreground text-[12px] font-semibold tracking-[0.16em] uppercase">
                  {s.title}
                </h3>
                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {s.cards.map((card) => (
                    <ProductCard key={card.href} product={card} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <RangeQuotePrompt />
    </main>
  );
}
