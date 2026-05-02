import React from "react";

function Output({ language, sourceCode }) {
  const [otpt, setOtpt] = React.useState("");
  const [load, setLoad] = React.useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

  const runCode = async () => {
    try {
      setLoad(true);
      const response = await fetch(`${BACKEND_URL}/exec`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: language,
          script: sourceCode,
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      const data = await response.json();
      setOtpt(data.output ?? JSON.stringify(data));
      setLoad(false);
    } catch (error) {
      setLoad(false);
      console.error("Error:", error);
      alert("Something went wrong! Try Again.");
      setOtpt("An error occurred. Please check the code and try again.");
    }
  };

  return (
    <div>
      <button
        className="bg-blue-700 rounded-lg px-4 py-2 my-4"
        onClick={runCode}
        aria-label="Run code"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-play"
        >
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
      </button>

      {load && (
        <p className="px-1 font-mono text-slate-500">
          Working on it
          <svg
            className="inline-block h-12 ml-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 200 200"
          >
            <circle
              fill="#AAFF39"
              stroke="#AAFF39"
              strokeWidth="8"
              r="15"
              cx="40"
              cy="100"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2s"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.4s"
              />
            </circle>
            <circle
              fill="#AAFF39"
              stroke="#AAFF39"
              strokeWidth="8"
              r="15"
              cx="100"
              cy="100"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2s"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.2s"
              />
            </circle>
            <circle
              fill="#AAFF39"
              stroke="#AAFF39"
              strokeWidth="8"
              r="15"
              cx="160"
              cy="100"
            >
              <animate
                attributeName="opacity"
                calcMode="spline"
                dur="2s"
                values="1;0;1;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="0s"
              />
            </circle>
          </svg>
        </p>
      )}

      <textarea
        className="bg-slate-800 h-80 w-full p-2 text-white"
        placeholder="Click Run To Execute Code"
        value={otpt}
        readOnly
      />
    </div>
  );
}

export default Output;
