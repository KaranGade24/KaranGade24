import React, { useRef, useEffect, useState } from "react";
import { Play, RotateCcw, Volume2, VolumeX, ShieldAlert } from "lucide-react";

export default function PingPongGameApp() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [scores, setScores] = useState({ player: 0, ai: 0 });
  const [winner, setWinner] = useState<string | null>(null);

  // Sound generator
  const playSound = (freq: number, duration: number, type: OscillatorType = "sine") => {
    if (isMuted) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.value = freq;
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Ignore audio failure (e.g. browser security blocks audio until interaction)
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    
    // Game dimensions
    const width = 600;
    const height = 350;
    canvas.width = width;
    canvas.height = height;

    // Paddles
    const paddleWidth = 10;
    const paddleHeight = 60;
    let playerY = height / 2 - paddleHeight / 2;
    let aiY = height / 2 - paddleHeight / 2;
    const paddleSpeed = 6;

    // Ball
    let ballX = width / 2;
    let ballY = height / 2;
    let ballRadius = 6;
    let ballSpeedX = 4;
    let ballSpeedY = 2;
    const maxBallSpeed = 10;

    // Key states
    const keys: { [key: string]: boolean } = {};

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      // Prevent browser scroll with arrows
      if (["ArrowUp", "ArrowDown", "w", "s", "W", "S"].includes(e.key)) {
        e.preventDefault();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // AI logic (smooth movement toward ball)
    const updateAI = () => {
      const targetY = ballY - paddleHeight / 2;
      const diffY = targetY - aiY;
      if (Math.abs(diffY) > 4) {
        if (diffY > 0) {
          aiY += Math.min(paddleSpeed - 1.5, diffY);
        } else {
          aiY -= Math.min(paddleSpeed - 1.5, -diffY);
        }
      }
      // Keep inside bounds
      aiY = Math.max(5, Math.min(height - paddleHeight - 5, aiY));
    };

    // Main game loop
    const render = () => {
      // Clear canvas with retro grid look
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Draw middle net dashed line
      ctx.strokeStyle = "#808080";
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw static board details
      ctx.fillStyle = "#3a3a3a";
      ctx.font = "12px 'Press Start 2P', monospace";
      ctx.fillText("PLAYER", width / 4 - 30, 30);
      ctx.fillText("SYS.AI", (3 * width) / 4 - 30, 30);

      // Update positions if playing
      if (isPlaying && !winner) {
        // Player input (W/S or ArrowUp/ArrowDown)
        if (keys["ArrowUp"] || keys["w"] || keys["W"]) {
          playerY -= paddleSpeed;
        }
        if (keys["ArrowDown"] || keys["s"] || keys["S"]) {
          playerY += paddleSpeed;
        }

        // Constraints
        playerY = Math.max(5, Math.min(height - paddleHeight - 5, playerY));

        // AI update
        updateAI();

        // Move ball
        ballX += ballSpeedX;
        ballY += ballSpeedY;

        // Bounce top/bottom walls
        if (ballY - ballRadius <= 0) {
          ballY = ballRadius + 1;
          ballSpeedY = -ballSpeedY;
          playSound(250, 0.08);
        } else if (ballY + ballRadius >= height) {
          ballY = height - ballRadius - 1;
          ballSpeedY = -ballSpeedY;
          playSound(250, 0.08);
        }

        // Paddle collisions
        // Player paddle
        if (ballSpeedX < 0 && ballX - ballRadius <= 25 && ballX + ballRadius >= 15) {
          if (ballY >= playerY && ballY <= playerY + paddleHeight) {
            ballSpeedX = -ballSpeedX;
            // Angle dependent on hit point
            const hitPoint = (ballY - (playerY + paddleHeight / 2)) / (paddleHeight / 2);
            ballSpeedY = hitPoint * 4;
            // Speed increment
            if (Math.abs(ballSpeedX) < maxBallSpeed) {
              ballSpeedX *= 1.1;
            }
            ballX = 26 + ballRadius; // push out
            playSound(400, 0.1, "triangle");
          }
        }

        // AI paddle
        if (ballSpeedX > 0 && ballX + ballRadius >= width - 25 && ballX - ballRadius <= width - 15) {
          if (ballY >= aiY && ballY <= aiY + paddleHeight) {
            ballSpeedX = -ballSpeedX;
            const hitPoint = (ballY - (aiY + paddleHeight / 2)) / (paddleHeight / 2);
            ballSpeedY = hitPoint * 4;
            if (Math.abs(ballSpeedX) < maxBallSpeed) {
              ballSpeedX *= 1.1;
            }
            ballX = width - 26 - ballRadius; // push out
            playSound(380, 0.1, "triangle");
          }
        }

        // Scoring
        if (ballX < 0) {
          // AI scored
          setScores((prev) => {
            const next = { ...prev, ai: prev.ai + 1 };
            if (next.ai >= 5) {
              setWinner("SYS.AI");
              playSound(120, 0.5, "sawtooth");
            } else {
              playSound(150, 0.2, "sawtooth");
            }
            return next;
          });
          // Reset ball
          ballX = width / 2;
          ballY = height / 2;
          ballSpeedX = 4;
          ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 2);
        } else if (ballX > width) {
          // Player scored
          setScores((prev) => {
            const next = { ...prev, player: prev.player + 1 };
            if (next.player >= 5) {
              setWinner("PLAYER");
              playSound(520, 0.5, "sine");
            } else {
              playSound(480, 0.2, "sine");
            }
            return next;
          });
          // Reset ball
          ballX = width / 2;
          ballY = height / 2;
          ballSpeedX = -4;
          ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 2);
        }
      }

      // Draw Paddles
      ctx.fillStyle = "#ffffff";
      // Player paddle
      ctx.fillRect(15, playerY, paddleWidth, paddleHeight);
      // AI paddle
      ctx.fillRect(width - 25, aiY, paddleWidth, paddleHeight);

      // Draw Ball
      ctx.fillRect(ballX - ballRadius, ballY - ballRadius, ballRadius * 2, ballRadius * 2);

      // Scores display
      ctx.font = "24px 'Press Start 2P', cursive";
      ctx.fillText(scores.player.toString(), width / 4 - 12, 70);
      ctx.fillText(scores.ai.toString(), (3 * width) / 4 - 12, 70);

      // Game Over Overlay
      if (winner) {
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = "#ff0000";
        ctx.font = "20px 'Press Start 2P', cursive";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", width / 2, height / 2 - 20);
        ctx.fillStyle = "#ffffff";
        ctx.font = "14px 'Press Start 2P', cursive";
        ctx.fillText(
          winner === "PLAYER" ? "YOU WON! AMAZING RETRO REFLEXES!" : "AI SYSTEM WINS!",
          width / 2,
          height / 2 + 15
        );
        ctx.fillStyle = "#808080";
        ctx.font = "10px 'Press Start 2P', cursive";
        ctx.fillText("CLICK RESET TO REPLAY", width / 2, height / 2 + 50);
        ctx.textAlign = "left"; // reset alignment
      }

      // Draw instructions if paused
      if (!isPlaying && !winner) {
        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = "#ffff00";
        ctx.font = "12px 'Press Start 2P', cursive";
        ctx.textAlign = "center";
        ctx.fillText("GAME PAUSED", width / 2, height / 2 - 30);
        ctx.fillStyle = "#ffffff";
        ctx.font = "10px 'Press Start 2P', cursive";
        ctx.fillText("KEYS: [W / S] or [UP / DOWN] arrow keys", width / 2, height / 2 + 10);
        ctx.fillText("FIRST TO 5 POINTS WINS!", width / 2, height / 2 + 35);
        ctx.fillStyle = "#00ff00";
        ctx.fillText("CLICK PLAY TO START", width / 2, height / 2 + 70);
        ctx.textAlign = "left";
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, winner, scores, isMuted]);

  const handleReset = () => {
    setScores({ player: 0, ai: 0 });
    setWinner(null);
    setIsPlaying(true);
    playSound(300, 0.15);
  };

  return (
    <div ref={containerRef} className="flex flex-col h-full bg-[#c0c0c0] text-black">
      {/* Real Repository Branding Bar */}
      <div className="bg-blue-950 text-white px-3 py-1.5 flex items-center justify-between text-[11px] font-mono border-b border-white select-none">
        <div className="flex items-center gap-1.5 font-bold">
          <span>🎮</span>
          <span>Karan's Retro Ping Pong Game</span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/KaranGade24/PingPongGame"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-yellow-300 font-bold"
          >
            <span>[GitHub Repo]</span>
          </a>
          <a
            href="https://karangade24.github.io/PingPongGame/"
            target="_blank"
            rel="noreferrer"
            className="hover:underline flex items-center gap-1 text-green-300 font-bold"
          >
            <span>[Live Web]</span>
          </a>
        </div>
      </div>

      {/* Game controls header */}
      <div className="flex items-center justify-between p-2 border-b border-gray-400 bg-gray-300">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={!!winner}
            className={`win95-btn flex items-center gap-1 px-3 py-1 ${isPlaying ? "bg-gray-400 text-gray-800" : ""}`}
          >
            <Play size={12} className={isPlaying ? "text-green-800 animate-pulse" : "text-black"} />
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>

          <button
            onClick={handleReset}
            className="win95-btn flex items-center gap-1 px-3 py-1"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>

        {/* Audio controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center text-[11px] font-bold text-gray-700 bg-gray-200 border border-gray-400 px-1.5 py-0.5 select-none">
            <ShieldAlert size={11} className="mr-1 text-red-600" />
            <span>FIRST TO 5</span>
          </div>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="win95-btn p-1.5"
            title={isMuted ? "Unmute" : "Mute Sound"}
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
          </button>
        </div>
      </div>

      {/* Canvas container */}
      <div className="flex-1 flex items-center justify-center bg-black p-3 select-none relative overflow-hidden">
        <canvas
          ref={canvasRef}
          className="max-w-full max-h-full border-4 border-[#808080] shadow-md aspect-[600/350]"
        />
        <div className="absolute bottom-1 right-2 text-[10px] text-gray-500 font-mono tracking-wider pointer-events-none">
          PORTED BY KARAN GADE | RETRO STACK
        </div>
      </div>
    </div>
  );
}
