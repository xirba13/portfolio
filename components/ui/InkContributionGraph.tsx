import type { Contributions } from "@/lib/types";

const CELL = 12;
const GAP = 4;

/**
 * The GitHub contribution graph, redrawn in ink:
 * an empty day is a faint dot, and busier days get more hatch strokes
 * until the square is scribbled solid. One square, one day.
 */
export function InkContributionGraph({ contributions }: { contributions: Contributions }) {
  const days = contributions.days;
  const firstWeekday = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const weeks = Math.ceil((firstWeekday + days.length) / 7);
  const width = weeks * (CELL + GAP) + GAP;
  const height = 7 * (CELL + GAP) + GAP;

  return (
    <figure>
      <div className="overflow-x-auto pb-2" tabIndex={0} aria-label="Scrollable contribution graph">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width={width}
          height={height}
          role="img"
          aria-label={`${contributions.total} contributions in the last year, drawn as a grid of hatched squares`}
          className="text-ink"
        >
          {days.map((day, i) => {
            const slot = firstWeekday + i;
            const x = Math.floor(slot / 7) * (CELL + GAP) + GAP;
            const y = (slot % 7) * (CELL + GAP) + GAP;
            // deterministic 1px wobble so the grid feels laid by hand
            const wx = ((i * 7) % 3) - 1;
            const wy = ((i * 13) % 3) - 1;
            return <Cell key={day.date} x={x + wx * 0.5} y={y + wy * 0.5} level={day.level} />;
          })}
        </svg>
      </div>
      <figcaption className="font-hand text-xl text-ink-soft -rotate-1 mt-1">
        one year of ink — one square a day, more scratches = more commits
      </figcaption>
    </figure>
  );
}

function Cell({ x, y, level }: { x: number; y: number; level: number }) {
  const s = CELL;
  const common = {
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    fill: "none",
  };

  if (level === 0) {
    return <circle cx={x + s / 2} cy={y + s / 2} r={0.9} fill="currentColor" opacity={0.22} />;
  }

  const strokes: string[] = [];
  // diagonal hatches, added one per level
  if (level >= 1) strokes.push(`M${x + 1} ${y + s - 2} L${x + s - 2} ${y + 1}`);
  if (level >= 2) strokes.push(`M${x + 1} ${y + s / 2} L${x + s / 2} ${y + 1}`);
  if (level >= 3) strokes.push(`M${x + s / 2} ${y + s - 1} L${x + s - 1} ${y + s / 2}`);

  return (
    <g {...common} opacity={0.55 + level * 0.11}>
      {level === 4 && (
        <rect x={x} y={y} width={s - 1} height={s - 1} rx={2.5} fill="currentColor" stroke="none" opacity={0.9} />
      )}
      {level < 4 && <rect x={x} y={y} width={s - 1} height={s - 1} rx={2.5} opacity={0.5} />}
      {level < 4 && strokes.map((d) => <path key={d} d={d} />)}
    </g>
  );
}
