import React from "react";

interface DesktopIconProps {
  id: string;
  title: string;
  icon: string;
  onClick: (id: string) => void;
  isSelected: boolean;
  key?: React.Key;
}

export default function DesktopIcon({ id, title, icon, onClick, isSelected }: DesktopIconProps) {
  return (
    <button
      onClick={() => onClick(id)}
      onDoubleClick={() => onClick(id)}
      className="flex flex-col items-center justify-center p-1 cursor-default text-center transition-all focus:outline-none w-24 h-24 select-none group"
    >
      {/* Icon graphics with classic button-like physical border from Design HTML */}
      <div
        className={`w-12 h-12 flex items-center justify-center text-2xl select-none transition-transform duration-75 ${
          isSelected
            ? "bg-[#dcdcdc] border-b-white border-r-white border-t-[#808080] border-l-[#808080] border-2"
            : "bg-gray-300 border-t-white border-l-white border-b-[#808080] border-r-[#808080] border-2 group-hover:bg-gray-200"
        }`}
      >
        {icon}
      </div>

      {/* Label Text from Design HTML */}
      <span
        className={`text-[11px] font-sans text-center leading-tight mt-1.5 px-1 py-0.5 max-w-full select-none ${
          isSelected
            ? "bg-[#000080] text-white border border-dashed border-gray-100 font-bold"
            : "text-white shadow-black drop-shadow-sm font-medium"
        }`}
      >
        {title}
      </span>
    </button>
  );
}
