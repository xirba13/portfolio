import { siteConfig } from "@/site.config";
import type {
  Contributions,
  FunFact,
  PortfolioData,
  Repo,
  TimelineItem,
} from "./types";

/* ------------------------------------------------------------------ */
/* dates — the whole site speaks in seasons, like notes in a margin    */
/* ------------------------------------------------------------------ */

export function season(iso: string): string {
  const d = new Date(iso);
  const m = d.getUTCMonth();
  const y = d.getUTCFullYear();
  // Always the calendar year of the date, so December never reads as next year.
  if (m === 11 || m <= 1) return `winter ${y}`;
  if (m <= 4) return `spring ${y}`;
  if (m <= 7) return `summer ${y}`;
  return `autumn ${y}`;
}

/* ------------------------------------------------------------------ */
/* languages & stack                                                   */
/* ------------------------------------------------------------------ */

export function aggregateLanguages(repos: Repo[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (!r.language) continue;
    counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export function buildStack(repos: Repo[]): string[] {
  const langs = aggregateLanguages(repos).map((l) => l.name);
  const topics = [...new Set(repos.flatMap((r) => r.topics))].slice(0, 6);
  const extras = siteConfig.extraStack;
  return [...new Set([...langs, ...topics, ...extras])];
}

/* ------------------------------------------------------------------ */
/* contribution stats                                                  */
/* ------------------------------------------------------------------ */

export interface StreakStats {
  longestStreak: number;
  currentStreak: number;
  busiestDay: { date: string; count: number } | null;
  activeDays: number;
}

export function computeStreaks(contrib: Contributions | null): StreakStats | null {
  if (!contrib) return null;
  let longest = 0;
  let run = 0;
  let busiest: { date: string; count: number } | null = null;
  let active = 0;

  for (const day of contrib.days) {
    if (day.count > 0) {
      run += 1;
      active += 1;
      longest = Math.max(longest, run);
      if (!busiest || day.count > busiest.count) {
        busiest = { date: day.date, count: day.count };
      }
    } else {
      run = 0;
    }
  }
  return { longestStreak: longest, currentStreak: run, busiestDay: busiest, activeDays: active };
}

/* ------------------------------------------------------------------ */
/* theme detection — what is this profile *about*?                     */
/* ------------------------------------------------------------------ */

const STOPWORDS = new Set(
  `a an and the for with from that this you your need have was were are is
   it its of in on to run made help built using web app game games installed
   original missing most not own yet data completely compatible`.split(/\s+/),
);

export function dominantTheme(repos: Repo[]): { word: string; share: number } | null {
  const tokenize = (text: string) =>
    text
      .toLowerCase()
      .replace(/[^a-z\s-]/g, " ")
      .split(/[\s-]+/)
      .filter((w) => w.length > 2 && !STOPWORDS.has(w));

  const repoShare = new Map<string, number>(); // # repos mentioning the word
  const frequency = new Map<string, number>(); // raw occurrences (tie-break)

  for (const r of repos) {
    const tokens = tokenize(`${r.name} ${r.description ?? ""}`);
    for (const w of tokens) frequency.set(w, (frequency.get(w) ?? 0) + 1);
    for (const w of new Set(tokens)) repoShare.set(w, (repoShare.get(w) ?? 0) + 1);
  }

  let best: { word: string; share: number } | null = null;
  for (const [word, n] of repoShare) {
    const share = n / repos.length;
    if (
      !best ||
      share > best.share ||
      (share === best.share && (frequency.get(word) ?? 0) > (frequency.get(best.word) ?? 0))
    ) {
      best = { word, share };
    }
  }
  return best && best.share >= 0.5 ? best : null;
}

/** Model names count too: "GPT 5.6" is ChatGPT, "Opus 5.5" is Claude. */
const AI_CREDITS: { tool: string; pattern: RegExp }[] = [
  { tool: "ChatGPT", pattern: /\bchatgpt\b|\bgpt[- ]?\d/i },
  { tool: "Gemini", pattern: /\bgemini\b/i },
  { tool: "Claude", pattern: /\bclaude\b|\b(?:opus|sonnet|haiku|fable) \d/i },
  { tool: "Copilot", pattern: /\bcopilot\b/i },
];

export function aiCreditedRepos(repos: Repo[]): { repo: Repo; tool: string }[] {
  const out: { repo: Repo; tool: string }[] = [];
  for (const repo of repos) {
    const credit = AI_CREDITS.find(({ pattern }) => pattern.test(repo.description ?? ""));
    if (credit) out.push({ repo, tool: credit.tool });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* narrative                                                           */
/* ------------------------------------------------------------------ */

export function buildNarrative(data: PortfolioData): string[] {
  const { profile, repos } = data;
  const theme = dominantTheme(repos);
  const langs = aggregateLanguages(repos);
  const credits = aiCreditedRepos(repos);
  const originals = repos.filter((r) => !r.isFork);
  const firstName = profile.name.split(" ")[0];

  const paragraphs: string[] = [];

  if (theme) {
    const themed = repos.filter((r) =>
      `${r.name} ${r.description ?? ""}`.toLowerCase().includes(theme.word),
    ).length;
    paragraphs.push(
      `${firstName} writes software the way some people keep a sketchbook: around one obsession. ` +
        `${themed} of ${repos.length} public repositories orbit the same subject — “${siteConfig.themeLabel ?? theme.word}” — ` +
        `and each one attacks it from a different angle: editing its saves, predicting its randomness, ` +
        `even digging up its history.`,
    );
  } else {
    paragraphs.push(
      `${firstName} keeps ${repos.length} public repositories on GitHub — ` +
        `a working sketchbook of tools, experiments and small games.`,
    );
  }

  if (langs.length > 0) {
    const names = langs.map((l) => l.name);
    const list =
      names.length === 1
        ? names[0]
        : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
    paragraphs.push(
      `The toolbox is unfussy: ${list}. Whatever gets the job done — a desktop save editor here, ` +
        `a probability calculator there, a decompilation project when the itch calls for archaeology. ` +
        `${originals.length < repos.length ? "There is even a fork of someone else’s C codebase, bent toward a new purpose." : ""}`,
    );
  }

  if (credits.length > 0) {
    const tools = [...new Set(credits.map((c) => c.tool))];
    paragraphs.push(
      `And the READMEs are honest in a way most portfolios aren’t: when an AI helped, it says so, by name. ` +
        `${tools.join(", ")} all get credit lines here. The tools change; the shipping doesn’t.`,
    );
  }

  return paragraphs.filter(Boolean);
}

/* ------------------------------------------------------------------ */
/* timeline                                                            */
/* ------------------------------------------------------------------ */

export function buildTimeline(data: PortfolioData): TimelineItem[] {
  const { profile, repos } = data;
  const items: TimelineItem[] = [];

  items.push({
    when: data.live ? season(profile.createdAt) : String(new Date(profile.createdAt).getFullYear()),
    title: "joins GitHub",
    detail: `@${profile.login} opens an account. The sketchbook begins.`,
    href: profile.htmlUrl,
  });

  const sorted = [...repos].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  for (const repo of sorted) {
    const deployed = siteConfig.deployedApps[repo.name];
    items.push({
      when: season(repo.createdAt),
      title: repo.isFork ? `forks ${repo.name}` : `starts ${repo.name}`,
      detail: repo.description ?? "No description — the code speaks for itself.",
      href: deployed?.url ?? repo.htmlUrl,
    });
  }

  const lastPush = [...repos].sort(
    (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime(),
  )[0];
  if (lastPush) {
    items.push({
      when: season(lastPush.pushedAt),
      title: "still drawing",
      detail: `Most recent ink: a push to ${lastPush.name}.`,
      href: lastPush.htmlUrl,
    });
  }

  return items;
}

/* ------------------------------------------------------------------ */
/* fun facts                                                           */
/* ------------------------------------------------------------------ */

export function buildFunFacts(data: PortfolioData): FunFact[] {
  const { repos, contributions } = data;
  const facts: FunFact[] = [];
  const theme = dominantTheme(repos);
  const streaks = computeStreaks(contributions);

  if (theme) {
    const themed = repos.filter((r) =>
      `${r.name} ${r.description ?? ""}`.toLowerCase().includes(theme.word),
    ).length;
    facts.push({
      title: `${Math.round((themed / repos.length) * 100)}% ${theme.word} content`,
      detail: `${themed} of ${repos.length} repositories mention “${theme.word}”. This is not a phase.`,
    });
  }

  const credits = aiCreditedRepos(repos);
  if (credits.length > 0) {
    const tools = [...new Set(credits.map((c) => c.tool))];
    facts.push({
      title: `${tools.length} AI co-pilot${tools.length === 1 ? "" : "s"} credited`,
      detail: `${credits.length} of ${repos.length} repo descriptions name ${tools.join(", ")}. Radical transparency, or just good manners.`,
    });
  }

  const totalStars = repos.reduce((s, r) => s + r.stars, 0);
  const starRepo = [...repos].sort((a, b) => b.stars - a.stars)[0];
  if (starRepo && starRepo.stars > 0) {
    facts.push({
      title: `${totalStars} stars, hand-earned`,
      detail: `Most of them shine on ${starRepo.name}. Niche tools, real users.`,
    });
  }

  const f = [...repos].sort((a, b) => b.forks - a.forks)[0];
  if (f && f.forks > 0) {
    facts.push({
      title: `forked ${f.forks}× by strangers`,
      detail: `${f.name} has been copied and carried on by other people. The best compliment on GitHub.`,
    });
  }

  const decomp = repos.find((r) => (r.description ?? "").toLowerCase().includes("decomp"));
  if (decomp) {
    facts.push({
      title: "software archaeologist",
      detail: `${decomp.name} reconstructs a game originally written for Japanese flip phones. Some people restore cars.`,
    });
  }

  if (streaks && streaks.longestStreak > 1) {
    facts.push({
      title: `${streaks.longestStreak}-day longest streak`,
      detail: `${streaks.activeDays} active days in the last year, ${contributions?.total ?? 0} contributions total.`,
    });
  }

  return facts.slice(0, 6);
}

/* ------------------------------------------------------------------ */
/* featured projects                                                   */
/* ------------------------------------------------------------------ */

export function pickFeatured({ repos, pinned }: PortfolioData): Repo[] {
  if (pinned && pinned.length > 0) return pinned;
  if (siteConfig.featured.length > 0) {
    const byName = new Map(repos.map((r) => [r.name, r]));
    const picked = siteConfig.featured
      .map((n) => byName.get(n))
      .filter((r): r is Repo => Boolean(r));
    if (picked.length > 0) return picked;
  }
  return [...repos].sort((a, b) => {
    if (a.isFork !== b.isFork) return a.isFork ? 1 : -1;
    if (b.stars !== a.stars) return b.stars - a.stars;
    return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
  });
}
