import { useEffect } from "react";
import HeartRain from "@/components/HeartRain";
import ProposalCard from "@/components/ProposalCard";

const Index = () => {
  useEffect(() => {
    // Request fullscreen on first interaction
    const requestFullscreen = () => {
      document.documentElement.requestFullscreen?.().catch(() => {});
      document.removeEventListener("click", requestFullscreen);
    };
    document.addEventListener("click", requestFullscreen);
    return () => document.removeEventListener("click", requestFullscreen);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      {/* Ambient gradient overlay */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(350_80%_55%/0.08)_0%,_transparent_70%)] pointer-events-none z-0" />
      <HeartRain />
      <ProposalCard />
    </div>
  );
};

export default Index;
