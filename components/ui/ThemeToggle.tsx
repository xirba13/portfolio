"use client";

import { useEffect, useState } from "react";
import { MoonDoodle, SunDoodle } from "@/components/doodles";

/**
 * Flips between marker-on-paper and chalk-on-chalkboard.
 * The current theme is applied before hydration by an inline script in the
 * layout, so this component only has to toggle and remember the choice.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private browsing — the toggle still works for this visit */
    }
    setIsDark(next === "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label="Toggle between light and dark mode"
      className="rough-sm wiggle-hover fixed right-4 top-4 z-40 inline-flex items-center gap-2 bg-paper px-3.5 py-1.5 font-hand text-lg font-semibold text-ink md:right-6 md:top-6"
    >
      <span className="show-in-light inline-flex items-center gap-2">
        <MoonDoodle className="h-4 w-4" /> lights off
      </span>
      <span className="show-in-dark items-center gap-2">
        <SunDoodle className="h-4 w-4" /> lights on
      </span>
    </button>
  );
}
