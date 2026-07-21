import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { MC_COLORS } from "../theme";
import { PixelText } from "../components/PixelText";
import { VoxelCube } from "../components/VoxelCube";

type Feature = {
  title: string;
  desc: string;
  block: "grass" | "diamond" | "gold" | "iron" | "stone" | "emerald";
};

const FEATURES: Feature[] = [
  { title: "MINE", desc: "Dig deep for ore & treasure", block: "diamond" },
  { title: "BUILD", desc: "Construct anything you imagine", block: "gold" },
  { title: "CRAFT", desc: "Forge tools, weapons & more", block: "iron" },
  { title: "SURVIVE", desc: "Battle mobs after nightfall", block: "stone" },
];

/**
 * Scene 3 — Features
 * A 2x2 grid of feature cards, each with a voxel block icon and text.
 * Cards pop in sequentially with a spring, then a title appears.
 */
export const FeaturesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Title
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
    durationInFrames: 25,
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1]);

  // Card staggered entrance
  const cardAnim = (i: number) => {
    const start = 20 + i * 12;
    const s = spring({
      frame: frame - start,
      fps,
      config: { damping: 11, stiffness: 110 },
      durationInFrames: 25,
    });
    return {
      y: interpolate(s, [0, 1], [80, 0]),
      opacity: interpolate(frame, [start, start + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    };
  };

  // Block spin
  const blockRot = (i: number) => Math.sin((frame - 30 - i * 5) * 0.06) * 12;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${MC_COLORS.uiBg} 0%, #2a2a2a 100%)`,
        backgroundImage:
          "radial-gradient(circle at 20% 30%, rgba(125,252,0,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(78,238,224,0.08) 0%, transparent 50%)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Title */}
      <div
        style={{
          transform: `scale(${titleScale})`,
          marginBottom: "60px",
        }}
      >
        <PixelText
          text="WHAT WILL YOU DO?"
          size={72}
          color={MC_COLORS.goldText}
          shadowColor={MC_COLORS.uiBorder}
        />
      </div>

      {/* Feature grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "40px",
          width: "80%",
          maxWidth: "1400px",
        }}
      >
        {FEATURES.map((f, i) => {
          const anim = cardAnim(i);
          return (
            <div
              key={f.title}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "32px",
                padding: "28px 36px",
                background: "rgba(255,255,255,0.04)",
                border: `4px solid ${MC_COLORS.uiBorder}`,
                boxShadow: `inset 4px 4px 0 rgba(255,255,255,0.08), inset -4px -4px 0 rgba(0,0,0,0.4)`,
                opacity: anim.opacity,
                transform: `translateY(${anim.y}px)`,
              }}
            >
              {/* Block icon */}
              <div
                style={{
                  flexShrink: 0,
                  transform: `rotateX(20deg) rotateY(-25deg) rotateZ(${blockRot(i)}deg) scale(1.2)`,
                  transformStyle: "preserve-3d",
                  filter: "drop-shadow(0 12px 12px rgba(0,0,0,0.5))",
                }}
              >
                <VoxelCube type={f.block} size={80} />
              </div>
              {/* Text */}
              <div style={{ flex: 1 }}>
                <PixelText
                  text={f.title}
                  size={44}
                  color={MC_COLORS.white}
                  shadowColor={MC_COLORS.uiBorder}
                />
                <PixelText
                  text={f.desc}
                  size={20}
                  color="#cfcfcf"
                  shadowColor={MC_COLORS.uiBorder}
                  style={{ marginTop: "12px" }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
