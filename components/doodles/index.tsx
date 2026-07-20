import type { SVGProps } from "react";

/**
 * Every doodle is a plain server-rendered SVG with `pathLength=1`
 * so the global `.draw` utility can animate a marker-style draw-in.
 * All strokes inherit `currentColor`; no fills, no colors, no filters.
 */

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** The signature: an original one-line marker cat. */
export function MarkerCat(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 132 104" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={3.2}>
        {/* head with ears, one continuous wobbly line */}
        <path
          pathLength={1}
          d="M33 40 Q30 26 39 17 L52 29 Q66 24 80 29 L92 16 Q102 25 99 40 Q110 58 96 75 Q66 92 36 75 Q22 58 33 40"
        />
        {/* happy closed eyes */}
        <path pathLength={1} d="M51 52 q5 5 10 0" />
        <path pathLength={1} d="M72 52 q5 5 10 0" />
        {/* nose + mouth */}
        <path pathLength={1} d="M63 60 l4 4 l4 -4 M67 64 v5" />
        {/* whiskers */}
        <path pathLength={1} d="M26 55 l-16 -4 M26 62 l-16 4" />
        <path pathLength={1} d="M106 55 l16 -4 M106 62 l16 4" />
        {/* stray tail, drawn beside the head like a doodle afterthought */}
        <path pathLength={1} d="M112 92 q14 -2 12 -14 q-2 -9 -12 -8" />
      </g>
    </svg>
  );
}

/** Curved arrow, pointing right-and-down. Rotate with className. */
export function ArrowDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 90 60" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.6}>
        <path pathLength={1} d="M6 12 Q42 2 62 24 Q74 38 76 48" />
        <path pathLength={1} d="M64 42 l12 8 l3 -15" />
      </g>
    </svg>
  );
}

/** Loose loop for circling a word — overshoots itself like real pen. */
export function CircleScribble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <path
        {...stroke}
        strokeWidth={3}
        pathLength={1}
        d="M46 12 C110 2 196 8 194 34 C192 60 106 68 44 62 C6 58 2 40 10 26 C20 10 78 4 138 8"
      />
    </svg>
  );
}

/** Imperfect underline stroke. */
export function UnderlineScribble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <path
        {...stroke}
        strokeWidth={3}
        pathLength={1}
        d="M3 8 Q22 3 45 6 T88 5 T117 7"
      />
    </svg>
  );
}

/** Double-strike underline for emphasis. */
export function DoubleUnderline(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 18" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.6}>
        <path pathLength={1} d="M4 6 Q34 2 62 5 T116 4" />
        <path pathLength={1} d="M10 13 Q40 10 70 12 T112 11" />
      </g>
    </svg>
  );
}

/** Four-point hand-drawn sparkle / asterisk. */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.6}>
        <path pathLength={1} d="M18 4 v10 M18 22 v10 M4 18 h10 M22 18 h10" />
      </g>
    </svg>
  );
}

/** Five-point marker star (for repo stars). */
export function StarDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        {...stroke}
        strokeWidth={2}
        pathLength={1}
        d="M12 3 l2.6 5.8 6.2 .6 -4.7 4.2 1.4 6.1 -5.5 -3.3 -5.5 3.3 1.4 -6.1 -4.7 -4.2 6.2 -.6 z"
      />
    </svg>
  );
}

/** Horizontal squiggle used as a section divider. */
export function SquiggleDivider(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <path
        {...stroke}
        strokeWidth={2.4}
        pathLength={1}
        d="M4 10 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
      />
    </svg>
  );
}

/** Tiny fish-bone doodle — a cat has to eat. */
export function FishBone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 32" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.2}>
        <path pathLength={1} d="M10 16 h36" />
        <path pathLength={1} d="M18 8 l0 16 M28 7 l0 18 M38 8 l0 16" />
        <path pathLength={1} d="M46 16 l12 -8 M46 16 l12 8" />
        <circle pathLength={1} cx="8" cy="16" r="4" />
      </g>
    </svg>
  );
}

/** Marker sun: circle with loose rays. */
export function SunDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.4}>
        <circle pathLength={1} cx="20" cy="20" r="8" />
        <path
          pathLength={1}
          d="M20 3 v5 M20 32 v5 M3 20 h5 M32 20 h5 M8 8 l3.5 3.5 M28.5 28.5 l3.5 3.5 M32 8 l-3.5 3.5 M11.5 28.5 L8 32"
        />
      </g>
    </svg>
  );
}

/** Marker crescent moon. */
export function MoonDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <path
        {...stroke}
        strokeWidth={2.4}
        pathLength={1}
        d="M27 5 A16 16 0 1 0 35 24 A12 12 0 0 1 27 5 z"
      />
    </svg>
  );
}

/** Paw print. */
export function PawDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <g {...stroke} strokeWidth={2.2}>
        <ellipse pathLength={1} cx="20" cy="27" rx="8" ry="6" />
        <circle pathLength={1} cx="9" cy="16" r="3" />
        <circle pathLength={1} cx="17" cy="10" r="3" />
        <circle pathLength={1} cx="25" cy="10" r="3" />
        <circle pathLength={1} cx="32" cy="16" r="3" />
      </g>
    </svg>
  );
}
