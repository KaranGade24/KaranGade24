import React, { useState, useEffect } from "react";
import { Download, FileText, Trash2, Bold, Italic, Save } from "lucide-react";

export default function Notepad() {
  const [text, setText] = useState("");
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [savedStatus, setSavedStatus] = useState("Draft");

  // Load from local storage on mount
  useEffect(() => {
    const savedText = localStorage.getItem("win95_notepad_content");
    if (savedText) {
      setText(savedText);
      setSavedStatus("Loaded from auto-save");
    } else {
      // Pre-load with a beautiful welcoming template
      const welcomeText = `=========================================
      WELCOME TO NOTEPAD - READ ME
=========================================

GREETINGS FROM: Karan Gade
EMAIL: gadekaran24@gmail.com
WEBSITE: https://github.com/KaranGade24

This is an interactive clone of my 'online-notepad' project, running directly in this vintage Windows 95 shell!

FEATURES:
- Live Word & Character Counter
- Quick formatting toggles (Bold/Italic look)
- Auto-save integration (using localStorage)
- Local .txt file exporter (Download!)

ABOUT ME:
I am a Full Stack Web Developer (MERN Stack) specializing in building AI-Integrated Web Applications. I have a B.E. in Electronics & Telecommunication Engineering (9.04 CGPA) and a strong passion for retro tech, hardware, and deep learning architectures!

You can edit this file, type your own thoughts, check the word metrics, and click 'File > Save' or download as a .txt file!

-----------------------------------------
[SYSTEM]: OS is operating normally. Ready to write.`;
      setText(welcomeText);
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    if (text === "") return;
    const timer = setTimeout(() => {
      localStorage.setItem("win95_notepad_content", text);
      setSavedStatus("Auto-saved");
    }, 1500);

    setSavedStatus("Typing...");
    return () => clearTimeout(timer);
  }, [text]);

  // Download notepad as file
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "karan_notepad_note.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setSavedStatus("File downloaded!");
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear the Notepad? This deletes the active text.")) {
      setText("");
      localStorage.removeItem("win95_notepad_content");
      setSavedStatus("Cleared");
    }
  };

  const handleSaveManual = () => {
    localStorage.setItem("win95_notepad_content", text);
    setSavedStatus("Saved manually");
    alert("Notepad document saved successfully to local browser storage!");
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* Real Repository Branding Bar */}
      <div className="bg-blue-950 text-white px-3 py-1.5 flex items-center justify-between text-[11px] font-mono border-b border-white select-none">
        <div className="flex items-center gap-1.5 font-bold">
          <span>📝</span>
          <span>Karan's Online Notepad</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/KaranGade24/online-notepad"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-yellow-300 font-bold"
          >
            <span>[GitHub Repo]</span>
          </a>
          <a
            href="https://karangade24.github.io/online-notepad/"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-green-300 font-bold"
          >
            <span>[Live Web]</span>
          </a>
        </div>
      </div>

      {/* Menu bar */}
      <div className="flex flex-wrap items-center justify-between px-1.5 py-1 border-b border-gray-400 bg-gray-200 select-none text-xs">
        <div className="flex items-center gap-3">
          {/* File Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSaveManual}
              className="hover:bg-blue-800 hover:text-white px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 font-sans"
            >
              <Save size={11} />
              <span>Save</span>
            </button>
            <button
              onClick={handleDownload}
              className="hover:bg-blue-800 hover:text-white px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 font-sans"
            >
              <Download size={11} />
              <span>Export .txt</span>
            </button>
            <button
              onClick={handleClear}
              className="hover:bg-blue-800 hover:text-white px-2 py-0.5 rounded cursor-pointer flex items-center gap-1 font-sans text-red-800 hover:text-red-200"
            >
              <Trash2 size={11} />
              <span>Clear</span>
            </button>
          </div>

          <div className="h-4 w-[1px] bg-gray-400"></div>

          {/* Format Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsBold(!isBold)}
              className={`p-1 border border-transparent rounded cursor-pointer ${isBold ? "win95-btn-pressed bg-gray-300" : "hover:bg-gray-300"}`}
              title="Toggle Bold style (visual)"
            >
              <Bold size={11} />
            </button>
            <button
              onClick={() => setIsItalic(!isItalic)}
              className={`p-1 border border-transparent rounded cursor-pointer ${isItalic ? "win95-btn-pressed bg-gray-300" : "hover:bg-gray-300"}`}
              title="Toggle Italic style (visual)"
            >
              <Italic size={11} />
            </button>
          </div>
        </div>

        {/* Saved Status Indicator */}
        <div className="text-[10px] text-gray-600 font-mono italic pr-1 select-none">
          {savedStatus}
        </div>
      </div>

      {/* Editor text-area */}
      <div className="flex-1 p-2 bg-white flex flex-col min-h-0">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`w-full flex-1 resize-none p-3 border-2 border-t-gray-600 border-l-gray-600 border-b-white border-r-white bg-white font-mono text-xs text-black focus:outline-none overflow-y-auto leading-relaxed ${isBold ? "font-bold" : ""} ${isItalic ? "italic" : ""}`}
          placeholder="Start typing your notes here..."
        />
      </div>

      {/* Status Bar */}
      <div className="win95-outset bg-[#c0c0c0] grid grid-cols-4 gap-1 p-1 text-[11px] font-sans select-none border-t border-gray-400">
        <div className="win95-inset px-2 py-0.5 flex items-center gap-1 bg-gray-100 col-span-2">
          <FileText size={11} className="text-gray-600" />
          <span className="truncate">C:\Windows\Desktop\readme.txt</span>
        </div>
        <div className="win95-inset px-2 py-0.5 bg-gray-100 text-right font-mono">
          Words: <span className="font-bold">{wordCount}</span>
        </div>
        <div className="win95-inset px-2 py-0.5 bg-gray-100 text-right font-mono">
          Chars: <span className="font-bold">{charCount}</span>
        </div>
      </div>
    </div>
  );
}
