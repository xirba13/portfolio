import type { ReactNode } from "react";
import { UnderlineScribble } from "@/components/doodles";

interface SectionHeadingProps {
  /** hand-written margin note above the title, e.g. "the story so far" */
  note: string;
  children: ReactNode;
  id?: string;
}

export function SectionHeading({ note, children, id }: SectionHeadingProps) {
  return (
    <header className="mb-12 md:mb-16">
      <p className="font-hand text-2xl text-ink-soft -rotate-2 mb-1" aria-hidden="true">
        {note}
      </p>
      <h2
        id={id}
        className="font-display font-black text-4xl sm:text-5xl md:text-6xl leading-[1.02] inline-block"
      >
        {children}
        <UnderlineScribble className="draw block h-3 w-[70%] mt-2 text-ink" />
      </h2>
    </header>
  );
}
