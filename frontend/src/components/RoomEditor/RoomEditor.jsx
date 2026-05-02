import React from "react";
import { useSocket } from "../../providers/Socket";
import { useLocation } from "react-router-dom";
import { LanguageDropdown } from "../langauge";
import RunButton from "./RunButton";
import ParticipantsPanel from "./ParticipantsPanel";
import EditorArea from "./EditorArea";
import OutputPanel from "./OutputPanel";
import { makeRequestId } from "./utils";

export default function RoomEditor() {
  const [light, setLight] = React.useState(false);
  const [text, setText] = React.useState("");
  const [userCount, setUserCount] = React.useState(1);
  const [lang, setLang] = React.useState("javascript");

  const { socket } = useSocket();
  const location = useLocation();

  const roomId = location?.state?.roomId;
  const username = location?.state?.username;
  const [part, setPart] = React.useState(() => (username ? [username] : []));

  // output + loading
  const [output, setOutput] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // pending request tracking
  const pendingRequestId = React.useRef(null);
  const runTimeoutRef = React.useRef(null);

  const handleModeChange = () => setLight((s) => !s);
  const onSelect = (lng) => setLang(lng);

  // --- socket listeners for editor sync ---
  React.useEffect(() => {
    const onDataWritten = (data) => setText(data.content ?? "");
    const onUserJoined = (data) => {
      setPart(data.participants ?? []);
      setUserCount((data.participants ?? []).length);
    };
    const onInitialContent = (data) => {
      setText(data.content ?? "");
      setPart(data.participants ?? []);
      setUserCount((data.participants ?? []).length);
    };
    const onUserCountUpdate = (data) => {
      setPart(data.participants ?? []);
      setUserCount((data.participants ?? []).length);
    };

    socket.on("data-written", onDataWritten);
    socket.on("user-joined", onUserJoined);
    socket.on("initial-content", onInitialContent);
    socket.on("user-count-update", onUserCountUpdate);

    return () => {
      socket.off("data-written", onDataWritten);
      socket.off("user-joined", onUserJoined);
      socket.off("initial-content", onInitialContent);
      socket.off("user-count-update", onUserCountUpdate);
    };
  }, [socket]);

  // --- run result listener ---
  React.useEffect(() => {
    const onRunResult = (data) => {
      const respId = data?.requestId ?? null;
      if (pendingRequestId.current && respId && respId !== pendingRequestId.current) {
        return; // not for current request
      }

      if (runTimeoutRef.current) {
        clearTimeout(runTimeoutRef.current);
        runTimeoutRef.current = null;
      }
      pendingRequestId.current = null;
      setLoading(false);

      if (!data) {
        setOutput("No response from server.");
        return;
      }
      if (data.output) setOutput(String(data.output));
      else if (data.error) setOutput(String(data.error));
      else setOutput(JSON.stringify(data));
    };

    socket.on("run-result", onRunResult);
    return () => socket.off("run-result", onRunResult);
  }, [socket]);

  // --- run code ---
  const runCode = async () => {
    try {
      const requestId = makeRequestId();
      pendingRequestId.current = requestId;

      setLoading(true);
      setOutput("");

      if (socket && socket.connected) {
        socket.emit("run-code", { language: lang, code: text, roomId, requestId });

        runTimeoutRef.current = setTimeout(() => {
          if (pendingRequestId.current === requestId) {
            pendingRequestId.current = null;
            setLoading(false);
            setOutput("Execution timed out — no response from server.");
          }
        }, 15000); // 15s
        return;
      }

      setLoading(false);
      setOutput("No execution server available. Running locally is disabled.");
    } catch (err) {
      if (runTimeoutRef.current) {
        clearTimeout(runTimeoutRef.current);
        runTimeoutRef.current = null;
      }
      pendingRequestId.current = null;
      setLoading(false);
      setOutput(String(err));
    }
  };

  return (
    <div className="bg-[#060b38] min-h-screen flex flex-col md:flex-row p-6 gap-6">
      <ParticipantsPanel roomId={roomId} participants={part} userCount={userCount} />

      <div className="flex-1 p-6">
        <div className="bg-gradient-to-br from-blue-900/90 to-blue-800/80 text-white p-5 rounded-2xl shadow-2xl h-full flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">Code Editor Space</h2>
              <p className="text-sm text-blue-200/60">Collaborative editor — changes sync in real-time</p>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={handleModeChange} aria-label="Toggle theme" title={light ? "Switch to Dark" : "Switch to Light"} className="h-9 flex items-center gap-2 px-3 rounded-md border border-white/10 bg-white/10 hover:bg-white/16 text-sm">
                <span>{light ? "Light" : "Dark"}</span>
              </button>

              <div className="h-9 flex items-center">
                <LanguageDropdown language={lang} onSelect={onSelect} />
              </div>

              <RunButton onRun={runCode} disabled={loading} />
            </div>
          </div>

          <div className="flex-1 bg-transparent rounded-lg overflow-hidden border border-white/6 shadow-inner">
            <EditorArea
              value={text}
              language={lang}
              theme={light ? "light" : "vs-dark"}
              onChange={(newValue) => {
                const content = newValue ?? "";
                setText(content);
                socket.emit("user-writing", { content, roomId });
              }}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            <div className="md:col-span-2">
              <OutputPanel loading={loading} output={output} />
            </div>

            <div className="md:col-span-1">
              <div className="text-xs text-blue-200/60 mb-1">Tips</div>
              <div className="bg-white/6 rounded-md p-3 text-xs text-blue-100/80">
                <div className="mb-2">Press <span className="font-semibold">Ctrl/Cmd + C</span> to copy code locally.</div>
                <div>Use the <span className="font-semibold">Run</span> button to execute.</div>
                <div className="mt-2 text-xs text-blue-200/50">If execution fails, check server logs.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
