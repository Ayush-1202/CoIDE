import React from "react";

export default function OutputPanel({ loading, output }) {
  return (
    <>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-blue-200/70 uppercase tracking-wide">Output</span>
      </div>

      <div className="bg-[#0f172a]/90 border border-white/10 rounded-md p-4 text-sm text-blue-100 min-h-[140px] max-h-[320px] overflow-auto font-mono whitespace-pre-wrap shadow-inner">
        {loading ? (
          <div className="flex items-center gap-3">
            <svg className="animate-spin h-5 w-5 text-blue-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
            </svg>
            <span>Running — please wait...</span>
          </div>
        ) : output ? (
          <div>{output}</div>
        ) : (
          <div className="text-blue-200/60">Click Run to execute your code. Output will appear here.</div>
        )}
      </div>
    </>
  );
}
