import type { PortfolioData } from "@/lib/types";
import { aiCreditedRepos, buildNarrative } from "@/lib/derive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StickyNote } from "@/components/ui/StickyNote";
import { Reveal } from "@/components/ui/Reveal";
import { FishBone } from "@/components/doodles";

export function About({ data }: { data: PortfolioData }) {
  const paragraphs = buildNarrative(data);
  const credits = aiCreditedRepos(data.repos);

  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading id="about-title" note="the story so far">
          One person, one obsession
        </SectionHeading>
      </Reveal>

      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6 text-lg leading-relaxed md:text-xl">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 90}>
              <p className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85]" : ""}>
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="self-start md:mt-8">
          <StickyNote tilt={2}>
            <p className="font-hand text-2xl leading-snug">
              “when an AI helped,
              <br /> the README says so.”
            </p>
            {credits.length > 0 && (
              <ul className="mt-3 space-y-1 font-mono text-xs text-ink-soft">
                {credits.map(({ repo, tool }) => (
                  <li key={repo.name}>
                    {tool} → {repo.name}
                  </li>
                ))}
              </ul>
            )}
            <FishBone className="draw mt-4 h-6 w-12 text-ink-faint" />
          </StickyNote>
        </Reveal>
      </div>
    </section>
  );
}
