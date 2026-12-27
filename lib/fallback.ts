import type { PortfolioData } from "./types";

/**
 * Snapshot of public data from github.com/xirba13 (July 2026, one repo added in December).
 * Used only when GitHub is unavailable during a build or in local
 * development, so the page never renders empty. Dates marked approximate are
 * displayed at season/year granularity only.
 */
export const fallbackData: PortfolioData = {
  live: false,
  profile: {
    login: "xirba13",
    name: "Xabier",
    avatarUrl: "https://avatars.githubusercontent.com/u/123516514?v=4",
    bio: null,
    location: null,
    blog: "https://bc-gacha.xirba13.com/",
    htmlUrl: "https://github.com/xirba13",
    createdAt: "2023-01-01T00:00:00Z", // approximate (year is reliable)
    followers: 2,
    following: 0,
    publicRepos: 7,
  },
  repos: [
    {
      name: "The-Battle-Cats-Unite-Editor",
      description:
        'A save editor for the switch game "The Battle Cats Unite!". You need to have Java installed to run it.',
      htmlUrl: "https://github.com/xirba13/The-Battle-Cats-Unite-Editor",
      homepage: null,
      language: "Java",
      stars: 4,
      forks: 0,
      topics: [],
      createdAt: "2023-02-01T00:00:00Z", // approximate
      pushedAt: "2023-06-01T00:00:00Z", // approximate
      isFork: false,
    },
    {
      name: "Batte-Cats-Gacha-Path-Finder",
      description:
        "Optimal roll calculator for The Battle Cats seed tracking made with Gemini's help",
      htmlUrl: "https://github.com/xirba13/Batte-Cats-Gacha-Path-Finder",
      homepage: null,
      language: "Python",
      stars: 1,
      forks: 2,
      topics: [],
      createdAt: "2025-03-01T00:00:00Z", // approximate
      pushedAt: "2025-06-01T00:00:00Z", // approximate
      isFork: false,
    },
    {
      name: "Number-Sorting-Game",
      description:
        "A game that consists in ordering numbers generated randomly. I was helped by ChatGPT. You need to have Java installed to run it.",
      htmlUrl: "https://github.com/xirba13/Number-Sorting-Game",
      homepage: null,
      language: "Java",
      stars: 0,
      forks: 0,
      topics: [],
      createdAt: "2023-03-01T00:00:00Z", // approximate
      pushedAt: "2023-03-01T00:00:00Z", // approximate
      isFork: false,
    },
    {
      name: "nyanco",
      description:
        "decomp of the game and readdition of missing sprites from the original battle cats for Japanese Keitai",
      htmlUrl: "https://github.com/xirba13/nyanco",
      homepage: null,
      language: "Java",
      stars: 0,
      forks: 0,
      topics: [],
      createdAt: "2025-09-01T00:00:00Z", // approximate
      pushedAt: "2025-12-01T00:00:00Z", // approximate
      isFork: false,
    },
    {
      name: "battle-cats-gacha-explorer",
      description:
        "Web app to find the most resource-efficient Battle Cats gacha pull path to the units you don't own yet, using godfat seed data. Built with the help of Claude (Anthropic).",
      htmlUrl: "https://github.com/xirba13/battle-cats-gacha-explorer",
      homepage: "https://bc-gacha.xirba13.com/",
      language: "Python",
      stars: 0,
      forks: 0,
      topics: [],
      createdAt: "2026-02-01T00:00:00Z", // approximate
      pushedAt: "2026-06-01T00:00:00Z", // approximate
      isFork: false,
    },
    {
      name: "2ship2harkinian-archipelago",
      description:
        "2ship2harkinian fork compatible with Archipelago completely vibe coded with Anthropic's Claude (Fable 5)",
      htmlUrl: "https://github.com/xirba13/2ship2harkinian-archipelago",
      homepage: null,
      language: "C",
      stars: 0,
      forks: 0,
      topics: [],
      createdAt: "2026-05-01T00:00:00Z", // approximate
      pushedAt: "2026-07-01T00:00:00Z", // approximate
      isFork: true,
      forkedFrom: "HarbourMasters/2ship2harkinian",
    },
    {
      name: "Skylanders-Wii-Virtual-Portal",
      description:
        "A homebrew project for the Wii made with ChatGPT that imitates the Skylanders Portal of Power in software.",
      htmlUrl: "https://github.com/xirba13/Skylanders-Wii-Virtual-Portal",
      homepage: null,
      language: "Python",
      stars: 4,
      forks: 0,
      topics: [],
      createdAt: "2026-09-14T00:00:00Z",
      pushedAt: "2026-09-20T00:00:00Z",
      isFork: false,
    },
  ],
  pinned: null,
  contributions: null,
};
