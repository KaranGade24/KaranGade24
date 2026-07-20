import React, { useState, useEffect } from "react";
import { AppWindow } from "../types";
import StartMenu from "./StartMenu";
import { Volume2, Wifi, ShieldCheck, Battery, Minus, Square, X } from "lucide-react";

interface TaskbarProps {
  windows: AppWindow[];
  activeWindowId: string | null;
  onOpenApp: (appId: string) => void;
  onToggleMinimize: (appId: string) => void;
  onMinimize: (appId: string) => void;
  onMaximize: (appId: string) => void;
  onClose: (appId: string) => void;
  onShutdown: () => void;
}

export default function Taskbar({
  windows,
  activeWindowId,
  onOpenApp,
  onToggleMinimize,
  onMinimize,
  onMaximize,
  onClose,
  onShutdown
}: TaskbarProps) {
  const [showStart, setShowStart] = useState(false);
  const [timeStr, setTimeStr] = useState("");

  // Update Clock in real-time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      setTimeStr(`${hours}:${minutes}:${seconds} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-10 w-full bg-[#c0c0c0] border-t-white border-2 flex items-center px-1 justify-between shadow-[0_-2px_0_0_rgba(128,128,128,1)] z-[99999] relative select-none">
      {/* Start Button & Left shortcuts */}
      <div className="flex items-center gap-1 h-full py-1">
        {/* Start Button */}
        <button
          onClick={() => setShowStart(!showStart)}
          className={`bg-[#c0c0c0] px-2 py-0.5 flex items-center gap-1.5 h-[32px] select-none cursor-pointer ${
            showStart
              ? "border-b-white border-r-white border-t-[#808080] border-l-[#808080] border"
              : "border-t-white border-l-white border-b-black border-r-black border-2"
          }`}
        >
          <span className="text-sm select-none">💠</span>
          <span className="font-bold text-xs mt-0.5">Start</span>
        </button>

        {showStart && (
          <StartMenu
            onOpenApp={onOpenApp}
            onShutdown={onShutdown}
            onClose={() => setShowStart(false)}
          />
        )}

        {/* Separator line - classic 3D groove */}
        <div className="w-[1px] h-6 bg-[#808080] mx-1 border-r-white border-r"></div>

        {/* List of active application tabs */}
        <div className="flex items-center gap-1.5 h-full max-w-[50vw] sm:max-w-[65vw] overflow-x-auto overflow-y-hidden pr-2">
          {windows
            .filter((win) => win.isOpen)
            .map((win) => {
              const isActive = activeWindowId === win.id;
              return (
                <div
                  key={win.id}
                  onClick={() => onToggleMinimize(win.id)}
                  className={`flex items-center justify-between px-2 gap-1.5 h-[32px] text-left text-[11px] font-sans min-w-[120px] max-w-[200px] transition-all cursor-pointer select-none ${
                    isActive
                      ? "bg-[#dcdcdc] border-b-white border-r-white border-t-[#808080] border-l-[#808080] border font-bold"
                      : "bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border-2"
                  }`}
                >
                  <div className="flex items-center gap-1.5 truncate flex-1 min-w-0 pr-1">
                    <span className="text-sm shrink-0 select-none">{win.icon}</span>
                    <span className="truncate">{win.title}</span>
                  </div>

                  {/* Quick window control mini-buttons */}
                  <div className="flex items-center gap-0.5 shrink-0 select-none">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMinimize(win.id);
                      }}
                      className="win95-btn p-0 flex items-center justify-center w-3.5 h-3.5 text-black font-bold active:bg-gray-400 bg-gray-200 border border-gray-400 text-[8px]"
                      title="Minimize"
                    >
                      <Minus size={7} strokeWidth={4} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onMaximize(win.id);
                      }}
                      className="win95-btn p-0 flex items-center justify-center w-3.5 h-3.5 text-black font-bold active:bg-gray-400 bg-gray-200 border border-gray-400 text-[8px]"
                      title="Maximize"
                    >
                      <Square size={6} strokeWidth={4} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose(win.id);
                      }}
                      className="win95-btn p-0 flex items-center justify-center w-3.5 h-3.5 text-black font-bold hover:bg-red-500 hover:text-white active:bg-red-600 bg-gray-200 border border-gray-400 text-[8px]"
                      title="Close"
                    >
                      <X size={7} strokeWidth={4} />
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* System Tray (Clock, Sound, Connection Status) */}
      <div className="bg-[#c0c0c0] border-b-white border-r-white border-t-[#808080] border-l-[#808080] border h-[32px] px-3 flex items-center gap-2 select-none shrink-0 font-sans text-xs">
        <div className="hidden sm:flex items-center gap-2 text-gray-700">
          <Volume2 size={13} className="text-gray-600 hover:text-black cursor-pointer" title="Adjust Volume" />
          <Wifi size={13} className="text-green-700" title="Connected to Localhost Node" />
          <ShieldCheck size={13} className="text-blue-700" title="Firewall Shield Active" />
          <Battery size={13} className="text-gray-600" title="System Powered" />
        </div>
        
        {/* Tray separator */}
        <div className="hidden sm:block w-[1px] h-4 bg-[#808080] border-r-white border-r mx-1"></div>

        {/* Clock */}
        <span className="font-medium text-black select-none whitespace-nowrap text-[11px]">
          {timeStr || "12:00:00 PM"}
        </span>
      </div>
    </div>
  );
}
