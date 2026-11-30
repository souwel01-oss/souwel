import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { categoryHref } from "@/lib/site-config";

/**
 * The three ranges, as three large photograph cards: Hospitality, Health-Care
 * and Commercial. Replaces the four-card carousel — there is nothing to swipe
 * or wait for, all three are on screen at once and each is one click.
 *
 * Fixed navy like the band it replaces: dark in both themes, so everything on
 * it is pinned to light-on-dark values rather than a semantic token.
 */

const RANGES = [
  {
    slug: "hospitality",
    image: "hospitality-model-v2.jpg",
    name: "Hospitality",
    audience: "Hotels, Resorts and Guest Stays",
    line: "For the rooms where people unwind and drift off.",
    cta: "Explore Hospitality",
  },
  {
    slug: "health-care",
    image: "healthcare-model-v2.jpg",
    name: "Healthcare",
    audience: "Hospitals and Care Facilities",
    line: "For patient rooms and care spaces, day after day.",
    cta: "Explore Healthcare",
  },
  {
    slug: "commercial-automotive",
    image: "commercial-model-v2.jpg",
    name: "Commercial",
    audience: "Commercial Laundries, Institutions, Industrial Teams and Facilities",
    line: "For the cycles that keep running behind the scenes.",
    cta: "Explore Commercial",
  },
] as const;

export function RangeCards() {
  return (
    <section
      className="text-ivory relative isolate overflow-hidden py-16 sm:py-20 lg:py-24"
      style={{
        backgroundColor: "var(--color-navy)",
        backgroundImage: "linear-gradient(180deg, #061726 0%, var(--color-navy) 42%, #0d2c49 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-premium text-sm font-semibold tracking-[0.22em] uppercase sm:text-base">
          Partnering Across Industries
        </h2>

        <ul className="mt-8 grid gap-5 sm:mt-10 lg:grid-cols-3 lg:gap-6">
          {RANGES.map((range) => (
            <li key={range.slug}>
              <Link
                href={categoryHref(range.slug)}
                className="group focus-visible:ring-accent-gold relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-3xl p-7 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-navy)] sm:min-h-[32rem] sm:p-8 lg:min-h-[38rem]"
              >
                <Image
                  src={`/images/categories/${range.image}`}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  quality={90}
                  className="-z-20 object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                />
                {/* Darkens the lower half so the words stay readable on any photo. */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-[#061726]/95 from-0% via-[#061726]/78 via-36% to-transparent to-70%"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 rounded-3xl ring-1 ring-white/10 ring-inset"
                />

                <h3 className="font-heading text-ivory text-3xl leading-tight font-semibold sm:text-4xl">
                  {range.name}
                </h3>
                <p className="text-accent-gold mt-3 text-[15px] leading-snug font-semibold">
                  {range.audience}
                </p>
                <p className="text-ivory/80 mt-2 max-w-sm text-[15px] leading-relaxed">
                  {range.line}
                </p>

                <span className="text-ivory group-hover:text-accent-gold mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.08em] uppercase transition-colors duration-300">
                  {range.cta}
                  <span
                    aria-hidden
                    className="bg-ivory/10 group-hover:bg-accent-gold group-hover:text-navy grid size-9 place-items-center rounded-full border border-white/25 backdrop-blur-sm transition-colors duration-300"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
