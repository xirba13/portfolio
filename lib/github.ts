import type {
  Contributions,
  ContributionDay,
  PortfolioData,
  Profile,
  Repo,
} from "./types";
import { fallbackData } from "./fallback";

const GITHUB_API = "https://api.github.com";
const CONTRIB_API = "https://github-contributions-api.jogruber.de/v4";
const REVALIDATE_SECONDS = 3600;

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "hand-drawn-portfolio",
  };
  // Optional: raises the rate limit from 60/h to 5000/h. Never required.
  if (process.env.GITHUB_TOKEN) {
    h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return h;
}

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: headers(),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function toProfile(raw: any): Profile {
  return {
    login: raw.login,
    name: raw.name ?? raw.login,
    avatarUrl: raw.avatar_url,
    bio: raw.bio ?? null,
    location: raw.location ?? null,
    blog: raw.blog || null,
    htmlUrl: raw.html_url,
    createdAt: raw.created_at,
    followers: raw.followers ?? 0,
    following: raw.following ?? 0,
    publicRepos: raw.public_repos ?? 0,
  };
}

function toRepo(raw: any): Repo {
  return {
    name: raw.name,
    description: raw.description ?? null,
    htmlUrl: raw.html_url,
    homepage: raw.homepage || null,
    language: raw.language ?? null,
    stars: raw.stargazers_count ?? 0,
    forks: raw.forks_count ?? 0,
    topics: raw.topics ?? [],
    createdAt: raw.created_at,
    pushedAt: raw.pushed_at,
    isFork: Boolean(raw.fork),
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

async function getContributions(username: string): Promise<Contributions | null> {
  const raw = await getJson<{
    total: Record<string, number>;
    contributions: ContributionDay[];
  }>(`${CONTRIB_API}/${username}?y=last`);
  if (!raw?.contributions?.length) return null;
  return {
    total: raw.contributions.reduce((sum, d) => sum + d.count, 0),
    days: raw.contributions,
  };
}

/**
 * Load everything the page needs. Each source degrades independently:
 * live API when possible, bundled snapshot when not.
 */
export async function loadPortfolio(username: string): Promise<PortfolioData> {
  const [rawProfile, rawRepos, contributions] = await Promise.all([
    getJson<unknown>(`${GITHUB_API}/users/${username}`),
    getJson<unknown[]>(
      `${GITHUB_API}/users/${username}/repos?per_page=100&sort=created`,
    ),
    getContributions(username),
  ]);

  const live = Boolean(rawProfile && rawRepos);

  if (!live) {
    return { ...fallbackData, contributions: contributions ?? fallbackData.contributions };
  }

  return {
    live,
    profile: toProfile(rawProfile),
    repos: (rawRepos as unknown[]).map(toRepo),
    contributions,
  };
}
