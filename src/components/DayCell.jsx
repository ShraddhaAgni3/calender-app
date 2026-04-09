import { isToday } from "../utils/dateUtils";

/**
 * Renders a single day cell in the calendar grid.
 *
 * Visual states (in priority order):
 *  • start / end  → solid blue pill
 *  • inRange      → light blue band (no border-radius, for seamless range)
 *  • today        → underline dot
 *  • hasNote      → small amber dot indicator
 *  • hover        → subtle scale + bg shift
 */
export default function DayCell({
  date,
  onClick,
  isStart,
  isEnd,
  inRange,
  hasNote,
}) {
  if (!date) return <div aria-hidden="true" />;

  const today       = isToday(date);
  const selected    = isStart || isEnd;
  const rangeMiddle = inRange && !isStart && !isEnd;

  // Build className pieces
  const base = "relative flex items-center justify-center h-10 w-full text-sm cursor-pointer select-none transition-all duration-150";

  let colorCls = "";
  let radiusCls = "rounded-lg";
  let shadowCls = "";

  if (selected) {
    colorCls = "bg-sky-500 text-white font-medium";
    shadowCls = "shadow-day-selected";
    if (isStart && isEnd) radiusCls = "rounded-lg";
    else if (isStart)     radiusCls = "rounded-l-lg rounded-r-none";
    else if (isEnd)       radiusCls = "rounded-r-lg rounded-l-none";
  } else if (rangeMiddle) {
    colorCls = "bg-sky-100 text-sky-700";
    radiusCls = "rounded-none";
  } else {
    colorCls = today
      ? "text-sky-600 font-medium"
      : "text-ink-700 hover:text-ink-900";
  }

  const hoverCls = selected || rangeMiddle
    ? ""
    : "hover:bg-ink-100 hover:scale-110 active:scale-100";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
      aria-pressed={selected}
      onClick={() => onClick(date)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onClick(date)}
      className={`${base} ${colorCls} ${radiusCls} ${shadowCls} ${hoverCls}`}
    >
      {date.getDate()}

      {/* Today indicator dot */}
      {today && !selected && (
        <span
          aria-hidden="true"
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sky-500"
        />
      )}

      {/* Note indicator dot — amber, top-right */}
      {hasNote && (
        <span
          aria-hidden="true"
          className={`
            absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full animate-pulse-dot
            ${selected ? "bg-white/70" : "bg-amber-400"}
          `}
        />
      )}
    </div>
  );
}
