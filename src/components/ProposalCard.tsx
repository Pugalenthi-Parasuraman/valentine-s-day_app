import { useState, useRef, useCallback, useEffect } from "react";
import Fireworks from "./Fireworks";

const SAFE_RADIUS = 250; // Increased detection radius
const MAX_SPEED = 0.03; // Even faster escape
const VIEWPORT_PADDING = 20; // padding from viewport edges
const YES_BUTTON_SAFE_ZONE = 300; // Keep away from Yes button

const ProposalCard = () => {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [transitionSpeed, setTransitionSpeed] = useState(0.2);
  const noRef = useRef<HTMLButtonElement>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const lastMoveTime = useRef(0);

  const repositionNo = useCallback((speed = 0.2) => {
    // Use viewport dimensions instead of container
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const btnW = 120;
    const btnH = 50;

    let x, y;
    let attempts = 0;
    const maxAttempts = 50;

    do {
      // Position randomly within viewport with padding
      x =
        VIEWPORT_PADDING +
        Math.random() * (viewportWidth - btnW - VIEWPORT_PADDING * 2);
      y =
        VIEWPORT_PADDING +
        Math.random() * (viewportHeight - btnH - VIEWPORT_PADDING * 2);

      // Check if position is safe from Yes button
      if (yesRef.current) {
        const yesRect = yesRef.current.getBoundingClientRect();
        const yesCenterX = yesRect.left + yesRect.width / 2;
        const yesCenterY = yesRect.top + yesRect.height / 2;
        const noCenterX = x + btnW / 2;
        const noCenterY = y + btnH / 2;
        const distFromYes = Math.hypot(
          noCenterX - yesCenterX,
          noCenterY - yesCenterY,
        );

        if (distFromYes > YES_BUTTON_SAFE_ZONE) {
          break; // Position is safe
        }
      } else {
        break; // No Yes button ref, just use the position
      }

      attempts++;
    } while (attempts < maxAttempts);

    setTransitionSpeed(speed);
    setNoPos({ x, y });
  }, []);

  useEffect(() => {
    const handleMove = (clientX: number, clientY: number) => {
      if (!noRef.current || !containerRef.current || accepted) return;

      // Throttle to 16ms (~60fps)
      const now = Date.now();
      if (now - lastMoveTime.current < 16) return;
      lastMoveTime.current = now;

      const btn = noRef.current.getBoundingClientRect();
      const btnCenterX = btn.left + btn.width / 2;
      const btnCenterY = btn.top + btn.height / 2;
      const dist = Math.hypot(clientX - btnCenterX, clientY - btnCenterY);

      if (dist < SAFE_RADIUS) {
        // Dynamic speed: closer = faster escape
        const closeness = 1 - dist / SAFE_RADIUS;
        const speed = Math.max(MAX_SPEED, 0.15 - closeness * 0.12);
        repositionNo(speed);
      }
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchstart", onTouchStart);
    window.addEventListener("touchmove", onTouchMove);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [repositionNo, accepted]);

  const handleYes = () => {
    setAccepted(true);
    // Play the proposal song
    const audio = new Audio("/music/ennalum_nethandi.mp3");
    audio.loop = true;
    audio.play().catch(() => {});
    audioRef.current = audio as any;
    // Exit fullscreen if active
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  };

  if (accepted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background z-40">
        <Fireworks />
        <div className="text-center z-50 animate-fade-in-up flex flex-col items-center">
          {/* Animated Heart Shape with K N text */}
          <div className="relative mb-6 w-64 h-64 md:w-80 md:h-80">
            {/* Heart SVG with flare animation */}
            <svg
              viewBox="-50 0 300 200"
              className="w-full h-full drop-shadow-[0_0_50px_hsl(350_80%_55%/0.8)]"
            >
              {/* Animated gradient for flare effect */}
              <defs>
                <linearGradient
                  id="heartGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    style={{ stopColor: "hsl(350, 80%, 55%)", stopOpacity: 1 }}
                  >
                    <animate
                      attributeName="stop-color"
                      values="hsl(350, 80%, 55%); hsl(350, 90%, 65%); hsl(350, 80%, 55%)"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="50%"
                    style={{ stopColor: "hsl(350, 85%, 60%)", stopOpacity: 1 }}
                  >
                    <animate
                      attributeName="stop-color"
                      values="hsl(350, 85%, 60%); hsl(350, 95%, 70%); hsl(350, 85%, 60%)"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "hsl(350, 80%, 55%)", stopOpacity: 1 }}
                  >
                    <animate
                      attributeName="stop-color"
                      values="hsl(350, 80%, 55%); hsl(350, 90%, 65%); hsl(350, 80%, 55%)"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </stop>
                </linearGradient>

                {/* Flare/shine effect */}
                {/* <radialGradient id="heartFlare">
                  <stop
                    offset="0%"
                    style={{
                      stopColor: "hsl(350, 100%, 75%)",
                      stopOpacity: 0.8,
                    }}
                  >
                    <animate
                      attributeName="stop-opacity"
                      values="0.8; 1; 0.8"
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </stop>
                  <stop
                    offset="100%"
                    style={{ stopColor: "hsl(350, 80%, 55%)", stopOpacity: 1 }}
                  />
                </radialGradient> */}
              </defs>

              {/* Main heart path */}
              <path
                d="M50,85 C50,85 20,65 20,45 C20,30 30,20 40,20 C45,20 50,25 50,25 C50,25 55,20 60,20 C70,20 80,30 80,45 C80,65 50,85 50,85 Z"
                fill="url(#heartGradient)"
                stroke="hsl(350, 100%, 70%)"
                strokeWidth="1"
                className="animate-pulse"
                transform="scale(2) translate(-50 -50)"
              >
                {/* Heartbeat animation */}
                {/* Heartbeat animation - 2x Bigger */}
                <animate
                  attributeName="d"
                  values="M100,170 C100,170 40,130 40,90 C40,60 60,40 80,40 C90,40 100,50 100,50 C100,50 110,40 120,40 C140,40 160,60 160,90 C160,130 100,170 100,170 Z;
                          M100,174 C100,174 36,128 36,86 C36,56 56,36 76,36 C86,36 100,46 100,46 C100,46 114,36 124,36 C144,36 164,56 164,86 C164,128 100,174 100,174 Z;
                          M100,170 C100,170 40,130 40,90 C40,60 60,40 80,40 C90,40 100,50 100,50 C100,50 110,40 120,40 C140,40 160,60 160,90 C160,130 100,170 100,170 Z"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </path>

              {/* Flare overlay */}
              <circle
                cx="35"
                cy="35"
                r="15"
                fill="url(#heartFlare)"
                opacity="0.4"
              >
                <animate
                  attributeName="opacity"
                  values="0.4; 0.7; 0.4"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* K N text inside heart */}

              <text
                x="100"
                y="70"
                fontSize="35"
                fontWeight="bold"
                textAnchor="middle"
                fill="white"
                className="font-display"
                style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
              >
                Raj Kannan
              </text>

              <text
                x="100"
                y="125"
                fontSize="30"
                fontWeight="bold"
                textAnchor="middle"
                fill="white"
                className="font-display"
                style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
              >
                Suga Dhardhini
              </text>
            </svg>
          </div>

          <p className="text-6xl md:text-8xl font-display text-primary mb-6">
            She said Yes!
          </p>
          <p className="text-2xl md:text-3xl font-body text-secondary italic">
            Forever & Always
          </p>
          <div className="mt-8 text-5xl animate-bounce">💖</div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-4 z-10"
    >
      {/* Proposal Text */}
      <div className="text-center max-w-2xl">
        <p className="text-lg md:text-xl text-secondary font-body tracking-widest uppercase animate-fade-in-up mb-4">
          A Question for You
        </p>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-primary animate-fade-in-up-delay-1 leading-tight">
          Will You Be My Valentine?
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground font-body italic mt-6 animate-fade-in-up-delay-2">
          Every moment with you feels like a beautiful dream I never want to
          wake up from...
        </p>
      </div>

      {/* Buttons */}
      <div className="mt-12 flex items-center gap-8 animate-fade-in-up-delay-3">
        <button
          ref={yesRef}
          onClick={handleYes}
          className="px-10 py-4 text-2xl font-display bg-primary text-primary-foreground rounded-full animate-pulse-glow transition-transform hover:scale-110 active:scale-95 z-10"
        >
          Yes! 💕
        </button>

        <button
          ref={noRef}
          onMouseEnter={() => repositionNo(0.1)}
          onTouchStart={(e) => {
            e.preventDefault();
            repositionNo(0.1);
          }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            repositionNo(0.05);
          }}
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            repositionNo(0.05);
          }}
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            repositionNo(0.05);
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            repositionNo(0.1);
          }}
          className="px-8 py-3 text-lg font-body bg-muted text-muted-foreground rounded-full select-none cursor-pointer z-[100]"
          style={
            noPos
              ? {
                  position: "fixed" as const,
                  left: noPos.x,
                  top: noPos.y,
                  transition: `all ${transitionSpeed}s ease`,
                  pointerEvents: "auto" as const,
                }
              : {
                  position: "relative" as const,
                }
          }
        >
          No
        </button>
      </div>

      {/* Subtle hint */}
      <p className="mt-8 text-sm text-muted-foreground/60 font-body animate-fade-in-up-delay-3">
        (The "No" button is a little shy... 😉)
      </p>
    </div>
  );
};

export default ProposalCard;
