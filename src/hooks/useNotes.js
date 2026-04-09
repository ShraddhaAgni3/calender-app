import { useState, useEffect, useCallback } from "react";
import { loadNote, saveNote, deleteNote } from "../utils/storage";

/**
 * Manages note text for a specific date.
 * Automatically loads the stored note when `activeDate` changes.
 *
 * @param {Date|null} activeDate - the currently focused date
 * @returns {{ note, setNote, handleSave, handleDelete, savedStatus }}
 */
export default function useNotes(activeDate) {
  const [note, setNote] = useState("");
  const [savedStatus, setSavedStatus] = useState("idle"); 
  useEffect(() => {
    if (activeDate) {
      setNote(loadNote(activeDate));
      setSavedStatus("idle");
    } else {
      setNote("");
      setSavedStatus("idle");
    }
  }, [activeDate]);

  const flashStatus = useCallback((status) => {
    setSavedStatus(status);
    const timer = setTimeout(() => setSavedStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSave = useCallback(() => {
    if (!activeDate) return;
    saveNote(activeDate, note);
    flashStatus("saved");
  }, [activeDate, note, flashStatus]);

  const handleDelete = useCallback(() => {
    if (!activeDate) return;
    deleteNote(activeDate);
    setNote("");
    flashStatus("deleted");
  }, [activeDate, flashStatus]);

  return { note, setNote, handleSave, handleDelete, savedStatus };
}
