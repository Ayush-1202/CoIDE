import React from "react";

export default function ParticipantsPanel({ roomId, participants = [], userCount = 0 }) {
  return (
    <div className="bg-dark-navy-900 min-w-[320px] text-white p-6 flex flex-col items-center md:items-start md:w-1/4 rounded-lg shadow-xl">
      <div className="bg-[#4a5a95] text-dark-navy-900 font-bold rounded-md py-2 px-4 mb-4 w-full flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span>Room:</span>
          <span>{roomId}</span>
        </div>
        <button
          className="p-1 rounded hover:bg-gray-400/30"
          onClick={() => { if (navigator?.clipboard) navigator.clipboard.writeText(roomId ?? ""); }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy">
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        </button>
      </div>

      <div className="bg-[#4a5a95] text-dark-navy-900 font-bold rounded-md py-2 px-4 mb-4 w-full flex items-center justify-between">
        <span>No. of Participants:</span>
        <span>{userCount}</span>
      </div>

      <div className="bg-[#4a5a95] text-dark-navy-900 font-bold rounded-md py-2 px-4 mb-4 w-full">Live Participants:</div>

      <div className="flex flex-col space-y-2 w-full">
        {participants.map((ele, idx) => (
          <div key={`p-${idx}`} className="bg-gray-500/50 text-white rounded-md px-3 py-2 text-sm font-medium flex items-center">
            {idx + 1}. {ele}
          </div>
        ))}
      </div>
    </div>
  );
}
