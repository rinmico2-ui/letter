import { Sparkles } from "lucide-react";
import { useMemo, type CSSProperties } from "react";

type Particle = {
  left: string;
  top: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  gold: boolean;
};

/** Deterministic pseudo-random particles — same on every render, no hydration concerns. */
function useParticles(): Particle[] {
  return useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const fract = (n: number) => n - Math.floor(n);
        return {
          left: `${fract(Math.sin(i * 12.9898) * 43758.5453) * 96 + 2}%`,
          top: `${fract(Math.sin(i * 78.233) * 12543.21) * 82 + 10}%`,
          size: 2 + (i % 4),
          duration: `${10 + (i % 5) * 3.5}s`,
          delay: `${-(i * 1.9)}s`,
          opacity: 0.18 + (i % 4) * 0.1,
          gold: i % 3 === 0,
        };
      }),
    [],
  );
}

const sparkleSpots = [
  { left: "12%", top: "22%", size: 13, delay: "0s" },
  { left: "84%", top: "30%", size: 11, delay: "1.4s" },
  { left: "76%", top: "74%", size: 14, delay: "2.2s" },
  { left: "18%", top: "78%", size: 10, delay: "0.8s" },
];

export default function Background() {
  const particles = useParticles();

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {/* soft ambient light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_38%,rgba(241,232,216,0.95),transparent_70%)]" />
      <div className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cream/70 blur-3xl" />
      <div className="absolute right-[-8rem] bottom-[-6rem] h-80 w-80 rounded-full bg-blush/35 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-[-6rem] h-72 w-72 rounded-full bg-cream/80 blur-3xl" />

      {/* faint paper grain over the whole scene */}
      <div className="paper-grain absolute inset-0 opacity-[0.05] mix-blend-multiply" />

      {/* gentle vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(87,68,59,0.07)_100%)]" />

      {/* drifting dust-of-light particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="particle absolute rounded-full"
          style={
            {
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              backgroundColor: p.gold ? "#C6AA7C" : "#C99B91",
              animationDuration: p.duration,
              animationDelay: p.delay,
              "--p-opacity": p.opacity,
            } as CSSProperties
          }
        />
      ))}

      {/* a few tiny sparkles */}
      {sparkleSpots.map((s, i) => (
        <Sparkles
          key={i}
          size={s.size}
          strokeWidth={1.5}
          className="soft-pulse absolute text-gold/50"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        />
      ))}
    </div>
  );
}
