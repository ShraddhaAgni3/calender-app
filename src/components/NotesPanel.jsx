import { useEffect, useRef } from "react";
import useNotes from "../hooks/useNotes";


export default function NotesPanel({ startDate }) {
  const { note, setNote, handleSave, handleDelete, savedStatus } = useNotes(startDate);
  const taRef = useRef(null);

 
  useEffect(() => {
    if (startDate && taRef.current) {
      taRef.current.focus();
    }
  }, [startDate]);

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSave();
    }
  };

  if (!startDate) {
    return (
      <div className="mt-5 pt-5 border-t border-ink-100 flex items-center gap-2.5 text-ink-400">
        <NoteIcon />
        <p className="text-sm italic">Select a date to add notes</p>
      </div>
    );
  }

  const displayDate = startDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mt-5 pt-5 border-t border-ink-100 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-xs font-medium text-ink-400 uppercase tracking-wider mb-0.5">Note</p>
          <p className="text-sm font-medium text-ink-700">{displayDate}</p>
        </div>
        <NoteIcon className="text-ink-300 mt-1 flex-shrink-0" />
      </div>

      {/* Textarea */}
      <textarea
        ref={taRef}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Write something for this day…"
        rows={3}
        className="
          w-full resize-none text-sm text-ink-800 placeholder-ink-300
          bg-ink-50 border border-ink-100
          rounded-xl p-3 leading-relaxed
          focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-300
          transition-all duration-150
        "
      />

      {/* Hint */}
      <p className="text-xs text-ink-300 mt-1 mb-3">
        Press <kbd className="font-mono bg-ink-100 px-1 py-0.5 rounded text-ink-500">⌘ Enter</kbd> to save
      </p>

      {/* Actions row */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleSave}
          className="
            flex-1 flex items-center justify-center gap-1.5
            bg-sky-500 hover:bg-sky-600 active:bg-sky-700
            text-white text-sm font-medium
            px-4 py-2.5 rounded-xl
            transition-all duration-150 active:scale-98
            shadow-sm hover:shadow-md
          "
        >
          <SaveIcon />
          Save note
        </button>

        {note.trim().length > 0 && (
          <button
            onClick={handleDelete}
            aria-label="Delete note"
            className="
              w-10 h-10 flex items-center justify-center
              border border-ink-200 hover:border-blush-300
              text-ink-400 hover:text-blush-500 hover:bg-blush-50
              rounded-xl transition-all duration-150
            "
          >
            <TrashIcon />
          </button>
        )}
      </div>

      {/* Status feedback */}
      {savedStatus !== "idle" && (
        <div className={`
          mt-2.5 flex items-center gap-1.5 text-xs font-medium animate-fade-in
          ${savedStatus === "saved"   ? "text-sage-500" : ""}
          ${savedStatus === "deleted" ? "text-blush-500" : ""}
        `}>
          {savedStatus === "saved"   && <><CheckIcon />Note saved</>}
          {savedStatus === "deleted" && <><TrashIcon  />Note deleted</>}
        </div>
      )}
    </div>
  );
}


function NoteIcon({ className = "" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M3 2h10a1 1 0 011 1v8l-3 3H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.3"/>
      <path d="M11 11v3l3-3h-3z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
      <path d="M4 5.5h8M4 8h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 2h8l3 3v9a1 1 0 01-1 1H3a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.4"/>
      <rect x="5" y="2" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M4 9h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M4 11.5h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 4h12M6 4V2.5h4V4M5 4v8.5a.5.5 0 00.5.5h5a.5.5 0 00.5-.5V4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
