import type { ReactNode } from "react";

interface StickyNoteProps {
  children: ReactNode;
  /** rotation in degrees, keep between -3 and 3 */
  tilt?: number;
  className?: string;
}

/** A paper scrap taped to the page — border, hatched tape, slight tilt. */
export function StickyNote({ children, tilt = -1.5, className = "" }: StickyNoteProps) {
  return (
    <div
      className={`relative rough-alt bg-paper p-5 pt-7 ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <span
        aria-hidden="true"
        className="hatch absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-[-4deg] border border-ink/40 bg-paper/60"
      />
      {children}
    </div>
  );
}
