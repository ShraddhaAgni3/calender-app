import DayCell from "./DayCell";
import { getDays, WEEKDAY_LABELS } from "../utils/dateUtils";
import { hasNote } from "../utils/storage";

/**
 * Renders the full calendar grid: weekday headers + day cells.
 */
export default function CalendarGrid({
  viewYear,
  viewMonth,
  startDate,
  endDate,
  handleDayClick,
  inRange,
  isStart,
  isEnd,
}) {
  const days = getDays(viewYear, viewMonth);

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="text-center text-xs font-medium text-ink-400 py-2 tracking-wide uppercase"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-0.5">
        {days.map((date, idx) => (
          <DayCell
            key={idx}
            date={date}
            onClick={handleDayClick}
            isStart={date ? isStart(date) : false}
            isEnd={date ? isEnd(date) : false}
            inRange={date ? inRange(date) : false}
            hasNote={date ? hasNote(date) : false}
          />
        ))}
      </div>
    </div>
  );
}
