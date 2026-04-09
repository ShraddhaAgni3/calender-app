import { MONTH_NAMES } from "../utils/dateUtils";

/**
 * Displays current month/year with prev/next navigation and a "Today" shortcut.
 */
export default function MonthNav({ viewYear, viewMonth, prevMonth, nextMonth, goToToday }) {
  const currentYear  = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  const isCurrentMonth = viewYear === currentYear && viewMonth === currentMonth;

  return (
    <div className="flex items-center justify-between mb-5">
      {/* Month + Year */}
      <div className="flex items-baseline gap-2">
        <h2 className="font-display text-2xl text-ink-800 leading-none">
          {MONTH_NAMES[viewMonth]}
        </h2>
        <span className="text-sm text-ink-400 font-body">{viewYear}</span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-1">
        {!isCurrentMonth && (
          <button
            onClick={goToToday}
            className="text-xs text-sky-600 hover:text-sky-700 px-2 py-1 rounded-md
                       hover:bg-sky-50 transition-colors mr-1 font-medium"
            aria-label="Go to today"
          >
            Today
          </button>
        )}

        <button
          onClick={prevMonth}
          aria-label="Previous month"
          className="w-8 h-8 flex items-center justify-center rounded-lg
                     text-ink-500 hover:text-ink-800 hover:bg-ink-100
                     transition-all duration-150 active:scale-95"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={nextMonth}
          aria-label="Next month"
          className="w-8 h-8 flex items-center justify-center rounded-lg
                     text-ink-500 hover:text-ink-800 hover:bg-ink-100
                     transition-all duration-150 active:scale-95"
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}

function ChevronLeft() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
