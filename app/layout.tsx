import type { Metadata, Viewport } from "next";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/caveat";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { loadPortfolio } from "@/lib/github";
import { siteConfig } from "@/site.config";

export async function generateMetadata(): Promise<Metadata> {
  // Next dedupes this fetch with the one in page.tsx — no extra API cost.
  const { profile } = await loadPortfolio(siteConfig.username);
  const title = `${profile.name} - a hand-drawn portfolio`;
  const description =
    profile.bio ??
    `The GitHub life of @${profile.login}, redrawn in black marker: ${profile.publicRepos} repositories, one obsession, zero colors.`;

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title,
    description,
    openGraph: {
      title,
      description,
      url: siteConfig.siteUrl,
      siteName: profile.name,
      images: [{ url: profile.avatarUrl, width: 460, height: 460 }],
      type: "profile",
    },
    twitter: { card: "summary", title, description, images: [profile.avatarUrl] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f0" },
    { media: "(prefers-color-scheme: dark)", color: "#16140f" },
  ],
};

/**
 * Applies the saved (or system) theme before first paint, so a dark-mode
 * visitor never sees a white flash, and marks the page as scripted (data-js),
 * which is what allows the CSS to hide content until it scrolls into view. Runs before hydration; must stay tiny.
 */
const themeInit = `(function(){document.documentElement.dataset.js="";try{var t=localStorage.getItem("theme");if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-paper text-ink antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <ThemeToggle />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
