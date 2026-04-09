import { dateKey } from "./dateUtils";

const PREFIX = "calendar_note_";

/**
 * Load a note for a given date from localStorage.
 *
 * @param {Date} date
 * @returns {string} - saved text or empty string
 */
export function loadNote(date) {
  if (!date) return "";
  try {
    return localStorage.getItem(PREFIX + dateKey(date)) ?? "";
  } catch {
    return "";
  }
}

/**
 * Save a note for a given date to localStorage.
 *
 * @param {Date} date
 * @param {string} text
 */
export function saveNote(date, text) {
  if (!date) return;
  try {
    if (text.trim() === "") {
      localStorage.removeItem(PREFIX + dateKey(date));
    } else {
      localStorage.setItem(PREFIX + dateKey(date), text);
    }
  } catch {
    // localStorage unavailable (private mode, storage full, etc.)
    console.warn("Could not save note to localStorage.");
  }
}

/**
 * Delete the note for a given date.
 *
 * @param {Date} date
 */
export function deleteNote(date) {
  if (!date) return;
  try {
    localStorage.removeItem(PREFIX + dateKey(date));
  } catch {
    // noop
  }
}

/**
 * Returns true if the given date has a non-empty saved note.
 *
 * @param {Date} date
 * @returns {boolean}
 */
export function hasNote(date) {
  if (!date) return false;
  try {
    const val = localStorage.getItem(PREFIX + dateKey(date));
    return Boolean(val && val.trim().length > 0);
  } catch {
    return false;
  }
}

/**
 * Returns all saved notes as an array of { date: string, text: string }.
 *
 * @returns {{ dateStr: string, text: string }[]}
 */
export function getAllNotes() {
  const result = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(PREFIX)) {
        result.push({
          dateStr: k.replace(PREFIX, ""),
          text: localStorage.getItem(k) ?? "",
        });
      }
    }
  } catch {
    // noop
  }
  return result;
}
