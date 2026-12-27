export interface Profile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  blog: string | null;
  htmlUrl: string;
  createdAt: string; // ISO date
  followers: number;
  following: number;
  publicRepos: number;
}

export interface Repo {
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  createdAt: string; // ISO date
  pushedAt: string; // ISO date
  isFork: boolean;
  forkedFrom?: string;
}

export interface ContributionDay {
  date: string; // yyyy-mm-dd
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface Contributions {
  total: number;
  days: ContributionDay[];
}

export interface PortfolioData {
  profile: Profile;
  repos: Repo[];
  /** repos pinned on the GitHub profile, or null when they could not be read (no token) */
  pinned: Repo[] | null;
  contributions: Contributions | null;
  /** true when the data came from the live GitHub API, false when the bundled snapshot was used */
  live: boolean;
}

export interface TimelineItem {
  when: string; // already formatted, e.g. "spring 2024"
  title: string;
  detail: string;
  href?: string;
}

export interface FunFact {
  title: string;
  detail: string;
}
