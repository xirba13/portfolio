import type { PortfolioData } from "@/lib/types";
import { aggregateLanguages, buildStack } from "@/lib/derive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const TILTS = [-2.5, 1.5, -1, 2.5, -1.8, 0.8, -0.5, 2, -2.2, 1.2];

export function Stack({ data }: { data: PortfolioData }) {
  const langs = new Set(aggregateLanguages(data.repos).map((l) => l.name));
  const stack = buildStack(data.repos);

  return (
    <section aria-labelledby="stack-title" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading id="stack-title" note="tools in the pencil case">
          The stack
        </SectionHeading>
      </Reveal>

      <ul className="flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-6">
        {stack.map((item, i) => {
          const isLang = langs.has(item);
          return (
            <Reveal key={item} as="li" delay={i * 60}>
              <span
                className={`${isLang ? "rough hatch px-5 py-2.5 font-display text-xl font-black" : "rough-dashed px-4 py-1.5 font-hand text-xl text-ink-soft"} inline-block bg-paper wiggle-hover`}
                style={{ transform: `rotate(${TILTS[i % TILTS.length]}deg)` }}
              >
                {item}
              </span>
            </Reveal>
          );
        })}
      </ul>

      <Reveal delay={200}>
        <p className="mt-8 font-hand text-xl text-ink-soft -rotate-1">
          solid frames = languages on GitHub · dashed = things the repos quietly teach
        </p>
      </Reveal>
    </section>
  );
}
