import type { PortfolioData } from "@/lib/types";
import { siteConfig } from "@/site.config";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowDoodle, DoubleUnderline } from "@/components/doodles";

export function Contact({ data }: { data: PortfolioData }) {
  const { profile } = data;
  const liveApp = Object.values(siteConfig.deployedApps)[0];

  return (
    <section aria-labelledby="contact-title" className="mx-auto max-w-6xl px-6 py-24 md:py-36">
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="font-hand text-3xl text-ink-soft -rotate-1">that’s the whole sketchbook.</p>
        </Reveal>

        <Reveal delay={100}>
          <h2
            id="contact-title"
            className="mt-3 font-display text-5xl font-black leading-[1.02] sm:text-6xl md:text-7xl"
          >
            Say hi
            <span className="relative mx-4 inline-block">
              on GitHub
              <DoubleUnderline className="draw absolute -bottom-3 left-0 h-4 w-full text-ink" />
            </span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            No newsletter, no calendar link, no contact form pretending to be a person. Open an
            issue, star a repo, or fork something and make it weirder.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href={profile.htmlUrl} className="sketch-btn sketch-btn--solid">
              github.com/{profile.login} <span aria-hidden="true">↗</span>
            </a>
            {liveApp && (
              <a href={liveApp.url} className="sketch-btn wiggle-hover">
                {liveApp.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </Reveal>

        <ArrowDoodle
          className="draw draw-now absolute -right-4 bottom-24 hidden h-12 w-16 rotate-[120deg] text-ink-faint lg:block"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
