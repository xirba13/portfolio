import Image from "next/image";
import type { PortfolioData } from "@/lib/types";
import { dominantTheme } from "@/lib/derive";
import { siteConfig } from "@/site.config";
import { ArrowDoodle, MarkerCat, Sparkle, PawDoodle } from "@/components/doodles";
import { Circled } from "@/components/ui/Circled";
import { Reveal } from "@/components/ui/Reveal";

export function Hero({ data }: { data: PortfolioData }) {
  const { profile, repos } = data;
  const theme = dominantTheme(repos);
  const firstName = profile.name.split(" ")[0];
  const tagline =
    profile.bio ??
    (theme
      ? `makes small, sharp tools for one very specific obsession: ${theme.word}.`
      : `keeps a public sketchbook of ${repos.length} repositories.`);
  const liveApp = Object.values(siteConfig.deployedApps)[0];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-32 md:pb-28"
    >
      {/* floating margin doodles */}
      <Sparkle className="bob absolute right-[8%] top-14 h-6 w-6 text-ink-faint" aria-hidden="true" />
      <PawDoodle
        className="bob-slow absolute left-[4%] bottom-10 hidden h-8 w-8 rotate-12 text-ink-faint md:block"
        aria-hidden="true"
        style={{ "--bob-rot": "12deg" } as React.CSSProperties}
      />

      <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal>
            <p className="font-hand text-2xl text-ink-soft -rotate-1">
              hello, this page was drawn for
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="font-display font-black leading-[0.95] text-[clamp(4rem,14vw,9.5rem)] tracking-tight"
            >
              {firstName}
              <span className="align-top text-[0.35em] font-hand font-semibold text-ink-soft">
                *
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-xl leading-relaxed md:text-2xl">
              <span className="font-hand text-[1.15em] text-ink-soft">*</span> aka{" "}
              <a href={profile.htmlUrl} className="ink-link font-semibold">
                @{profile.login}
              </a>{" "}
              on GitHub — {tagline.replace(/\.$/, "")}
              {theme ? (
                <>
                  {". "}
                  It’s mostly <Circled>{theme.word}</Circled>.
                </>
              ) : null}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 font-mono text-sm text-ink-soft">
              {profile.publicRepos} public repos · {profile.followers} followers
              {profile.location ? ` · ${profile.location}` : ""}
              {" · drawing since "}
              {new Date(profile.createdAt).getFullYear()}
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#projects" className="sketch-btn sketch-btn--solid">
                see the work <span aria-hidden="true">↓</span>
              </a>
              {liveApp && (
                <a href={liveApp.url} className="sketch-btn wiggle-hover">
                  try the live app <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* portrait */}
        <Reveal delay={200} className="justify-self-center md:justify-self-end">
          <figure className="relative w-56 md:w-64">
            <MarkerCat className="draw draw-now absolute -top-16 right-2 h-20 w-24 text-ink" />
            <div className="rough rotate-2 bg-paper p-3">
              <Image
                src={profile.avatarUrl}
                alt={`GitHub avatar of ${profile.name}`}
                width={480}
                height={480}
                priority
                className="rough-sm aspect-square w-full object-cover grayscale contrast-110"
              />
            </div>
            <figcaption className="relative mt-3 pr-2 text-right font-hand text-xl text-ink-soft">
              <ArrowDoodle className="draw draw-now absolute -left-2 -top-4 h-9 w-12 -scale-x-100 rotate-[160deg] text-ink-soft" />
              the artist, allegedly
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
