/**
 * Returns an array of Date objects (and null placeholders) for the given month.
 * Null values represent empty leading slots before the 1st.
 *
 * @param {number} year  - full year, e.g. 2026
 * @param {number} month - 0-indexed month (0 = January)
 * @returns {(Date|null)[]}
 */
export function getDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days = [];

  // leading empty slots so column 0 = Sunday
  for (let i = 0; i < firstDay.getDay(); i++) {
    days.push(null);
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
}

/**
 * Stable, timezone-safe key for a date.
 * Uses toDateString() which formats in local time: "Mon Apr 07 2026"
 *
 * @param {Date} date
 * @returns {string}
 */
export function dateKey(date) {
  return date ? date.toDateString() : "";
}

/**
 * Returns true if two dates fall on the same calendar day.
 *
 * @param {Date|null} a
 * @param {Date|null} b
 * @returns {boolean}
 */
export function isSameDay(a, b) {
  return Boolean(a && b && a.toDateString() === b.toDateString());
}

/**
 * Returns true if date is strictly between start and end (exclusive).
 *
 * @param {Date} date
 * @param {Date|null} start
 * @param {Date|null} end
 * @returns {boolean}
 */
export function isInRange(date, start, end) {
  if (!start || !end) return false;
  return date > start && date < end;
}

/**
 * Returns true if date is today.
 *
 * @param {Date} date
 * @returns {boolean}
 */
export function isToday(date) {
  return isSameDay(date, new Date());
}

/**
 * Returns the number of days between two dates (absolute value).
 *
 * @param {Date} a
 * @param {Date} b
 * @returns {number}
 */
export function daysBetween(a, b) {
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/**
 * Full month name array.
 */
export const MONTH_NAMES = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

/**
 * Short weekday headers.
 */
export const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
