import type { PortfolioData } from "@/lib/types";
import { buildFunFacts } from "@/lib/derive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StickyNote } from "@/components/ui/StickyNote";
import { Reveal } from "@/components/ui/Reveal";

const TILTS = [-2, 1.5, -1, 2.5, -1.5, 1];

export function FunFacts({ data }: { data: PortfolioData }) {
  const facts = buildFunFacts(data);
  if (facts.length === 0) return null;

  return (
    <section
      aria-labelledby="facts-title"
      className="dotgrid border-y-2 border-dashed border-ink/25"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeading id="facts-title" note="found in the margins">
            Fun facts, computed
          </SectionHeading>
        </Reveal>

        <ul className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact, i) => (
            <Reveal key={fact.title} as="li" delay={(i % 3) * 100}>
              <StickyNote tilt={TILTS[i % TILTS.length]} className="h-full">
                <h3 className="font-display text-xl font-black leading-snug">{fact.title}</h3>
                <p className="mt-2 font-hand text-xl leading-snug text-ink-soft">{fact.detail}</p>
              </StickyNote>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={250}>
          <p className="mt-10 font-mono text-xs text-ink-soft">
            * every fact above is derived automatically from public GitHub data — no hand-waving,
            only hand-writing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
