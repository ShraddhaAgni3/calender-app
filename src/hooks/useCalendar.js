import { useState, useCallback } from "react";
import { isSameDay, isInRange } from "../utils/dateUtils";

/**
 * Manages calendar view (year/month navigation) and date range selection state.
 *
 * Selection rules:
 *  - Click an empty state  → set start, clear end
 *  - Click when start set + no end → set end if after start; else replace start
 *  - Click when range complete → reset and set new start
 *  - Click the same start day again → deselect all
 */
export default function useCalendar() {
  const today = new Date();

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // ── Navigation ──────────────────────────────────────────────────────────────

  const prevMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 0) { setViewYear((y) => y - 1); return 11; }
      return m - 1;
    });
  }, []);

  const nextMonth = useCallback(() => {
    setViewMonth((m) => {
      if (m === 11) { setViewYear((y) => y + 1); return 0; }
      return m + 1;
    });
  }, []);

  const goToToday = useCallback(() => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Selection ───────────────────────────────────────────────────────────────

  const handleDayClick = useCallback((date) => {
    setStartDate((prevStart) => {
      // Case 1: Click the already-selected start → deselect all
      if (isSameDay(date, prevStart)) {
        setEndDate(null);
        return null;
      }

      // Case 2: Range complete or no start yet → begin new selection
      setEndDate((prevEnd) => {
        if (!prevStart || prevEnd) return null; // will be resolved below
        // Case 3: We have a start but no end
        if (date > prevStart) {
          return date; // valid end
        }
        // date is before start → swap: new start = clicked date
        return null;
      });

      if (!prevStart || endDate) {
        // Fresh start
        setEndDate(null);
        return date;
      }
      // We had a start but no end
      if (date > prevStart) {
        setEndDate(date);
        return prevStart;
      }
      // date ≤ start → replace start, clear end
      setEndDate(null);
      return date;
    });
  }, [endDate]);

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  // ── Helpers ─────────────────────────────────────────────────────────────────

  const inRange = useCallback(
    (date) => isInRange(date, startDate, endDate),
    [startDate, endDate]
  );

  const isStart = useCallback(
    (date) => isSameDay(date, startDate),
    [startDate]
  );

  const isEnd = useCallback(
    (date) => isSameDay(date, endDate),
    [endDate]
  );

  return {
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
  };
}
