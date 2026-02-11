import { useEffect, useState } from "react";

interface Heart {
  id: number;
  left: number;
  duration: number;
  delay: number;
  size: number;
}

const HeartRain = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const initialHearts: Heart[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 5,
      size: 0.8 + Math.random() * 1.2,
    }));
    setHearts(initialHearts);

    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          left: Math.random() * 100,
          duration: 4 + Math.random() * 6,
          delay: 0,
          size: 0.8 + Math.random() * 1.2,
        },
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Cleanup old hearts
  useEffect(() => {
    const cleanup = setInterval(() => {
      setHearts((prev) => (prev.length > 60 ? prev.slice(-40) : prev));
    }, 5000);
    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart-particle"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}rem`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
};

export default HeartRain;
