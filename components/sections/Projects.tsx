import type { PortfolioData, Repo } from "@/lib/types";
import { pickFeatured } from "@/lib/derive";
import { siteConfig } from "@/site.config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StarDoodle } from "@/components/doodles";

function ProjectCard({ repo, index }: { repo: Repo; index: number }) {
  const deployed = siteConfig.deployedApps[repo.name];
  const frame = index % 2 === 0 ? "rough" : "rough-alt";
  const tilt = index % 3 === 0 ? "md:-rotate-[0.4deg]" : index % 3 === 1 ? "md:rotate-[0.4deg]" : "";

  return (
    <Reveal as="li" delay={(index % 2) * 100}>
      <article
        className={`${frame} ${tilt} wiggle-hover relative flex h-full flex-col bg-paper p-6 transition-transform md:p-7`}
      >
        {deployed && (
          <span className="absolute -top-3.5 right-5 rotate-3 rough-sm hatch bg-paper px-3 py-0.5 font-hand text-lg font-semibold">
            live on the web!
          </span>
        )}

        <h3 className="font-display text-2xl font-black leading-tight md:text-[1.7rem]">
          <a href={repo.htmlUrl} className="ink-link decoration-transparent hover:decoration-ink">
            {repo.name.replace(/-/g, " ")}
          </a>
        </h3>

        <p className="mt-3 grow text-base leading-relaxed text-ink-soft md:text-lg">
          {repo.description ?? "No description. A mystery in six files."}
          {repo.isFork && repo.forkedFrom ? (
            <span className="mt-1 block font-mono text-xs">forked from {repo.forkedFrom}</span>
          ) : null}
        </p>

        <footer className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm">
          {repo.language && (
            <span className="rough-sm px-2.5 py-0.5 -rotate-1 inline-block">{repo.language}</span>
          )}
          {repo.stars > 0 && (
            <span className="inline-flex items-center gap-1" aria-label={`${repo.stars} stars`}>
              <StarDoodle className="h-4 w-4 text-ink" /> {repo.stars}
            </span>
          )}
          {repo.forks > 0 && <span>⑂ {repo.forks}</span>}
          <span className="ms-auto flex gap-3">
            {deployed && (
              <a href={deployed.url} className="ink-link font-semibold text-ink">
                open app →
              </a>
            )}
            <a href={repo.htmlUrl} className="ink-link">
              code ↗
            </a>
          </span>
        </footer>
      </article>
    </Reveal>
  );
}

export function Projects({ data }: { data: PortfolioData }) {
  const featured = pickFeatured(data.repos);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-6 py-20 md:py-28"
    >
      <Reveal>
        <SectionHeading id="projects-title" note="pinned to the wall">
          The projects
        </SectionHeading>
      </Reveal>

      <ul className="grid gap-7 md:grid-cols-2">
        {featured.map((repo, i) => (
          <ProjectCard key={repo.name} repo={repo} index={i} />
        ))}
      </ul>
    </section>
  );
}
