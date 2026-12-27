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

/** Only ever sent to api.github.com, never to the contributions API. */
function githubHeaders(token?: string): Record<string, string> {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "hand-drawn-portfolio",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

/** Throws when GitHub can't answer, so callers never mistake a failure for data. */
async function getGitHub<T>(path: string): Promise<T> {
  const request = (token?: string) =>
    fetch(`${GITHUB_API}${path}`, {
      headers: githubHeaders(token),
      next: { revalidate: REVALIDATE_SECONDS },
    });

  // Optional: a token raises the rate limit from 60/h to 5000/h.
  const token = process.env.GITHUB_TOKEN;
  let res = await request(token);
  if (res.status === 401 && token) {
    console.error("GITHUB_TOKEN was rejected (expired or revoked?), continuing without it");
    res = await request();
  }
  if (!res.ok) throw new Error(`GitHub API answered ${res.status} for ${path}`);
  return (await res.json()) as T;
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

const PINNED_QUERY = `query ($login: String!) {
  user(login: $login) {
    pinnedItems(first: 6, types: [REPOSITORY]) {
      nodes {
        ... on Repository {
          name description url homepageUrl isPrivate isFork
          stargazerCount forkCount createdAt pushedAt
          primaryLanguage { name }
          parent { nameWithOwner }
        }
      }
    }
  }
}`;

interface PinnedNode {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  isPrivate: boolean;
  isFork: boolean;
  stargazerCount: number;
  forkCount: number;
  createdAt: string;
  pushedAt: string;
  primaryLanguage: { name: string } | null;
  parent: { nameWithOwner: string } | null;
}

/**
 * The repos pinned on the GitHub profile, in profile order. Pins only exist in
 * the GraphQL API, which always needs a token: without a valid one this returns
 * null and `featured` in site.config.ts is used instead.
 */
async function getPinned(username: string): Promise<Repo[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  const res = await fetch(`${GITHUB_API}/graphql`, {
    method: "POST",
    headers: { ...githubHeaders(token), "Content-Type": "application/json" },
    body: JSON.stringify({ query: PINNED_QUERY, variables: { login: username } }),
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 401) return null;
  if (!res.ok) throw new Error(`GitHub GraphQL API answered ${res.status}`);

  const body = (await res.json()) as {
    data?: { user: { pinnedItems: { nodes: PinnedNode[] } } | null };
    errors?: { message: string }[];
  };
  // GraphQL reports failures with a 200 status and an `errors` array.
  if (!body.data?.user) {
    throw new Error(`GitHub GraphQL API: ${body.errors?.[0]?.message ?? "no user in response"}`);
  }

  return body.data.user.pinnedItems.nodes
    .filter((n) => !n.isPrivate)
    .map((n) => ({
      name: n.name,
      description: n.description,
      htmlUrl: n.url,
      homepage: n.homepageUrl || null,
      language: n.primaryLanguage?.name ?? null,
      stars: n.stargazerCount,
      forks: n.forkCount,
      topics: [],
      createdAt: n.createdAt,
      pushedAt: n.pushedAt,
      isFork: n.isFork,
      forkedFrom: n.parent?.nameWithOwner,
    }));
}

/** Third-party API: decorative, so a failure only hides the graph. */
async function getContributions(username: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`${CONTRIB_API}/${username}?y=last`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const raw = (await res.json()) as { contributions?: ContributionDay[] };
    if (!raw.contributions?.length) return null;
    return {
      total: raw.contributions.reduce((sum, d) => sum + d.count, 0),
      days: raw.contributions,
    };
  } catch {
    return null;
  }
}

/**
 * The snapshot is only for builds and local development, where there is no
 * earlier page to keep. On the running site a failed refresh must throw
 * instead: Next.js then keeps serving the last good page and retries.
 */
function canUseSnapshot(): boolean {
  return (
    process.env.NODE_ENV !== "production" || process.env.NEXT_PHASE === "phase-production-build"
  );
}

/** Load everything the page needs. */
export async function loadPortfolio(username: string): Promise<PortfolioData> {
  const contributionsPromise = getContributions(username);

  try {
    /* eslint-disable @typescript-eslint/no-explicit-any */
    const [rawProfile, rawRepos, pinned] = await Promise.all([
      getGitHub<any>(`/users/${username}`),
      getGitHub<any[]>(`/users/${username}/repos?per_page=100&sort=created`),
      getPinned(username),
    ]);
    /* eslint-enable @typescript-eslint/no-explicit-any */

    const profile = toProfile(rawProfile);
    const allRepos = rawRepos.map(toRepo);
    // The repo named after the user only holds the profile README. Not a project.
    const repos = allRepos.filter((r) => r.name.toLowerCase() !== profile.login.toLowerCase());
    profile.publicRepos -= allRepos.length - repos.length;

    return { live: true, profile, repos, pinned, contributions: await contributionsPromise };
  } catch (error) {
    if (!canUseSnapshot()) throw error;
    console.error("GitHub is unavailable, using the bundled snapshot:", error);
    return { ...fallbackData, contributions: await contributionsPromise };
  }
}
