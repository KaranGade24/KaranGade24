import React, { useState, useEffect } from "react";
import { AppWindow } from "./types";
import DesktopIcon from "./components/DesktopIcon";
import Window from "./components/Window";
import Taskbar from "./components/Taskbar";

// Import custom application views
import MyComputer from "./components/apps/MyComputer";
import InternetExplorer from "./components/apps/InternetExplorer";
import Notepad from "./components/apps/Notepad";
import PingPongGameApp from "./components/apps/PingPongGameApp";
import Calculator from "./components/apps/Calculator";
import ResumeApp from "./components/apps/ResumeApp";
import { PROJECTS_DATA } from "./data/projects";

// Import standard icons for UI alerts
import { HelpCircle, RefreshCcw, Power, ShieldAlert, MonitorUp, Heart } from "lucide-react";

export default function App() {
  const [selectedProjectIdInBrowser, setSelectedProjectIdInBrowser] = useState<string>("ai-chat-app");

  // Main state holding window properties
  const [windows, setWindows] = useState<AppWindow[]>([
    {
      id: "welcome",
      title: "System Welcome Wizard",
      icon: "💾",
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      zIndex: 10,
      width: 460,
      height: 380,
      x: 0,
      y: 0
    },
    {
      id: "bio",
      title: "My Computer",
      icon: "📁",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 620,
      height: 440,
      x: 40,
      y: 40
    },
    {
      id: "browser",
      title: "Internet Explorer - Portfolio",
      icon: "🌐",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 820,
      height: 520,
      x: 80,
      y: 60
    },
    {
      id: "pingpong",
      title: "Retro Ping Pong Game",
      icon: "🎮",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 650,
      height: 480,
      x: 160,
      y: 40
    },
    {
      id: "notepad",
      title: "Online Notepad",
      icon: "📝",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 600,
      height: 440,
      x: 200,
      y: 120
    },
    {
      id: "calculator",
      title: "Smart Web Calculator",
      icon: "🧮",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 320,
      height: 440,
      x: 260,
      y: 80
    },
    {
      id: "resume",
      title: "Karan_Gade_Resume.rtf",
      icon: "📝",
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      zIndex: 1,
      width: 650,
      height: 520,
      x: 140,
      y: 60
    }
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string | null>("welcome");
  const [selectedDesktopId, setSelectedDesktopId] = useState<string | null>(null);
  const [isCrtEnabled, setIsCrtEnabled] = useState(true);
  const [isShutDown, setIsShutDown] = useState(false);
  const [maxZIndex, setMaxZIndex] = useState(10);

  // Position welcome window dynamically based on viewport dimensions at launch
  useEffect(() => {
    const ww = window.innerWidth;
    const wh = window.innerHeight;
    setWindows((prev) =>
      prev.map((win) => {
        if (win.id === "welcome") {
          return {
            ...win,
            x: Math.max(10, Math.floor((ww - win.width) / 2)),
            y: Math.max(10, Math.floor((wh - win.height) / 2 - 20))
          };
        }
        return win;
      })
    );
  }, []);

  // Set active focus on a specific window and elevate its z-index
  const focusWindow = (id: string) => {
    setActiveWindowId(id);
    const nextZ = maxZIndex + 1;
    setMaxZIndex(nextZ);
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, zIndex: nextZ, isMinimized: false } : win))
    );
  };

  // Open an app (called from desktop shortcuts or taskbar/start menu)
  const openApp = (appId: string) => {
    const nextZ = maxZIndex + 1;
    setMaxZIndex(nextZ);

    const projectIds = [
      "dukaan-voice",
      "surveillance-client",
      "surveillance-admin",
      "ai-chat-app",
      "online-notepad",
      "volt-box",
      "grocery-management",
      "chat-flow",
      "ping-pong",
      "web-calculator",
      "smart-attendance"
    ];

    if (projectIds.includes(appId)) {
      if (appId === "online-notepad") {
        setWindows((prev) =>
          prev.map((win) =>
            win.id === "notepad"
              ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
              : win
          )
        );
        setActiveWindowId("notepad");
      } else if (appId === "ping-pong") {
        setWindows((prev) =>
          prev.map((win) =>
            win.id === "pingpong"
              ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
              : win
          )
        );
        setActiveWindowId("pingpong");
      } else if (appId === "web-calculator") {
        setWindows((prev) =>
          prev.map((win) =>
            win.id === "calculator"
              ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
              : win
          )
        );
        setActiveWindowId("calculator");
      } else {
        setSelectedProjectIdInBrowser(appId);
        setWindows((prev) =>
          prev.map((win) =>
            win.id === "browser"
              ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
              : win
          )
        );
        setActiveWindowId("browser");
      }
    } else {
      setWindows((prev) =>
        prev.map((win) =>
          win.id === appId
            ? { ...win, isOpen: true, isMinimized: false, zIndex: nextZ }
            : win
        )
      );
      setActiveWindowId(appId);
    }
  };

  const closeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, isOpen: false } : win))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, isMinimized: true } : win))
    );
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const toggleMinimize = (id: string) => {
    const win = windows.find((w) => w.id === id);
    if (!win) return;

    if (win.isMinimized || activeWindowId !== id) {
      // Restore or Focus
      focusWindow(id);
    } else {
      // Minimize
      minimizeWindow(id);
    }
  };

  const maximizeWindow = (id: string) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, isMaximized: !win.isMaximized } : win))
    );
    focusWindow(id);
  };

  const renderAppContent = (id: string) => {
    switch (id) {
      case "bio":
        return <MyComputer />;
      case "browser":
        return (
          <InternetExplorer
            selectedProjectId={selectedProjectIdInBrowser}
            onSelectProject={setSelectedProjectIdInBrowser}
          />
        );
      case "pingpong":
        return <PingPongGameApp />;
      case "notepad":
        return <Notepad />;
      case "calculator":
        return <Calculator />;
      case "resume":
        return <ResumeApp />;
      default:
        return null;
    }
  };

  const moveWindow = (id: string, nextX: number, nextY: number) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, x: nextX, y: nextY } : win))
    );
  };

  const handleDesktopClick = (e: React.MouseEvent) => {
    // Only deselect if clicked raw desktop canvas
    const target = e.target as HTMLElement;
    if (target.classList.contains("desktop-canvas")) {
      setSelectedDesktopId(null);
    }
  };

  const handleDesktopIconClick = (id: string) => {
    if (id === "github_shortcut") {
      window.open("https://github.com/KaranGade24", "_blank", "noopener,noreferrer");
      return;
    }
    if (id === "linkedin_shortcut") {
      window.open("https://www.linkedin.com/in/karan-gade-998087321/", "_blank", "noopener,noreferrer");
      return;
    }
    setSelectedDesktopId(id);
    openApp(id);
  };

  const handleSystemReboot = () => {
    setIsShutDown(false);
    openApp("welcome");
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col justify-between win95-desktop select-none relative">
      {isShutDown ? (
        /* Nostalgic vintage shutdown page */
        <div className="absolute inset-0 bg-black flex flex-col items-center justify-center text-center p-6 z-[9999999] select-none font-sans">
          <div className="max-w-md win95-outset bg-[#c0c0c0] p-6 text-black border-4 border-double">
            <div className="text-3xl mb-4 text-center select-none">💻</div>
            <h1 className="text-xl font-bold mb-3 font-serif italic text-blue-950">
              It is now safe to turn off your computer.
            </h1>
            <p className="text-xs text-gray-700 leading-normal mb-5">
              Thank you for exploring Karan Gade's personal development workstation. You can cut the power switch or reboot the virtual shell system below.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 select-none">
              <button
                onClick={handleSystemReboot}
                className="win95-btn w-full sm:w-auto font-bold text-xs flex items-center justify-center gap-1.5 px-6 py-2.5 bg-green-50 text-green-900 border-green-500"
              >
                <RefreshCcw size={13} />
                <span>Reboot Karan 95</span>
              </button>
              <button
                onClick={() => alert("To fully close, you can safely close this browser window or tab.")}
                className="win95-btn w-full sm:w-auto font-bold text-xs flex items-center justify-center gap-1.5 px-6 py-2.5 bg-gray-300"
              >
                <Power size={13} className="text-red-700" />
                <span>Disconnect Power</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Normal Desktop OS */
        <>
          {/* Main Desktop Grid */}
          <div
            onClick={handleDesktopClick}
            className="desktop-canvas flex-1 relative w-full h-full p-6 flex flex-col flex-wrap gap-8 items-start content-start justify-start select-none overflow-hidden bg-[#008080]"
          >
            {/* Desktop Shortcuts */}
            <DesktopIcon
              id="bio"
              title="My Computer"
              icon="📁"
              onClick={handleDesktopIconClick}
              isSelected={selectedDesktopId === "bio"}
            />
            <DesktopIcon
              id="browser"
              title="Internet Explorer"
              icon="🌐"
              onClick={handleDesktopIconClick}
              isSelected={selectedDesktopId === "browser"}
            />
            <DesktopIcon
              id="resume"
              title="Resume.rtf"
              icon="📄"
              onClick={handleDesktopIconClick}
              isSelected={selectedDesktopId === "resume"}
            />
            <DesktopIcon
              id="github_shortcut"
              title="My GitHub.lnk"
              icon="🐙"
              onClick={handleDesktopIconClick}
              isSelected={selectedDesktopId === "github_shortcut"}
            />
            <DesktopIcon
              id="linkedin_shortcut"
              title="My LinkedIn.lnk"
              icon="💼"
              onClick={handleDesktopIconClick}
              isSelected={selectedDesktopId === "linkedin_shortcut"}
            />

            {/* Dynamic Project Shortcuts */}
            {PROJECTS_DATA.map((proj) => {
              // Custom vintage icon selectors
              let icon = "⚙️";
              if (proj.id === "dukaan-voice") {
                icon = "🛍️";
              } else if (proj.id === "surveillance-client" || proj.id === "surveillance-admin") {
                icon = "📹";
              } else if (proj.id === "ai-chat-app") {
                icon = "🤖";
              } else if (proj.id === "online-notepad") {
                icon = "📝";
              } else if (proj.id === "volt-box") {
                icon = "☁️";
              } else if (proj.id === "grocery-management") {
                icon = "🛒";
              } else if (proj.id === "chat-flow") {
                icon = "💬";
              } else if (proj.id === "ping-pong") {
                icon = "🎮";
              } else if (proj.id === "web-calculator") {
                icon = "🧮";
              } else if (proj.id === "smart-attendance") {
                icon = "👤";
              }

              return (
                <DesktopIcon
                  key={proj.id}
                  id={proj.id}
                  title={proj.name}
                  icon={icon}
                  onClick={handleDesktopIconClick}
                  isSelected={selectedDesktopId === proj.id}
                />
              );
            })}

            {/* Floating Welcome Window */}
            {windows.find((w) => w.id === "welcome")?.isOpen && (
              <Window
                id="welcome"
                title="System Welcome Wizard"
                icon="💾"
                isOpen={windows.find((w) => w.id === "welcome")!.isOpen}
                isMinimized={windows.find((w) => w.id === "welcome")!.isMinimized}
                isMaximized={windows.find((w) => w.id === "welcome")!.isMaximized}
                zIndex={windows.find((w) => w.id === "welcome")!.zIndex}
                width={windows.find((w) => w.id === "welcome")!.width}
                height={windows.find((w) => w.id === "welcome")!.height}
                x={windows.find((w) => w.id === "welcome")!.x}
                y={windows.find((w) => w.id === "welcome")!.y}
                activeWindowId={activeWindowId}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onMaximize={maximizeWindow}
                onFocus={focusWindow}
                onMove={moveWindow}
              >
                <div className="flex flex-col h-full bg-[#c0c0c0] text-black font-sans p-3.5 justify-between">
                  <div>
                    {/* Welcome banner header */}
                    <div className="flex items-center gap-3.5 mb-3 select-none pb-2 border-b border-gray-300">
                      <span className="text-3xl select-none">💾</span>
                      <div>
                        <h2 className="font-bold text-sm text-blue-950">KARAN GADE WORKSTATION</h2>
                        <p className="text-[10px] text-gray-600">Personal Retro Environment v95.6.22</p>
                      </div>
                    </div>

                    <div className="bg-white border-2 border-t-gray-600 border-l-gray-600 border-b-white border-r-white p-3 min-h-[140px] text-xs leading-relaxed select-text space-y-2 mb-3">
                      <p className="font-bold text-blue-950">
                        Welcome to my interactive Windows 95 personal portfolio!
                      </p>
                      <p className="text-gray-700">
                        I am Karan Gade, a Full Stack MERN Developer. I designed this retro environment to showcase my projects, skills, and background in a tactile, fun, and nostalgic format.
                      </p>
                      <p className="text-gray-700 font-semibold flex items-center gap-1 select-none">
                        <span>💡 Quick Tips:</span>
                        <span className="text-gray-500 font-normal">Double-click or single-click desktop icons to run apps, resize window borders, play retro games, or view my resume!</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="text-[10px] text-gray-500 font-mono flex items-center gap-0.5 select-none">
                      <Heart size={10} className="text-red-600 fill-red-600" />
                      <span>Built with React + Tailwind</span>
                    </div>

                    <div className="flex items-center gap-1.5 select-none">
                      <button
                        onClick={() => openApp("browser")}
                        className="win95-btn font-bold text-xs px-4 py-1.5 bg-blue-50 text-blue-950 border-blue-400"
                      >
                        Explore Projects
                      </button>
                      <button
                        onClick={() => closeWindow("welcome")}
                        className="win95-btn text-xs px-4 py-1.5"
                      >
                        Enter Desktop
                      </button>
                    </div>
                  </div>
                </div>
              </Window>
            )}

            {/* Render app windows dynamically */}
            {windows
              .filter((win) => win.id !== "welcome")
              .map((win) => (
                <Window
                  key={win.id}
                  id={win.id}
                  title={win.title}
                  icon={win.icon}
                  isOpen={win.isOpen}
                  isMinimized={win.isMinimized}
                  isMaximized={win.isMaximized}
                  zIndex={win.zIndex}
                  width={win.width}
                  height={win.height}
                  x={win.x}
                  y={win.y}
                  activeWindowId={activeWindowId}
                  onClose={closeWindow}
                  onMinimize={minimizeWindow}
                  onMaximize={maximizeWindow}
                  onFocus={focusWindow}
                  onMove={moveWindow}
                >
                  {renderAppContent(win.id)}
                </Window>
              ))}
          </div>

          {/* Taskbar */}
          <Taskbar
            windows={windows}
            activeWindowId={activeWindowId}
            onOpenApp={openApp}
            onToggleMinimize={toggleMinimize}
            onMinimize={minimizeWindow}
            onMaximize={maximizeWindow}
            onClose={closeWindow}
            onShutdown={() => setIsShutDown(true)}
          />
        </>
      )}
    </div>
  );
}
