import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { MC_COLORS } from "../theme";
import { PixelText } from "../components/PixelText";
import { McButton } from "../components/McButton";
import { Particles } from "../components/Particles";
import { VoxelCube } from "../components/VoxelCube";

/**
 * Scene 6 — Call To Action
 * Final card with the MINECRAFT logo, "OUT NOW" and a pixel "PLAY NOW" button.
 * Confetti-style particles + a punchy final scale-in.
 */
export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Overall scene scale-in
  const sceneSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 90 },
    durationInFrames: 30,
  });
  const sceneScale = interpolate(sceneSpring, [0, 1], [0.85, 1]);

  // Logo
  const logoOpacity = interpolate(frame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "OUT NOW" pulse
  const pulse = 1 + Math.sin(frame * 0.15) * 0.05;

  // Button entrance
  const btnSpring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 10, stiffness: 120 },
    durationInFrames: 25,
  });
  const btnScale = interpolate(btnSpring, [0, 1], [0.3, 1]);
  const btnOpacity = interpolate(frame, [25, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Orbiting blocks
  const orbitBlocks = [
    { type: "grass" as const, angle: 0, dist: 280 },
    { type: "diamond" as const, angle: 72, dist: 320 },
    { type: "gold" as const, angle: 144, dist: 260 },
    { type: "emerald" as const, angle: 216, dist: 320 },
    { type: "iron" as const, angle: 288, dist: 280 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(circle at center, ${MC_COLORS.grassDark} 0%, ${MC_COLORS.uiBg} 70%)`,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${sceneScale})`,
      }}
    >
      {/* Orbiting blocks */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 0,
          height: 0,
          transform: `rotate(${frame * 0.6}deg)`,
        }}
      >
        {orbitBlocks.map((b, i) => {
          const rad = (b.angle * Math.PI) / 180;
          const x = Math.cos(rad) * b.dist;
          const y = Math.sin(rad) * b.dist;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                transform: `translate(-50%, -50%) rotate(${frame * 0.6}deg) rotateX(20deg) rotateY(-25deg)`,
                transformStyle: "preserve-3d",
                filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.4))",
              }}
            >
              <VoxelCube type={b.type} size={50} />
            </div>
          );
        })}
      </div>

      {/* Center content */}
      <div
        style={{
          position: "relative",
          textAlign: "center",
          zIndex: 2,
        }}
      >
        {/* Logo */}
        <div style={{ opacity: logoOpacity }}>
          <PixelText
            text="MINECRAFT"
            size={120}
            color={MC_COLORS.grassTop}
            shadowColor={MC_COLORS.uiBorder}
            style={{ letterSpacing: "4px" }}
          />
        </div>

        {/* OUT NOW */}
        <div
          style={{
            marginTop: "12px",
            transform: `scale(${pulse})`,
          }}
        >
          <PixelText
            text="OUT NOW"
            size={56}
            color={MC_COLORS.goldText}
            shadowColor={MC_COLORS.uiBorder}
          />
        </div>

        {/* Button */}
        <div
          style={{
            marginTop: "60px",
            display: "inline-block",
            opacity: btnOpacity,
            transform: `scale(${btnScale})`,
          }}
        >
          <McButton label="PLAY NOW" size={36} />
        </div>

        {/* Platform line */}
        <div style={{ marginTop: "40px" }}>
          <PixelText
            text="PC  /  CONSOLE  /  MOBILE"
            size={20}
            color="#bdbdbd"
            shadowColor={MC_COLORS.uiBorder}
          />
        </div>
      </div>

      <Particles count={30} seed={6} fallSpeed={-0.3} />
    </div>
  );
};
