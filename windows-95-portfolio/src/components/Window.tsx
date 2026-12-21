import React, { useRef, useState, useEffect } from "react";
import { Minus, Square, X } from "lucide-react";

interface WindowProps {
  key?: React.Key;
  id: string;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  width: number;
  height: number;
  x: number;
  y: number;
  activeWindowId: string | null;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onFocus: (id: string) => void;
  onMove: (id: string, x: number, y: number) => void;
  children: React.ReactNode;
}

export default function Window({
  id,
  title,
  icon,
  isOpen,
  isMinimized,
  isMaximized,
  zIndex,
  width,
  height,
  x,
  y,
  activeWindowId,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onMove,
  children
}: WindowProps) {
  const windowRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x, y });

  const isActive = activeWindowId === id;

  useEffect(() => {
    setPosition({ x, y });
  }, [x, y]);

  // Drag handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMaximized) return; // cannot drag maximized windows
    onFocus(id);
    
    // Only drag via titlebar, ignore button clicks
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;

    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
    e.preventDefault();
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.x;
    const newY = e.clientY - dragStart.y;
    
    // Boundary check (keep partially on screen)
    const boundedX = Math.max(-width + 50, Math.min(window.innerWidth - 50, newX));
    const boundedY = Math.max(0, Math.min(window.innerHeight - 80, newY));

    setPosition({ x: boundedX, y: boundedY });
    onMove(id, boundedX, boundedY);
  };

  const handlePointerUp = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
    }
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [isDragging, dragStart, width, height]);

  // Titlebar double click to toggle maximize
  const handleTitleDoubleClick = () => {
    onMaximize(id);
  };

  if (!isOpen || isMinimized) return null;

  return (
    <div
      ref={windowRef}
      onClick={() => onFocus(id)}
      style={{
        zIndex,
        width: isMaximized ? "100vw" : `${width}px`,
        height: isMaximized ? "calc(100vh - 40px)" : `${height}px`,
        left: isMaximized ? 0 : `${position.x}px`,
        top: isMaximized ? 0 : `${position.y}px`,
        position: "absolute"
      }}
      className={`bg-[#c0c0c0] border-t-white border-l-white border-b-black border-r-black border-2 flex flex-col overflow-hidden shadow-xl transition-all duration-75 select-none ${id === "resume" ? "resume-print-window" : ""} ${
        isActive ? "" : "opacity-95"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handlePointerDown}
        onDoubleClick={handleTitleDoubleClick}
        className={`resume-window-chrome flex items-center justify-between p-1 select-none cursor-default ${
          isActive
            ? "bg-[#000080] text-white" /* Active Dark Blue */
            : "bg-[#808080] text-gray-300" /* Inactive Dark Gray */
        }`}
      >
        {/* Title / Icon text */}
        <div className="flex items-center gap-1.5 pl-1 font-sans text-xs font-bold leading-none truncate pr-4">
          <span className="text-sm shrink-0 select-none">{icon}</span>
          <span className="truncate">{title}</span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-0.5 shrink-0 select-none">
          <button
            onClick={() => onMinimize(id)}
            className="win95-btn p-0.5 w-4 h-4 flex items-center justify-center text-black font-bold active:bg-gray-400"
            title="Minimize"
          >
            <Minus size={11} strokeWidth={3} className="text-black" />
          </button>
          <button
            onClick={() => onMaximize(id)}
            className="win95-btn p-0.5 w-4 h-4 flex items-center justify-center text-black font-bold active:bg-gray-400"
            title="Maximize"
          >
            <Square size={9} strokeWidth={3} className="text-black" />
          </button>
          <button
            onClick={() => onClose(id)}
            className="win95-btn p-0.5 w-4 h-4 flex items-center justify-center text-red-800 font-bold active:bg-red-400 ml-0.5"
            title="Close"
          >
            <X size={11} strokeWidth={3} className="text-black" />
          </button>
        </div>
      </div>

      {/* Classic Menu Bar */}
      <div className="resume-window-chrome flex gap-4 px-2 py-0.5 text-xs border-b-[#808080] border-b bg-[#c0c0c0] text-black select-none font-sans">
        <span className="px-1 hover:bg-[#000080] hover:text-white cursor-pointer">File</span>
        <span className="px-1 hover:bg-[#000080] hover:text-white cursor-pointer">Edit</span>
        <span className="px-1 hover:bg-[#000080] hover:text-white cursor-pointer">View</span>
        <span className="px-1 hover:bg-[#000080] hover:text-white cursor-pointer">Help</span>
      </div>

      {/* Outer wrapper and children workspace scroll area */}
      <div className={`flex-1 overflow-hidden relative bg-[#c0c0c0] p-1 select-text ${id === "resume" ? "resume-window-body" : ""}`}>
        <div className="win95-inset h-full bg-[#c0c0c0] overflow-hidden flex flex-col select-text">
          {children}
        </div>
      </div>
    </div>
  );
}
