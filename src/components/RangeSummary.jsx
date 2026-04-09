import { daysBetween } from "../utils/dateUtils";


export default function RangeSummary({ startDate, endDate, onClear }) {
  if (!startDate && !endDate) return null;

  const formatDate = (d) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <div className="mt-4 flex items-center justify-between animate-slide-up">
      <div className="flex items-center gap-2 text-sm text-ink-600">
        {startDate && !endDate ? (
          <>
            <CalIcon />
            <span>
              <span className="font-medium text-ink-800">{formatDate(startDate)}</span>
              <span className="text-ink-400 mx-1">→</span>
              <span className="text-ink-400 italic">pick end date</span>
            </span>
          </>
        ) : (
          <>
            <CalIcon />
            <span>
              <span className="font-medium text-ink-800">{formatDate(startDate)}</span>
              <span className="text-ink-400 mx-1">→</span>
              <span className="font-medium text-ink-800">{formatDate(endDate)}</span>
            </span>
            <span className="ml-1 px-2 py-0.5 bg-sky-100 text-sky-700 rounded-full text-xs font-medium">
              {daysBetween(startDate, endDate)} day{daysBetween(startDate, endDate) !== 1 ? "s" : ""}
            </span>
          </>
        )}
      </div>

      <button
        onClick={onClear}
        aria-label="Clear selection"
        className="text-xs text-ink-400 hover:text-ink-700 hover:bg-ink-100
                   px-2 py-1 rounded-md transition-colors"
      >
        Clear
      </button>
    </div>
  );
}

function CalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-sky-500 flex-shrink-0">
      <rect x="1" y="2" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M1 6h14" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M5 1v2M11 1v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}
