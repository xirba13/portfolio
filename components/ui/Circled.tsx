import type { ReactNode } from "react";
import { CircleScribble } from "@/components/doodles";

/** Wraps a word or phrase in a hand-drawn pen loop. */
export function Circled({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap px-2">
      {children}
      <CircleScribble className="draw pointer-events-none absolute -inset-x-2 -inset-y-1.5 h-[calc(100%+0.75rem)] w-[calc(100%+1rem)] text-ink" />
    </span>
  );
}
