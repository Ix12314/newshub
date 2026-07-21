import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { MC_COLORS } from "../theme";
import { PixelText } from "../components/PixelText";
import { Particles } from "../components/Particles";
import { VoxelCube } from "../components/VoxelCube";

/**
 * Scene 1 — Intro
 * A grass block rises into frame, then the MINECRAFT logo slams in
 * with a punchy subtitle and floating XP particles.
 */
export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Grass block rises from below
  const cubeRise = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 80, mass: 0.8 },
    durationInFrames: 30,
  });
  const cubeY = interpolate(cubeRise, [0, 1], [height + 200, height / 2 - 40]);

  // Subtle idle rotation after rising
  const idleRot = Math.sin((frame - 30) * 0.05) * 8;

  // Logo slam-in (delayed)
  const logoProgress = spring({
    frame: frame - 35,
    fps,
    config: { damping: 9, stiffness: 110, mass: 0.6 },
    durationInFrames: 25,
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.2, 1]);
  const logoOpacity = interpolate(frame, [35, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle typewriter
  const subtitleText = "The world is yours to shape.";
  const subtitleChars = Math.floor(
    interpolate(frame, [55, 80], [0, subtitleText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Background sky gradient animated slightly
  const skyShift = interpolate(frame, [0, 90], [0, 30]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${MC_COLORS.skyDay} 0%, #b6dcff 60%, #e8f6ff 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Clouds */}
      <div
        style={{
          position: "absolute",
          top: `${80 + skyShift * 0.2}px`,
          left: `${-200 + skyShift * 4}px`,
          width: "260px",
          height: "70px",
          background: MC_COLORS.cloud,
          opacity: 0.85,
          imageRendering: "pixelated",
          boxShadow: "60px 0 0 0 #fff, 140px 10px 0 0 #fff, -60px 10px 0 0 #fff",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: `${180 + skyShift * 0.1}px`,
          right: `${-100 + skyShift * 3}px`,
          width: "200px",
          height: "55px",
          background: MC_COLORS.cloud,
          opacity: 0.7,
          boxShadow: "50px 0 0 0 #fff, 110px 8px 0 0 #fff",
        }}
      />

      {/* Ground strip */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "180px",
          background: `linear-gradient(180deg, ${MC_COLORS.grassTop} 0%, ${MC_COLORS.grassTop} 30%, ${MC_COLORS.dirt} 30%, ${MC_COLORS.dirtDark} 100%)`,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 2px, transparent 2px, transparent 12px), repeating-linear-gradient(90deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 2px, transparent 2px, transparent 12px)",
          borderTop: `6px solid ${MC_COLORS.grassDark}`,
        }}
      />

      {/* Floating grass block */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: cubeY,
          transform: `translate(-50%, -50%) rotateX(25deg) rotateY(-30deg) rotateZ(${idleRot}deg) scale(2.6)`,
          transformStyle: "preserve-3d",
          perspective: "1000px",
          filter: "drop-shadow(0 30px 30px rgba(0,0,0,0.4))",
        }}
      >
        <VoxelCube type="grass" size={80} />
      </div>

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          left: "50%",
          transform: `translate(-50%, 0) scale(${logoScale})`,
          opacity: logoOpacity,
          textAlign: "center",
        }}
      >
        <PixelText
          text="MINECRAFT"
          size={110}
          color={MC_COLORS.grassTop}
          shadowColor={MC_COLORS.uiBorder}
          style={{ letterSpacing: "4px" }}
        />
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <PixelText
          text={subtitleText.slice(0, subtitleChars)}
          size={28}
          color={MC_COLORS.white}
          shadowColor={MC_COLORS.uiBorder}
          style={{ display: "inline-block" }}
        />
        {subtitleChars < subtitleText.length && subtitleChars > 0 && (
          <span
            style={{
              display: "inline-block",
              width: "16px",
              height: "28px",
              background: MC_COLORS.white,
              marginLeft: "4px",
              opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0,
              verticalAlign: "middle",
            }}
          />
        )}
      </div>

      <Particles count={20} seed={1} fallSpeed={-0.4} />
    </div>
  );
};
