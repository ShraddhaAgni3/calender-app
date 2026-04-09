import useCalendar from "../hooks/useCalendar";
import HeroPanel from "./HeroPanel";
import MonthNav from "./MonthNav";
import CalendarGrid from "./CalendarGrid";
import RangeSummary from "./RangeSummary";
import NotesPanel from "./NotesPanel";

/**
 * Root calendar component.
 * Composes all sub-components into a two-column card layout.
 */
export default function Calendar() {
  const {
    viewYear,
    viewMonth,
    prevMonth,
    nextMonth,
    goToToday,
    startDate,
    endDate,
    handleDayClick,
    clearSelection,
    inRange,
    isStart,
    isEnd,
  } = useCalendar();

  return (
    <article
      className="
        w-full bg-white rounded-3xl overflow-hidden
        shadow-card hover:shadow-card-hover
        transition-shadow duration-300
        grid md:grid-cols-[2fr_3fr]
      "
      aria-label="Interactive calendar"
    >
      {/* ── Left: Hero panel ──────────────────────────────────────────────── */}
      <HeroPanel
        viewMonth={viewMonth}
        viewYear={viewYear}
        startDate={startDate}
        endDate={endDate}
      />

      {/* ── Right: Calendar panel ─────────────────────────────────────────── */}
      <div className="p-6 md:p-8 flex flex-col">
        {/* Month navigation */}
        <MonthNav
          viewYear={viewYear}
          viewMonth={viewMonth}
          prevMonth={prevMonth}
          nextMonth={nextMonth}
          goToToday={goToToday}
        />

        {/* Day grid */}
        <CalendarGrid
          viewYear={viewYear}
          viewMonth={viewMonth}
          startDate={startDate}
          endDate={endDate}
          handleDayClick={handleDayClick}
          inRange={inRange}
          isStart={isStart}
          isEnd={isEnd}
        />

        {/* Range summary strip */}
        <RangeSummary
          startDate={startDate}
          endDate={endDate}
          onClear={clearSelection}
        />

        {/* Notes panel */}
        <NotesPanel startDate={startDate} />
      </div>
    </article>
  );
}
