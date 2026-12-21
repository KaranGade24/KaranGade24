import React, { useState, useEffect } from "react";
import { Search, Globe, ChevronLeft, ChevronRight, Home, RotateCw, ExternalLink, Github, Code, Calendar, Download } from "lucide-react";
import { PROJECTS_DATA } from "../../data/projects";
import { Project } from "../../types";

interface InternetExplorerProps {
  selectedProjectId?: string;
  onSelectProject?: (id: string) => void;
}

export default function InternetExplorer({
  selectedProjectId: propSelectedProjectId,
  onSelectProject
}: InternetExplorerProps) {
  const [localSelectedId, setLocalSelectedId] = useState<string>("ai-chat-app");
  const [searchTerm, setSearchTerm] = useState("");
  const [history, setHistory] = useState<string[]>(["http://karan.net/projects/ai-chat-app"]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const activeProjectId = propSelectedProjectId || localSelectedId;
  const setActiveProjectId = onSelectProject || setLocalSelectedId;

  const selectedProject = PROJECTS_DATA.find((p) => p.id === activeProjectId) || PROJECTS_DATA[0];

  // Synchronize history when propSelectedProjectId changes from outside
  useEffect(() => {
    if (propSelectedProjectId) {
      const targetUrl = `http://karan.net/projects/${propSelectedProjectId}`;
      if (history[historyIndex] !== targetUrl) {
        const nextHistory = [...history.slice(0, historyIndex + 1), targetUrl];
        setHistory(nextHistory);
        setHistoryIndex(nextHistory.length - 1);
      }
    }
  }, [propSelectedProjectId]);

  const handleSelectProject = (projectId: string) => {
    setActiveProjectId(projectId);
    const newUrl = `http://karan.net/projects/${projectId}`;
    const newHistory = history.slice(0, historyIndex + 1);
    setHistory([...newHistory, newUrl]);
    setHistoryIndex(newHistory.length);
  };

  const handleNavigateBack = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      const url = history[historyIndex - 1];
      const match = url.match(/http:\/\/karan\.net\/projects\/(.+)/);
      if (match && match[1]) {
        setActiveProjectId(match[1]);
      }
    }
  };

  const handleNavigateForward = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      const url = history[historyIndex + 1];
      const match = url.match(/http:\/\/karan\.net\/projects\/(.+)/);
      if (match && match[1]) {
        setActiveProjectId(match[1]);
      }
    }
  };

  const filteredProjects = PROJECTS_DATA.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.primaryLanguage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* Retro browser menu header */}
      <div className="flex flex-col bg-gray-200 border-b-2 border-gray-400 p-1 select-none font-sans text-xs gap-1">
        {/* Nav bar */}
        <div className="flex items-center justify-between pb-1">
          <div className="flex items-center gap-1">
            <button
              onClick={handleNavigateBack}
              disabled={historyIndex === 0}
              className="win95-btn p-1 flex items-center justify-center disabled:opacity-50"
              title="Back"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              onClick={handleNavigateForward}
              disabled={historyIndex === history.length - 1}
              className="win95-btn p-1 flex items-center justify-center disabled:opacity-50"
              title="Forward"
            >
              <ChevronRight size={13} />
            </button>
            <button
              onClick={() => handleSelectProject(PROJECTS_DATA[2].id)} // Home to AI Chat app
              className="win95-btn p-1 flex items-center justify-center"
              title="Home"
            >
              <Home size={13} />
            </button>
            <button
              className="win95-btn p-1 flex items-center justify-center"
              title="Refresh"
            >
              <RotateCw size={13} />
            </button>
          </div>

          <div className="flex-1 mx-3 flex items-center gap-1">
            <span className="font-bold text-gray-700 text-[11px]">Address:</span>
            <div className="flex-1 win95-inset bg-white px-2 py-0.5 text-[11px] font-mono flex items-center gap-1.5 overflow-hidden">
              <Globe size={11} className="text-blue-800 shrink-0" />
              <span className="truncate select-all">{history[historyIndex]}</span>
            </div>
          </div>
        </div>

        {/* Action ribbon */}
        <div className="flex items-center justify-between bg-gray-300 p-1 border border-gray-400">
          <span className="font-bold font-serif italic text-blue-900 text-sm tracking-wide">
            Karan's Web Explorer 4.0
          </span>
          {/* Simple filter */}
          <div className="flex items-center gap-1 relative w-48 max-w-full">
            <Search size={11} className="absolute left-1.5 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search repositories..."
              className="win95-inset pl-5 pr-1.5 py-0.5 text-[11px] w-full focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Main workspace layout split sidebar & page preview */}
      <div className="flex-1 flex min-h-0">
        {/* Project listing sidebar */}
        <div className="w-52 md:w-60 border-r-2 border-gray-400 bg-gray-100 flex flex-col min-h-0 select-none">
          <div className="p-2 border-b border-gray-300 text-[10px] font-bold uppercase tracking-wider text-gray-600 bg-gray-200">
            Project Directory
          </div>
          <div className="flex-1 overflow-y-auto p-1.5 flex flex-col gap-1">
            {filteredProjects.length === 0 ? (
              <div className="text-xs text-gray-400 p-4 text-center italic">No results</div>
            ) : (
              filteredProjects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectProject(p.id)}
                  className={`text-left text-xs px-2 py-1.5 rounded-sm flex items-start gap-1.5 cursor-pointer ${
                    activeProjectId === p.id
                      ? "bg-[#000080] text-white font-bold"
                      : "hover:bg-gray-200 text-black"
                  }`}
                >
                  <Code size={13} className={`shrink-0 mt-0.5 ${activeProjectId === p.id ? "text-yellow-300" : "text-blue-800"}`} />
                  <div className="truncate">
                    <div className="truncate text-[11px]">{p.name}</div>
                    <div className={`text-[9px] font-mono select-none ${activeProjectId === p.id ? "text-blue-200" : "text-gray-500"}`}>
                      {p.primaryLanguage}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
          <div className="p-1.5 bg-gray-200 border-t border-gray-300 text-[10px] text-gray-500 font-mono text-center">
            Total Projects: {PROJECTS_DATA.length}
          </div>
        </div>

        {/* Rendered simulated webpage */}
        <div className="flex-1 overflow-y-auto bg-white p-4 select-text">
          {/* Simulated HTML head/header document styling */}
          <div className="max-w-2xl mx-auto font-sans text-black leading-relaxed">
            <div className="pb-3 border-b-2 border-blue-900 mb-4 select-text">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-blue-800 select-none uppercase font-bold tracking-wider mb-1">
                <Globe size={11} />
                <span>Web Document</span>
              </div>
              <h1 className="text-2xl font-serif font-bold text-blue-950 leading-tight">
                {selectedProject.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-3.5 mt-2 text-xs font-mono text-gray-600 select-none">
                <span className="flex items-center gap-1">
                  <Code size={12} className="text-gray-500" />
                  <span>Stack: <strong className="text-blue-950 font-bold">{selectedProject.primaryLanguage}</strong></span>
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={12} className="text-gray-500" />
                  <span>Release: {selectedProject.date}</span>
                </span>
              </div>
            </div>

            {/* Description card */}
            <p className="text-sm text-gray-800 leading-relaxed mb-4 select-text">
              {selectedProject.description}
            </p>

            {/* Highlights bullet points */}
            <div className="mb-5 select-text">
              <h2 className="text-xs font-bold font-mono tracking-wider text-blue-950 uppercase mb-2 select-none border-b border-gray-200 pb-0.5">
                Technical Accomplishments & Key Features
              </h2>
              <ul className="list-disc pl-5 text-xs text-gray-700 space-y-2 select-text">
                {selectedProject.bullets.map((bullet, index) => (
                  <li key={index} className="leading-relaxed select-text">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulated Live Interface Widget representation for extreme polished feeling */}
            <div className="win95-outset bg-gray-100 p-3 mb-6 font-mono select-none">
              <div className="bg-[#000080] text-white text-[10px] px-1.5 py-0.5 flex justify-between items-center mb-2 font-sans font-bold">
                <span>SIMULATION_ENVIRONMENT.EXE</span>
                <span className="text-[8px] tracking-wide px-1 bg-yellow-400 text-black">ACTIVE</span>
              </div>
              <div className="bg-white border border-gray-400 p-2.5 min-h-[90px] flex flex-col justify-center text-center text-xs">
                {selectedProject.id === "ai-chat-app" && (
                  <div className="flex flex-col gap-2 font-sans text-left max-w-sm mx-auto w-full">
                    <div className="p-1.5 bg-gray-100 border border-gray-300 text-[11px] text-gray-700 italic">
                      SYSTEM: Gemini API model initialized.
                    </div>
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-2 text-[11px] text-blue-900 leading-normal">
                      <strong>Karan:</strong> Hello Gemini, can you outline my MERN stack experience?
                    </div>
                    <div className="bg-green-50 border-l-4 border-green-500 p-2 text-[11px] text-green-900 leading-normal font-mono animate-pulse">
                      <strong>Gemini:</strong> Streaming response token-by-token ... Karan Gade holds high proficiency in setting up Express routes, MongoDB aggregation queries, and React state stores.
                    </div>
                  </div>
                )}
                {selectedProject.id === "volt-box" && (
                  <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-sans">
                    <div className="p-1 border border-dashed border-gray-300 hover:bg-gray-50 rounded">
                      <div className="text-base">📂</div>
                      <div className="font-bold truncate">Images</div>
                      <div className="text-[8px] text-gray-500">14 Files</div>
                    </div>
                    <div className="p-1 border border-dashed border-gray-300 hover:bg-gray-50 rounded">
                      <div className="text-base">📂</div>
                      <div className="font-bold truncate">Surveillance</div>
                      <div className="text-[8px] text-gray-500">3 Files</div>
                    </div>
                    <div className="p-1 border border-dashed border-gray-300 hover:bg-gray-50 rounded col-span-2">
                      <div className="font-bold pt-1.5">Storage Quota</div>
                      <div className="w-full bg-gray-200 h-2 rounded overflow-hidden mt-1">
                        <div className="bg-green-600 h-full w-[42%]"></div>
                      </div>
                      <div className="text-[8px] text-gray-500 mt-1">42% Used (Cloudinary CDN)</div>
                    </div>
                  </div>
                )}
                {selectedProject.id === "chat-flow" && (
                  <div className="flex items-center justify-around font-sans">
                    <div className="text-center">
                      <div className="text-xl">📹</div>
                      <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1 py-0.5 rounded">WEBRTC ROOM</span>
                    </div>
                    <div className="text-center h-8 w-[1px] bg-gray-300"></div>
                    <div className="text-center">
                      <div className="text-xl">💬</div>
                      <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1 py-0.5 rounded">SOCKET.IO CONNECT</span>
                    </div>
                  </div>
                )}
                {selectedProject.id === "surveillance-client" && (
                  <div className="flex items-center gap-3 font-sans text-left text-[11px] max-w-sm mx-auto">
                    <div className="p-2 bg-red-950 text-red-200 font-mono text-[9px] border border-red-500">
                      [ONNX INFER]: THREAT DETECTED
                      <br />[CAM_1]: SMOKE 94.2% CONFIDENCE
                    </div>
                    <div>
                      <h4 className="font-bold">Edge Surveillance Agent</h4>
                      <p className="text-gray-500 text-[9px]">Capturing live video frames at 30 FPS. Spawning Flask stream.</p>
                    </div>
                  </div>
                )}
                {selectedProject.id === "dukaan-voice" && (
                  <div className="max-w-sm mx-auto text-left font-sans text-[11px] text-gray-700 space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-blue-950"><span className="text-xl">🛍️</span> DukaanVoice Android App</div>
                    <p>Released for Android in English, Hindi, and Marathi. Includes shop billing, inventory, and a voice assistant.</p>
                    <p className="font-mono text-[10px]">APK builds: Universal · ARM64 · ARMv7</p>
                  </div>
                )}
                {!["ai-chat-app", "volt-box", "chat-flow", "surveillance-client", "dukaan-voice"].includes(selectedProject.id) && (
                  <div className="text-gray-500 italic select-none py-2 font-sans">
                    Console application simulator ready to run. Link below.
                  </div>
                )}
              </div>
            </div>

            {/* Document Action Anchors */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-gray-300 select-none">
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="win95-btn inline-flex items-center gap-1.5 bg-gray-200 font-bold text-xs hover:bg-gray-100 py-1.5 px-4"
              >
                <Github size={12} className="text-black" />
                <span>Source Code Repository</span>
                <ExternalLink size={10} className="text-gray-500" />
              </a>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="win95-btn inline-flex items-center gap-1.5 bg-blue-50 text-blue-900 border-blue-400 font-bold text-xs hover:bg-blue-100 py-1.5 px-4"
                >
                  <Globe size={12} className="text-blue-900 animate-pulse" />
                  <span>Access Live Application</span>
                  <ExternalLink size={10} className="text-blue-500" />
                </a>
              )}
              {selectedProject.releaseUrl && (
                <a
                  href={selectedProject.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="win95-btn inline-flex items-center gap-1.5 bg-blue-50 text-blue-900 border-blue-400 font-bold text-xs hover:bg-blue-100 py-1.5 px-4"
                >
                  <Download size={12} className="text-blue-900" />
                  <span>Android APK Release</span>
                  <ExternalLink size={10} className="text-blue-500" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
