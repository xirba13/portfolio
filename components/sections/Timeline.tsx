import type { PortfolioData } from "@/lib/types";
import { buildTimeline } from "@/lib/derive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Timeline({ data }: { data: PortfolioData }) {
  const items = buildTimeline(data);

  return (
    <section aria-labelledby="timeline-title" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading id="timeline-title" note="in rough order">
          The timeline
        </SectionHeading>
      </Reveal>

      {!data.live && (
        <Reveal>
          <p className="mb-10 font-hand text-xl text-ink-soft -rotate-1">
            (dates penciled in from a saved snapshot — the live API will ink them precisely)
          </p>
        </Reveal>
      )}

      <ol className="relative ms-3 border-s-2 border-dashed border-ink-soft/60 ps-8 md:ps-12">
        {items.map((item, i) => (
          <Reveal key={`${item.when}-${item.title}`} as="li" delay={(i % 3) * 80}>
            <div className="relative pb-12 last:pb-0">
              {/* hand-inked dot */}
              <span
                aria-hidden="true"
                className="absolute -start-[2.55rem] top-1.5 h-4 w-4 rotate-45 rounded-[40%_60%_55%_45%] border-2 border-ink bg-paper md:-start-[3.55rem]"
              />
              <p className="font-hand text-2xl text-ink-soft">{item.when}</p>
              <h3 className="mt-0.5 font-display text-2xl font-black md:text-3xl">
                {item.href ? (
                  <a href={item.href} className="ink-link decoration-transparent hover:decoration-ink">
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-1.5 max-w-2xl text-lg leading-relaxed text-ink-soft">{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
