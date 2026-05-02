import React from "react";

export default function RunButton({ onRun, disabled }) {
  return (
    <button
      onClick={onRun}
      disabled={disabled}
      className="h-9 px-4 rounded-md bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm shadow-sm flex items-center gap-2 disabled:opacity-60"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 3v18l15-9L5 3z" />
      </svg>
      Run
    </button>
  );
}
