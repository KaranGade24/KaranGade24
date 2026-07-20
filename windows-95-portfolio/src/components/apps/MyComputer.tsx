import React, { useState } from "react";
import { Folder, FileText, ChevronLeft, LayoutGrid, Heart, BookOpen, Layers, Phone, MapPin } from "lucide-react";

type PathNode = "root" | "education" | "skills" | "contact";

export default function MyComputer() {
  const [currentPath, setCurrentPath] = useState<PathNode>("root");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleBack = () => {
    setCurrentPath("root");
    setSelectedItem(null);
  };

  const handleItemClick = (id: string, isFolder: boolean, pathTarget?: PathNode) => {
    setSelectedItem(id);
    if (isFolder && pathTarget) {
      setCurrentPath(pathTarget);
      setSelectedItem(null);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* Directory Nav Bar */}
      <div className="flex items-center gap-2 p-1.5 border-b border-gray-400 bg-gray-200 select-none font-sans text-xs">
        <button
          onClick={handleBack}
          disabled={currentPath === "root"}
          className="win95-btn flex items-center gap-1 px-2.5 py-1 disabled:opacity-50"
        >
          <ChevronLeft size={12} />
          <span>Up</span>
        </button>

        <div className="flex-1 win95-inset bg-white px-2 py-0.5 font-mono text-[11px] truncate">
          C:\MyComputer{currentPath !== "root" ? `\\${currentPath.toUpperCase()}` : ""}
        </div>
      </div>

      {/* Main Workspace split into Directory Icons or Document Detail View */}
      <div className="flex-1 flex min-h-0">
        {/* Left side files workspace */}
        <div className="flex-1 overflow-y-auto p-4 bg-white select-none">
          {currentPath === "root" && (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 text-center">
              {/* Profile document shortcut */}
              <button
                onClick={() => handleItemClick("profile", false)}
                className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer max-w-[80px] text-xs ${
                  selectedItem === "profile" ? "bg-blue-800 text-white font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl select-none">📄</span>
                <span className="text-[10px] break-all leading-tight">Profile.txt</span>
              </button>

              {/* Education directory */}
              <button
                onClick={() => handleItemClick("edu", true, "education")}
                className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer max-w-[80px] text-xs ${
                  selectedItem === "edu" ? "bg-blue-800 text-white font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl select-none">📁</span>
                <span className="text-[10px] break-all leading-tight">Education</span>
              </button>

              {/* Skills directory */}
              <button
                onClick={() => handleItemClick("sk", true, "skills")}
                className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer max-w-[80px] text-xs ${
                  selectedItem === "sk" ? "bg-blue-800 text-white font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl select-none">📁</span>
                <span className="text-[10px] break-all leading-tight">Skills</span>
              </button>

              {/* Contact information shortcut */}
              <button
                onClick={() => handleItemClick("cont", true, "contact")}
                className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer max-w-[80px] text-xs ${
                  selectedItem === "cont" ? "bg-blue-800 text-white font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl select-none">📁</span>
                <span className="text-[10px] break-all leading-tight">ContactInfo</span>
              </button>

              {/* Resume Rich File Document */}
              <button
                onClick={() => handleItemClick("resume", false)}
                className={`flex flex-col items-center gap-1 p-2 rounded cursor-pointer max-w-[80px] text-xs ${
                  selectedItem === "resume" ? "bg-blue-800 text-white font-semibold" : "hover:bg-gray-100"
                }`}
              >
                <span className="text-2xl select-none">📝</span>
                <span className="text-[10px] break-all leading-tight">Resume.rtf</span>
              </button>
            </div>
          )}

          {currentPath === "education" && (
            <div className="max-w-xl mx-auto font-sans text-black">
              <h2 className="text-base font-bold text-blue-900 border-b border-gray-300 pb-1 mb-3 flex items-center gap-1.5">
                <BookOpen size={16} />
                <span>Education Transcript</span>
              </h2>
              <div className="bg-gray-50 border border-gray-200 p-3 mb-4 rounded">
                <h3 className="font-bold text-sm text-gray-900">Bachelor of Engineering (B.E.)</h3>
                <p className="text-xs text-gray-700 font-semibold mt-0.5">Electronics & Telecommunication Engineering</p>
                <p className="text-[11px] text-gray-500 mt-1">JSPM's Narhe Technical Campus, Pune</p>
                
                <div className="flex items-center gap-4 mt-3 text-xs">
                  <div className="bg-blue-100 border border-blue-200 px-2.5 py-1 text-blue-800 font-bold rounded">
                    Cumulative CGPA: 9.04 / 10.00
                  </div>
                  <div className="text-gray-500 font-mono text-[11px]">
                    Completed September 2025
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-gray-500 font-mono leading-relaxed bg-yellow-50 border border-yellow-200 p-2.5">
                <strong>Relevant Modules:</strong> Database Management Systems, Object Oriented Programming, Microcontrollers, Signal Processing, Computer Networks, and Real-Time Systems integrations.
              </div>
            </div>
          )}

          {currentPath === "skills" && (
            <div className="max-w-xl mx-auto font-sans text-black">
              <h2 className="text-base font-bold text-blue-900 border-b border-gray-300 pb-1 mb-3 flex items-center gap-1.5">
                <Layers size={16} />
                <span>Technical Skills Index</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="win95-outset p-2.5 bg-gray-50 text-xs">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-0.5 mb-1.5">💻 LANGUAGES</h3>
                  <p className="font-mono text-[11px]">C, C++, JavaScript (ES6+), HTML5, CSS3</p>
                </div>

                <div className="win95-outset p-2.5 bg-gray-50 text-xs">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-0.5 mb-1.5">🛠️ FRONTEND</h3>
                  <p className="font-mono text-[11px]">React.js, Vite, Tailwind CSS, Bootstrap, motion animations</p>
                </div>

                <div className="win95-outset p-2.5 bg-gray-50 text-xs">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-0.5 mb-1.5">🔌 BACKEND & API</h3>
                  <p className="font-mono text-[11px]">Node.js, Express.js, REST API Design, JWT auth schemes</p>
                </div>

                <div className="win95-outset p-2.5 bg-gray-50 text-xs">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-0.5 mb-1.5">💾 DATABASES</h3>
                  <p className="font-mono text-[11px]">MongoDB, SQLite, MySQL, Mongoose modeling</p>
                </div>

                <div className="win95-outset p-2.5 bg-gray-50 text-xs md:col-span-2">
                  <h3 className="font-bold text-gray-800 border-b border-gray-200 pb-0.5 mb-1.5">🚀 AI, REALTIME & MEDIA</h3>
                  <p className="font-mono text-[11px]">Google Gemini API (streaming tokens, prompt workflows), Socket.IO (1:1 instant chats), WebRTC (video calling signals), Cloudinary, Multer, Nodemailer.</p>
                </div>
              </div>
            </div>
          )}

          {currentPath === "contact" && (
            <div className="max-w-xl mx-auto font-sans text-black select-text">
              <h2 className="text-base font-bold text-blue-900 border-b border-gray-300 pb-1 mb-3 flex items-center gap-1.5 select-none">
                <Phone size={16} />
                <span>Contact Card Directory</span>
              </h2>

              <div className="bg-gray-50 border border-gray-200 p-3 flex flex-col gap-2.5 text-xs select-text">
                <div className="flex items-center gap-3 select-text">
                  <span className="font-bold text-gray-500 w-16 select-none">Email:</span>
                  <a href="mailto:gadekaran24@gmail.com" className="text-blue-800 hover:underline font-mono select-all">
                    gadekaran24@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-3 select-text">
                  <span className="font-bold text-gray-500 w-16 select-none">Phone:</span>
                  <span className="font-mono text-black select-all">+91 8446726903</span>
                </div>

                <div className="flex items-center gap-3 select-text">
                  <span className="font-bold text-gray-500 w-16 select-none">LinkedIn:</span>
                  <a href="https://www.linkedin.com/in/karan-gade-998087321/" target="_blank" className="text-blue-800 hover:underline font-mono select-all">
                    linkedin.com/in/karan-gade
                  </a>
                </div>

                <div className="flex items-center gap-3 select-text">
                  <span className="font-bold text-gray-500 w-16 select-none">GitHub:</span>
                  <a href="https://github.com/KaranGade24" target="_blank" className="text-blue-800 hover:underline font-mono select-all">
                    github.com/KaranGade24
                  </a>
                </div>

                <div className="flex items-center gap-3 select-text">
                  <span className="font-bold text-gray-500 w-16 select-none">Location:</span>
                  <span className="flex items-center gap-1 font-mono text-black select-text">
                    <MapPin size={12} className="text-red-600" />
                    <span>Pune, Maharashtra, India</span>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right side file contents preview sidebar (if item selected) */}
        <div className="w-48 bg-gray-200 border-l-2 border-gray-400 p-3 flex flex-col justify-between select-none">
          <div className="flex-1">
            <h4 className="text-xs font-bold text-gray-700 pb-1.5 border-b border-gray-300 mb-2">
              File Inspector
            </h4>

            {selectedItem === "profile" && (
              <div className="text-[11px] text-gray-700 leading-normal font-sans">
                <div className="text-2xl mb-1 text-center">📄</div>
                <strong className="block text-black text-xs">Profile.txt</strong>
                <p className="mt-1.5 text-gray-600">Full Stack MERN Developer based in Pune, specialized in React frontends and Node/Express backends.</p>
              </div>
            )}

            {selectedItem === "resume" && (
              <div className="text-[11px] text-gray-700 leading-normal font-sans">
                <div className="text-2xl mb-1 text-center">📝</div>
                <strong className="block text-black text-xs">Resume.rtf</strong>
                <p className="mt-1.5 text-gray-600">Double click or read files inside directories to review B.E. transcript degree files.</p>
              </div>
            )}

            {!selectedItem && (
              <div className="text-[11px] text-gray-500 italic text-center py-6 font-sans">
                Select an item on workspace to inspect records.
              </div>
            )}
          </div>

          <div className="text-[9px] text-gray-500 font-mono text-center">
            File Manager 1.1
          </div>
        </div>
      </div>

      {/* Floating full modal overlay for files (Profile.txt or Resume.rtf) */}
      {selectedItem === "profile" && (
        <div className="absolute inset-0 bg-white p-4 overflow-y-auto select-text font-sans flex flex-col">
          <div className="flex justify-between items-center border-b border-gray-300 pb-1.5 mb-3.5 select-none">
            <span className="text-xs font-bold text-blue-900 flex items-center gap-1">
              <span>📄 Document Viewer</span>
              <span className="text-gray-400 font-normal">|</span>
              <span className="text-gray-600 font-mono">Profile.txt</span>
            </span>
            <button
              onClick={() => setSelectedItem(null)}
              className="win95-btn py-0.5 px-2.5 text-xs font-bold text-red-800"
            >
              Close
            </button>
          </div>

          <div className="flex-1 select-text">
            <h1 className="text-base font-bold text-black border-b border-gray-200 pb-1.5 mb-2 flex items-center gap-1 select-none">
              <Heart size={14} className="text-red-600 shrink-0" />
              <span>Full Professional Bio</span>
            </h1>

            <p className="text-xs text-gray-800 leading-relaxed mb-3 select-text">
              I am a dedicated **Full Stack Web Developer** with a Bachelor of Engineering (B.E.) in Electronics & Telecommunication Engineering, currently focused on implementing complex MERN stack solutions.
            </p>
            <p className="text-xs text-gray-800 leading-relaxed mb-3 select-text">
              I love engineering apps from absolute scratch — designing responsive Tailwind wireframes, defining optimized MongoDB Schemas, writing transactional route handlers in Express, and embedding Generative AI token loops.
            </p>
            <p className="text-xs text-gray-800 leading-relaxed select-text">
              My major focus has been bridging the gap between web platforms and intelligence agents, having deployed live apps running on Google Gemini models, real-time voice and audio streams, and automated facial recognition.
            </p>
          </div>
        </div>
      )}

      {selectedItem === "resume" && (
        <div className="absolute inset-0 bg-white p-4 overflow-y-auto select-text font-sans flex flex-col">
          <div className="flex justify-between items-center border-b border-gray-300 pb-1.5 mb-3.5 select-none">
            <span className="text-xs font-bold text-blue-900 flex items-center gap-1">
              <span>📝 Document Viewer</span>
              <span className="text-gray-400 font-normal">|</span>
              <span className="text-gray-600 font-mono">Resume.rtf</span>
            </span>
            <button
              onClick={() => setSelectedItem(null)}
              className="win95-btn py-0.5 px-2.5 text-xs font-bold text-red-800"
            >
              Close
            </button>
          </div>

          <div className="flex-1 select-text space-y-4 max-w-xl mx-auto text-xs leading-relaxed">
            <div className="text-center pb-2.5 border-b border-gray-200 select-text">
              <h1 className="text-lg font-bold text-black select-text">Karan Gade</h1>
              <p className="text-gray-600 font-mono text-[10px] select-text">
                Full Stack Web Developer | Pune, India
              </p>
            </div>

            <div className="select-text">
              <h2 className="font-bold text-blue-900 border-b border-gray-200 pb-0.5 mb-1.5 select-none">EXPERIENCE SUMMARY</h2>
              <ul className="list-disc pl-4 space-y-1 select-text">
                <li>Experienced in building production-ready MERN apps with robust database pipelines.</li>
                <li>Highly comfortable writing Python processing child-processes (face recognition, ONNX models).</li>
                <li>Expertise integrating token-streaming APIs, WebRTC communication signals, and OTP checks.</li>
              </ul>
            </div>

            <div className="select-text">
              <h2 className="font-bold text-blue-900 border-b border-gray-200 pb-0.5 mb-1.5 select-none">EDUCATION</h2>
              <p className="font-bold">B.E. Electronics & Telecommunication Engineering (9.04 CGPA)</p>
              <p className="text-gray-500">JSPM's Narhe Technical Campus, Pune (Graduated Sep 2025)</p>
            </div>

            <div className="select-text">
              <h2 className="font-bold text-blue-900 border-b border-gray-200 pb-0.5 mb-1.5 select-none">RECENT PROJECT SHIPS</h2>
              <p className="font-semibold text-black">AI Chat Application with Gemini streaming (Render Deployed)</p>
              <p className="font-semibold text-black">VoltBox cloud secure file storage with Multer CDN</p>
              <p className="font-semibold text-black">ChatFlow video calling and Socket.io chats</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
