import React, { useState } from "react";
import { History, Trash2, HelpCircle } from "lucide-react";

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [equation, setEquation] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [memory, setMemory] = useState<number>(0);

  const handleNum = (num: string) => {
    if (display === "0" || display === "Error") {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleDot = () => {
    if (display === "Error") return;
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOp = (op: string) => {
    if (display === "Error") return;
    setEquation(display + " " + op + " ");
    setDisplay("0");
  };

  const handleEqual = () => {
    if (display === "Error" || !equation) return;
    const fullExp = equation + display;
    try {
      // Safe mathematical evaluation
      // Replace safe multiplication and division
      const sanitized = fullExp.replace(/×/g, "*").replace(/÷/g, "/");
      // Use safe Function constructor for parsing standard mathematical inputs
      const result = new Function(`return (${sanitized})`)();
      
      const roundedResult = Number(Number(result).toFixed(8)).toString(); // avoid long decimal issues
      const finalEquationStr = `${fullExp} = ${roundedResult}`;
      
      setHistory((prev) => [finalEquationStr, ...prev.slice(0, 19)]); // store last 20 equations
      setDisplay(roundedResult);
      setEquation("");
    } catch (e) {
      setDisplay("Error");
      setEquation("");
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setEquation("");
  };

  const handleBackspace = () => {
    if (display === "Error" || display === "0") return;
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleMemory = (action: "MC" | "MR" | "MS" | "M+") => {
    const currentNum = parseFloat(display) || 0;
    switch (action) {
      case "MC":
        setMemory(0);
        break;
      case "MR":
        setDisplay(memory.toString());
        break;
      case "MS":
        setMemory(currentNum);
        break;
      case "M+":
        setMemory((prev) => prev + currentNum);
        break;
    }
  };

  const recallHistory = (historyItem: string) => {
    const parts = historyItem.split(" = ");
    if (parts.length === 2) {
      setDisplay(parts[1]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* Real Repository Branding Bar */}
      <div className="bg-blue-950 text-white px-3 py-1.5 flex items-center justify-between text-[11px] font-mono border-b border-white select-none">
        <div className="flex items-center gap-1.5 font-bold">
          <span>🧮</span>
          <span>Karan's Web Calculator</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/KaranGade24/webCalculator"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-yellow-300 font-bold"
          >
            <span>[GitHub Repo]</span>
          </a>
          <a
            href="https://karangade24.github.io/webCalculator/"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-green-300 font-bold"
          >
            <span>[Live Web]</span>
          </a>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 select-none">
      {/* Main calculator container */}
      <div className="flex-1 p-3 flex flex-col justify-between max-w-sm mx-auto">
        {/* Help label */}
        <div className="flex justify-between items-center text-xs text-gray-700 font-sans px-1 mb-1">
          <span className="font-semibold">Standard Calculator</span>
          <button 
            onClick={() => alert("Windows 95 Web Calculator by Karan Gade. Supports basic operations, memory variables, and interactive calculation history panel.")}
            className="hover:text-black cursor-pointer flex items-center gap-0.5"
          >
            <HelpCircle size={12} />
            <span>Help</span>
          </button>
        </div>

        {/* Display monitor screen */}
        <div className="win95-inset p-2 mb-3 bg-[#e2f1e2] min-h-[58px] flex flex-col items-end justify-center font-mono relative overflow-hidden">
          {/* Equation trace */}
          <div className="text-xs text-gray-600 truncate max-w-full h-4 pr-1">
            {equation}
          </div>
          {/* Main output */}
          <div className="text-2xl font-bold tracking-tight text-[#0f2a0f] truncate max-w-full pr-1">
            {display}
          </div>
          {/* Memory flag indicator */}
          {memory !== 0 && (
            <div className="absolute left-2 bottom-1 text-[9px] font-bold text-red-700 border border-red-400 px-0.5 bg-white">
              M
            </div>
          )}
        </div>

        {/* Keyboard and buttons */}
        <div className="grid grid-cols-5 gap-1.5 flex-1">
          {/* Memory buttons */}
          <button onClick={() => handleMemory("MC")} className="win95-btn font-bold text-red-800 text-[11px] h-9">MC</button>
          <button onClick={() => handleBackspace()} className="win95-btn text-red-800 font-bold col-span-2 text-xs">Back</button>
          <button onClick={() => handleClear()} className="win95-btn text-red-800 font-bold text-xs">CE</button>
          <button onClick={() => handleClear()} className="win95-btn text-red-800 font-bold text-xs">C</button>

          <button onClick={() => handleMemory("MR")} className="win95-btn font-bold text-red-800 text-[11px] h-9">MR</button>
          <button onClick={() => handleNum("7")} className="win95-btn font-bold text-blue-900 text-sm">7</button>
          <button onClick={() => handleNum("8")} className="win95-btn font-bold text-blue-900 text-sm">8</button>
          <button onClick={() => handleNum("9")} className="win95-btn font-bold text-blue-900 text-sm">9</button>
          <button onClick={() => handleOp("/")} className="win95-btn font-bold text-red-800 text-sm">÷</button>

          <button onClick={() => handleMemory("MS")} className="win95-btn font-bold text-red-800 text-[11px] h-9">MS</button>
          <button onClick={() => handleNum("4")} className="win95-btn font-bold text-blue-900 text-sm">4</button>
          <button onClick={() => handleNum("5")} className="win95-btn font-bold text-blue-900 text-sm">5</button>
          <button onClick={() => handleNum("6")} className="win95-btn font-bold text-blue-900 text-sm">6</button>
          <button onClick={() => handleOp("*")} className="win95-btn font-bold text-red-800 text-sm">×</button>

          <button onClick={() => handleMemory("M+")} className="win95-btn font-bold text-red-800 text-[11px] h-9">M+</button>
          <button onClick={() => handleNum("1")} className="win95-btn font-bold text-blue-900 text-sm">1</button>
          <button onClick={() => handleNum("2")} className="win95-btn font-bold text-blue-900 text-sm">2</button>
          <button onClick={() => handleNum("3")} className="win95-btn font-bold text-blue-900 text-sm">3</button>
          <button onClick={() => handleOp("-")} className="win95-btn font-bold text-red-800 text-sm">-</button>

          {/* Toggle History on Desktop / bottom */}
          <button 
            onClick={() => setShowHistory(!showHistory)} 
            className={`win95-btn text-xs font-bold ${showHistory ? "win95-btn-pressed bg-gray-300" : ""}`}
            title="Toggle Calculations History"
          >
            <History size={12} className="mx-auto" />
          </button>
          <button onClick={() => handleNum("0")} className="win95-btn font-bold text-blue-900 text-sm">0</button>
          <button onClick={() => handleDot()} className="win95-btn font-bold text-blue-900 text-sm">.</button>
          <button onClick={() => handleEqual()} className="win95-btn font-bold text-red-800 text-sm">=</button>
          <button onClick={() => handleOp("+")} className="win95-btn font-bold text-red-800 text-sm">+</button>
        </div>
      </div>

      {/* History side drawer panel */}
      {showHistory && (
        <div className="w-full md:w-52 border-t md:border-t-0 md:border-l-2 border-gray-400 p-2.5 bg-gray-200 flex flex-col h-44 md:h-full justify-between">
          <div className="flex items-center justify-between pb-1 border-b border-gray-300 mb-2">
            <span className="text-xs font-bold text-gray-700">Calculations History</span>
            <button 
              onClick={() => setHistory([])}
              disabled={history.length === 0}
              className="win95-btn p-1 flex items-center justify-center text-red-700"
              title="Clear History"
            >
              <Trash2 size={11} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto win95-inset p-1 bg-white mb-2 text-[11px] font-mono select-text">
            {history.length === 0 ? (
              <div className="text-gray-400 text-center py-4 italic select-none">No records</div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {history.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => recallHistory(item)}
                    className="text-right hover:bg-blue-800 hover:text-white px-1 py-0.5 rounded transition-all cursor-pointer block w-full text-black"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="text-[9px] text-gray-500 font-mono text-center">
            Click result to recall onto screen
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
