import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { MC_COLORS, shade } from "../theme";
import { PixelText } from "../components/PixelText";
import { VoxelFloor } from "../components/VoxelFloor";
import { Particles } from "../components/Particles";

/**
 * Scene 2 — World Reveal
 * A pixel landscape pans across the screen; headline text "EXPLORE INFINITE WORLDS"
 * slides in from the left. Sun/moon arc across the sky.
 */
export const WorldRevealScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Floor panning
  const panX = interpolate(frame, [0, 120], [0, -400], {
    extrapolateRight: "clamp",
    easing: Easing.linear,
  });

  // Headline slide-in
  const headlineSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
    durationInFrames: 30,
  });
  const headlineX = interpolate(headlineSpring, [0, 1], [-600, 0]);
  const headlineOpacity = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp" });

  // Sun arc
  const sunT = interpolate(frame, [0, 120], [0, 1], { extrapolateRight: "clamp" });
  const sunX = interpolate(sunT, [0, 1], [200, width - 200]);
  const sunY = interpolate(sunT, [0, 0.5, 1], [height - 100, 120, height - 100]);

  // Pixel trees (parallax)
  const trees = [
    { x: 200, h: 160 },
    { x: 700, h: 200 },
    { x: 1300, h: 140 },
    { x: 1800, h: 180 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${MC_COLORS.skyDay} 0%, #a3d3ff 70%, #d8efff 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Sun */}
      <div
        style={{
          position: "absolute",
          left: sunX,
          top: sunY,
          width: "90px",
          height: "90px",
          background: MC_COLORS.goldText,
          boxShadow: `0 0 0 8px ${shade(MC_COLORS.goldText, 0.8)}, 0 0 80px ${MC_COLORS.goldText}`,
          imageRendering: "pixelated",
        }}
      />

      {/* Pixel trees (parallax) */}
      {trees.map((t, i) => {
        const treeX = t.x + panX * 0.3;
        const treeOpacity = interpolate(
          treeX,
          [-200, 0, width, width + 200],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: treeX,
              bottom: 240,
              opacity: treeOpacity,
            }}
          >
            {/* Leaves */}
            <div
              style={{
                width: "120px",
                height: t.h,
                background: MC_COLORS.grassDark,
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(0,0,0,0.2) 0px, rgba(0,0,0,0.2) 4px, transparent 4px, transparent 12px), repeating-linear-gradient(90deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 4px, transparent 4px, transparent 12px)",
                boxShadow: "inset 0 0 0 4px rgba(0,0,0,0.3)",
              }}
            />
            {/* Trunk */}
            <div
              style={{
                width: "32px",
                height: "60px",
                margin: "0 auto",
                background: MC_COLORS.dirtDark,
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 3px, transparent 3px, transparent 10px)",
                boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.4)",
              }}
            />
          </div>
        );
      })}

      {/* Floor */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: panX,
          transform: "translateY(40%)",
        }}
      >
        <VoxelFloor rows={6} cols={30} blockSize={80} darken={0.1} />
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: `calc(8% + ${headlineX}px)`,
          opacity: headlineOpacity,
        }}
      >
        <PixelText
          text="EXPLORE"
          size={90}
          color={MC_COLORS.white}
          shadowColor={MC_COLORS.uiBorder}
        />
        <PixelText
          text="INFINITE WORLDS"
          size={64}
          color={MC_COLORS.grassTop}
          shadowColor={MC_COLORS.uiBorder}
          style={{ marginTop: "8px" }}
        />
        <PixelText
          text="> Survival  /  Creative  /  Adventure"
          size={22}
          color={MC_COLORS.white}
          shadowColor={MC_COLORS.uiBorder}
          style={{ marginTop: "24px", opacity: 0.9 }}
        />
      </div>

      <Particles count={15} seed={2} fallSpeed={-0.2} />
    </div>
  );
};
