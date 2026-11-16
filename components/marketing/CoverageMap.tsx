import { Check } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/animation/Reveal";
import { SplitReveal } from "@/components/animation/SplitReveal";

/**
 * Coverage/reach section (FR-007e): descriptive text next to a map graphic
 * communicating service area and manufacturing reach.
 *
 * BALANCE — the two columns are told to match height rather than left to find
 * their own. The copy column is the taller of the two and sets the height; the
 * map card stretches to meet it and centres the graphic in whatever space that
 * leaves (`my-auto` on the map, `justify-between` on the card). An earlier
 * version had `self-start` on the card, so it stopped ~130px short of the copy
 * and the section read as two unrelated blocks that happened to be side by side.
 *
 * The 5/7 split is deliberate — an even 6/6 centred split is the single most
 * template-looking layout there is, and the map wants the wider half because it
 * is the thing with detail in it.
 */

const POINTS_LIST = [
  "Direct supply from trusted manufacturers and specialists",
  "Dedicated production lines for consistent, contract manufacturing",
  "Custom solutions built around your specific needs",
];

export function CoverageMap() {
  return (
    <section id="coverage" className="bg-background py-20 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Copy column — sets the height for the row. */}
          <div className="flex flex-col lg:col-span-5">
            <Reveal variant="fade-up">
              <p className="text-premium-alt text-xs font-semibold tracking-[0.22em] uppercase">
                Built for Scale
              </p>
            </Reveal>

            {/* Larger and tighter than the old 3xl/5xl ramp: this is a section
                heading on a quiet ivory background with nothing competing for
                attention, so it can afford the weight. */}
            <SplitReveal
              as="h2"
              text="One Partner. As You Grow"
              variant="mask-lines"
              className="font-heading mt-5 text-4xl leading-[1.04] font-semibold tracking-[-0.015em] text-balance sm:text-5xl lg:text-[3.25rem]"
            />

            <Reveal variant="fade-up" delay={0.1}>
              {/* max-w in ch, not px — caps the measure at a readable ~62
                  characters regardless of the font size the viewport lands on. */}
              <p className="text-muted-foreground mt-7 max-w-[46ch] text-[1.0625rem] leading-[1.75]">
                Whether you run one property or several, we keep the process the same. You get a
                single product line, one point of contact and standard you can count on. Grow with
                us and experience the consistency that comes with it.
              </p>
            </Reveal>

            {/* Hairline-separated rows rather than a bulleted list — reads as a
                spec sheet, which is what this content actually is. */}
            <Reveal
              variant="fade-up"
              stagger
              staggerAmount={0.07}
              as="ul"
              className="border-premium/30 mt-10 border-t"
            >
              {POINTS_LIST.map((point) => (
                <li
                  key={point}
                  className="border-premium/15 group flex items-center gap-4 border-b py-[1.15rem]"
                >
                  {/* Outlined ring rather than a filled blue disc. Four solid
                      dots down the left edge was the heaviest thing in the
                      column and pulled focus off the text they label. */}
                  <span
                    aria-hidden
                    className="border-primary/35 text-primary group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground grid size-6 shrink-0 place-items-center rounded-full border transition-colors duration-300 ease-[var(--ease-out)]"
                  >
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-foreground/90 text-[0.9375rem] leading-snug sm:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </Reveal>
          </div>

          {/* Photo card — stretches to the copy column's height. The photo has a
              white studio background, so the card is white in both themes and the
              people stand on its bottom edge. */}
          <Reveal variant="scale" className="flex lg:col-span-7">
            <figure className="relative isolate aspect-[6/5] w-full overflow-hidden rounded-2xl bg-[#f9f4ee] lg:aspect-auto lg:min-h-[28rem]">
              <Image
                src="/images/categories/coverage-team-ivory.jpg"
                alt="A housekeeper with fresh towels, a chef in an apron and a mechanic with a shop cloth: the teams Souwel supplies"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                quality={90}
                className="object-cover object-bottom"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
