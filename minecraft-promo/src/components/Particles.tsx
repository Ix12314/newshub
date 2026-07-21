import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, random } from "remotion";

type ParticleProps = {
  count?: number;
  colors?: string[];
  sizeRange?: [number, number];
  fallSpeed?: number;
  seed?: number;
  style?: React.CSSProperties;
};

/**
 * Floating pixel particles (like Minecraft experience orbs / sparkles).
 * Each particle drifts downward with a slight horizontal sway.
 */
export const Particles: React.FC<ParticleProps> = ({
  count = 30,
  colors = ["#7dfc00", "#fdd835", "#4eeee0", "#ffffff"],
  sizeRange = [4, 12],
  fallSpeed = 1,
  seed = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const particles = React.useMemo(() => {
    return new Array(count).fill(0).map((_, i) => {
      // Numeric seeds (Remotion's random() requires a number)
      const r = (n: number) => random(seed * 10000 + i * 100 + n);
      const startX = r(1) * width;
      const startY = r(2) * height;
      const size = sizeRange[0] + r(3) * (sizeRange[1] - sizeRange[0]);
      const swayAmp = 20 + r(4) * 60;
      const swayFreq = 0.5 + r(5) * 1.5;
      const color = colors[Math.floor(r(6) * colors.length)];
      const fall = (40 + r(7) * 80) * fallSpeed;
      const rotSpeed = (r(8) - 0.5) * 4;
      return { startX, startY, size, swayAmp, swayFreq, color, fall, rotSpeed };
    });
  }, [count, seed, width, height, sizeRange, colors, fallSpeed]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        ...style,
      }}
    >
      {particles.map((p, i) => {
        const t = frame / fps;
        const y = (p.startY + p.fall * t) % (height + 40);
        const x = p.startX + Math.sin(t * p.swayFreq + i) * p.swayAmp;
        const rot = (frame * p.rotSpeed) % 360;
        const opacity = interpolate(
          y,
          [0, 30, height - 30, height],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${x}px`,
              top: `${y}px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              transform: `rotate(${rot}deg)`,
              opacity,
              boxShadow: `0 0 ${p.size}px ${p.color}`,
              imageRendering: "pixelated",
            }}
          />
        );
      })}
    </div>
  );
};
