import type { PortfolioData } from "@/lib/types";
import { computeStreaks } from "@/lib/derive";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InkContributionGraph } from "@/components/ui/InkContributionGraph";
import { Reveal } from "@/components/ui/Reveal";
import { CircleScribble } from "@/components/doodles";

function Stat({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <Reveal delay={delay} as="li" className="text-center">
      <span className="relative inline-block px-4 py-1">
        <span className="font-display text-4xl font-black md:text-5xl">{value}</span>
        <CircleScribble className="draw pointer-events-none absolute inset-0 h-full w-full text-ink-soft" />
      </span>
      <span className="mt-2 block font-hand text-xl text-ink-soft">{label}</span>
    </Reveal>
  );
}

export function Activity({ data }: { data: PortfolioData }) {
  const { profile, repos, contributions } = data;
  const streaks = computeStreaks(contributions);
  const totalStars = repos.reduce((s, r) => s + r.stars, 0);

  return (
    <section aria-labelledby="activity-title" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <Reveal>
        <SectionHeading id="activity-title" note="measured in ink">
          A year on paper
        </SectionHeading>
      </Reveal>

      {contributions ? (
        <Reveal>
          <div className="rough bg-paper p-5 md:p-8">
            <InkContributionGraph contributions={contributions} />
          </div>
        </Reveal>
      ) : (
        <Reveal>
          <div className="rough-dashed p-8 text-center">
            <p className="font-hand text-2xl text-ink-soft">
              the contribution graph is drying — see it live on{" "}
              <a href={profile.htmlUrl} className="ink-link text-ink">
                GitHub
              </a>
            </p>
          </div>
        </Reveal>
      )}

      <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
        {contributions && (
          <Stat value={String(contributions.total)} label="contributions / year" delay={0} />
        )}
        {streaks && streaks.longestStreak > 0 && (
          <Stat value={`${streaks.longestStreak}d`} label="longest streak" delay={90} />
        )}
        <Stat value={String(profile.publicRepos)} label="public repos" delay={180} />
        <Stat value={String(totalStars)} label="stars collected" delay={270} />
        {!contributions && <Stat value={String(profile.followers)} label="followers" delay={0} />}
        {!streaks && (
          <Stat
            value={String(repos.filter((r) => !r.isFork).length)}
            label="original projects"
            delay={90}
          />
        )}
      </ul>
    </section>
  );
}
