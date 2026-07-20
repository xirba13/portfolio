import type { PortfolioData } from "@/lib/types";
import { SquiggleDivider } from "@/components/doodles";

const ASCII_CAT = String.raw`
 /\_/\      ___
( o.o )    (___)  < mrrp. end of page.
 > ^ <     /   \
`;

export function Footer({ data }: { data: PortfolioData }) {
  const { profile } = data;
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-14">
      <SquiggleDivider className="draw draw-now mb-10 h-4 w-full text-ink-faint" />

      <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
        <pre
          aria-hidden="true"
          className="select-none font-mono text-xs leading-4 text-ink-soft"
        >
          {ASCII_CAT}
        </pre>

        <div className="text-left font-mono text-xs leading-relaxed text-ink-soft sm:text-right">
          <p>
            © {new Date().getFullYear()}{" "}
            <a href={profile.htmlUrl} className="ink-link text-ink">
              {profile.name}
            </a>
          </p>
          <p>drawn with one black marker, Next.js &amp; TypeScript</p>
          <p>
            data redrawn hourly from the{" "}
            <a href="https://docs.github.com/rest" className="ink-link">
              GitHub API
            </a>
            {data.live ? "" : " (snapshot mode)"}
          </p>
        </div>
      </div>
    </footer>
  );
}
