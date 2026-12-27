/**
 * The whole site is generated from this file.
 * Change `username` and the page redraws itself around a different person.
 */
export const siteConfig = {
  username: "xirba13",

  /** Canonical URL of the deployed portfolio (used for SEO metadata). */
  siteUrl: "https://www.xirba13.com",

  /**
   * Repos that are live on the web somewhere.
   * Keyed by repo name; used to attach a "live" sticky note + link to project cards.
   */
  deployedApps: {
    "battle-cats-gacha-explorer": {
      url: "https://bc-gacha.xirba13.com/",
      label: "bc-gacha.xirba13.com",
    },
  } as Record<string, { url: string; label: string }>,

  /**
   * Backup for the projects section. The repos pinned on the GitHub profile are
   * used when GITHUB_TOKEN is set; without it, these are shown, in order.
   * Leave empty to auto-pick (stars first, then recency, forks last).
   */
  featured: [
    "battle-cats-gacha-explorer",
    "The-Battle-Cats-Unite-Editor",
    "Batte-Cats-Gacha-Path-Finder",
    "nyanco",
    "2ship2harkinian-archipelago",
    "Skylanders-Wii-Virtual-Portal",
  ],

  /** Pretty label for the auto-detected theme word, used in the About narrative. */
  themeLabel: "The Battle Cats",
  
  /** Extra hand-drawn badges appended to the derived tech stack. */
  extraStack: ["reverse engineering", "save formats", "seed math", "Nintendo Switch", "randomizers"],
};

export type SiteConfig = typeof siteConfig;
