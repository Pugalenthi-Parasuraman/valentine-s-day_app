import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  type: "dot" | "heart";
}

const COLORS = [
  "hsl(350, 80%, 55%)",
  "hsl(40, 70%, 55%)",
  "hsl(330, 70%, 60%)",
  "hsl(20, 80%, 60%)",
  "hsl(350, 90%, 70%)",
  "hsl(45, 80%, 65%)",
];

const Fireworks = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const burst = () => {
      const cx = 20 + Math.random() * 60;
      const cy = 10 + Math.random() * 50;
      const newParticles: Particle[] = Array.from({ length: 12 }, (_, i) => ({
        id: Date.now() + i + Math.random(),
        x: cx + (Math.random() - 0.5) * 30,
        y: cy + (Math.random() - 0.5) * 30,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 4 + Math.random() * 6,
        type: Math.random() > 0.5 ? "heart" : "dot",
      }));

      setParticles((prev) => [...prev, ...newParticles]);
    };

    // Multiple bursts
    for (let i = 0; i < 5; i++) {
      setTimeout(burst, i * 400);
    }

    const interval = setInterval(burst, 1500);

    const cleanup = setInterval(() => {
      setParticles((prev) => (prev.length > 100 ? prev.slice(-50) : prev));
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(cleanup);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="firework-particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            backgroundColor: p.type === "dot" ? p.color : "transparent",
            width: p.size,
            height: p.size,
            fontSize: p.type === "heart" ? `${p.size * 3}px` : undefined,
          }}
        >
          {p.type === "heart" && "💖"}
        </div>
      ))}
      {/* Floating celebration hearts */}
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={`celeb-${i}`}
          className="celebration-heart"
          style={{
            left: `${10 + i * 11}%`,
            bottom: "10%",
            animationDelay: `${i * 0.3}s`,
          }}
        >
          {["💕", "💖", "✨", "💗", "🥂", "💝", "🎉", "❤️‍🔥"][i]}
        </span>
      ))}
    </div>
  );
};

export default Fireworks;
