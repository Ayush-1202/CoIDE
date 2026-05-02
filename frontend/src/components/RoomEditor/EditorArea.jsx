import React from "react";
import Editor from "@monaco-editor/react";

export default function EditorArea({ value, language, theme, onChange }) {
  return (
    <Editor
      height="62vh"
      theme={theme}
      defaultValue="// some comment"
      language={language}
      value={value}
      onChange={onChange}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        roundedSelection: true,
        smoothScrolling: true,
        cursorBlinking: "smooth",
        automaticLayout: true,
      }}
    />
  );
}
