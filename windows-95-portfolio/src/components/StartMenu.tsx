import React, { useRef, useEffect } from "react";
import { Folder, Globe, Terminal, FileText, Calculator, Mail, ShieldAlert, Award, Github, Linkedin, ExternalLink } from "lucide-react";

interface StartMenuProps {
  onOpenApp: (appId: string) => void;
  onShutdown: () => void;
  onClose: () => void;
}

export default function StartMenu({ onOpenApp, onShutdown, onClose }: StartMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Close when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div
      ref={menuRef}
      className="absolute bottom-11 left-0 z-[9999] w-64 win95-outset bg-[#c0c0c0] flex p-1 font-sans text-black select-none shadow-2xl"
    >
      {/* Sidebar - Vertical Ribbon Banner */}
      <div className="w-9 bg-gradient-to-t from-[#000080] to-[#008080] flex items-end justify-center py-4 text-white select-none">
        <span className="font-extrabold text-sm tracking-wider font-pixel origin-center -rotate-90 whitespace-nowrap text-gray-200">
          KARAN <span className="text-yellow-400">95</span>
        </span>
      </div>

      {/* Main links list */}
      <div className="flex-1 flex flex-col justify-between pl-1">
        <div className="flex flex-col">
          {/* Programs heading banner */}
          <div className="text-[10px] font-bold text-gray-500 uppercase px-2 py-1 select-none border-b border-gray-300">
            Programs & Files
          </div>

          {/* Shortcuts */}
          <button
            onClick={() => {
              onOpenApp("bio");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">📁</span>
            <span>My Computer</span>
          </button>

          <button
            onClick={() => {
              onOpenApp("browser");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">🌐</span>
            <span>Internet Explorer</span>
          </button>

          <button
            onClick={() => {
              onOpenApp("pingpong");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">🎮</span>
            <span>Retro Ping Pong Game</span>
          </button>

          <button
            onClick={() => {
              onOpenApp("notepad");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">📝</span>
            <span>Online Notepad</span>
          </button>

          <button
            onClick={() => {
              onOpenApp("calculator");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">🧮</span>
            <span>Smart Web Calculator</span>
          </button>

          <button
            onClick={() => {
              onOpenApp("resume");
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer group text-xs font-semibold"
          >
            <span className="text-base group-hover:scale-110 transition-transform">📄</span>
            <span>My Resume (Resume.rtf)</span>
          </button>

          <div className="h-[1.5px] bg-gray-400 my-1"></div>

          {/* External Links */}
          <div className="text-[10px] font-bold text-gray-500 uppercase px-2 py-1 select-none">
            External Connections
          </div>

          <a
            href="https://linkedin.com/in/karan-gade-998087321"
            target="_blank"
            referrerPolicy="no-referrer"
            className="px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer text-xs font-semibold"
          >
            <Linkedin size={13} className="text-[#0a66c2]" />
            <span className="flex-1 truncate">LinkedIn Directory</span>
            <ExternalLink size={10} className="opacity-50" />
          </a>

          <a
            href="https://github.com/KaranGade24"
            target="_blank"
            referrerPolicy="no-referrer"
            className="px-2 py-1.5 flex items-center gap-2.5 hover:bg-[#000080] hover:text-white cursor-pointer text-xs font-semibold"
          >
            <Github size={13} className="text-black" />
            <span className="flex-1 truncate">GitHub Repositories</span>
            <ExternalLink size={10} className="opacity-50" />
          </a>
        </div>

        <div>
          <div className="h-[1.5px] bg-gray-400 my-1"></div>
          {/* Shutdown button */}
          <button
            onClick={() => {
              onShutdown();
              onClose();
            }}
            className="w-full text-left px-2 py-1.5 flex items-center gap-2.5 hover:bg-red-800 hover:text-white cursor-pointer group text-xs font-bold text-red-950"
          >
            <span className="text-base group-hover:animate-bounce select-none">🔴</span>
            <span>Shut Down Karan 95...</span>
          </button>
        </div>
      </div>
    </div>
  );
}
