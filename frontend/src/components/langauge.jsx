import React, { useState, useEffect } from "react";

const languages = [
  { code: "javascript", name: "JavaScript" },
  { code: "java", name: "Java" },
  { code: "python", name: "Python" },
  { code: "cpp", name: "C++" },
  { code: "php", name: "PHP" },
  // Add more languages as needed
];

export const LanguageDropdown = ({ language, onSelect }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(
    languages.find((lang) => lang.code === language) || languages[0]
  );

  useEffect(() => {
    // keep state in sync if prop changes
    const match = languages.find((lang) => lang.code === language);
    if (match) setSelectedLanguage(match);
  }, [language]);

  const handleLanguageChange = (event) => {
    const code = event.target.value;
    const lang = languages.find((l) => l.code === code);
    setSelectedLanguage(lang);
    onSelect(code);
  };

  return (
    <div className="relative inline-block w-full">
      <select
        value={selectedLanguage.code}
        onChange={handleLanguageChange}
        className="text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 bg-slate-800 my-1 font-medium px-1 py-2 text-base leading-5 hover:bg-gray-700 dark:hover:bg-gray-500"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};
