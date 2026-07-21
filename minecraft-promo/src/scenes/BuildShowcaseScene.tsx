import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { MC_COLORS, shade } from "../theme";
import { PixelText } from "../components/PixelText";
import { PixelCharacter } from "../components/PixelCharacter";

/**
 * Scene 5 — Build Showcase
 * A pixel castle/structure "builds up" block-by-block (using a wipe animation),
 * with a Steve character standing beside it. Caption: "BUILD YOUR LEGACY".
 */
export const BuildShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Castle structure: a grid of blocks (1 = stone, 2 = cobble, 3 = gold accent)
  // 12 wide x 10 tall
  const CASTLE: number[][] = [
    [0, 0, 0, 0, 3, 0, 3, 0, 0, 0, 0, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 1, 1, 2, 1, 1, 2, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 2, 1, 1, 2, 2, 1, 1, 2, 1, 1],
  ];

  const BLOCK_SIZE = 56;
  const castleW = CASTLE[0].length * BLOCK_SIZE;
  const castleH = CASTLE.length * BLOCK_SIZE;

  // Each block "builds" sequentially based on row+col
  const totalBlocks = CASTLE.length * CASTLE[0].length;
  const buildProgress = interpolate(frame, [10, 90], [0, totalBlocks], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });

  // Caption
  const captionSpring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 12, stiffness: 100 },
    durationInFrames: 25,
  });
  const captionY = interpolate(captionSpring, [0, 1], [60, 0]);
  const captionOpacity = interpolate(frame, [80, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Character idle bob
  const bob = Math.sin(frame * 0.1) * 4;

  const blockColor = (v: number): string => {
    if (v === 1) return MC_COLORS.stone;
    if (v === 2) return MC_COLORS.cobble;
    if (v === 3) return MC_COLORS.gold;
    return "";
  };

  const blockShadow = (v: number): string => {
    if (v === 1) return MC_COLORS.stoneDark;
    if (v === 2) return MC_COLORS.stoneDark;
    if (v === 3) return shade(MC_COLORS.gold, 0.6);
    return "";
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, #ffb56b 0%, #ff8e6e 40%, #5d6b9c 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Sunset sun */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "180px",
          height: "180px",
          background: "#ffd966",
          borderRadius: "50%",
          filter: "blur(2px)",
          boxShadow: "0 0 120px rgba(255,217,102,0.6)",
        }}
      />

      {/* Ground */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "120px",
          background: `linear-gradient(180deg, ${MC_COLORS.grassTop} 0%, ${MC_COLORS.grassTop} 35%, ${MC_COLORS.dirt} 35%, ${MC_COLORS.dirtDark} 100%)`,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0px, rgba(0,0,0,0.15) 2px, transparent 2px, transparent 12px), repeating-linear-gradient(90deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 2px, transparent 2px, transparent 12px)",
          borderTop: `6px solid ${MC_COLORS.grassDark}`,
        }}
      />

      {/* Castle */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -45%)`,
          width: castleW,
          height: castleH,
        }}
      >
        {CASTLE.flatMap((row, r) =>
          row.map((v, c) => {
            if (v === 0) return null;
            const order = r * CASTLE[0].length + c;
            const visible = buildProgress > order;
            const dropIn =
              visible &&
              interpolate(
                buildProgress - order,
                [0, 1],
                [40, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
            return (
              <div
                key={`${r}-${c}`}
                style={{
                  position: "absolute",
                  left: c * BLOCK_SIZE,
                  top: r * BLOCK_SIZE,
                  width: BLOCK_SIZE,
                  height: BLOCK_SIZE,
                  backgroundColor: blockColor(v),
                  backgroundImage:
                    "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 10px), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 10px)",
                  boxShadow: `inset 0 0 0 2px ${blockShadow(v)}, inset 4px 4px 0 rgba(255,255,255,0.15), inset -4px -4px 0 rgba(0,0,0,0.3)`,
                  opacity: visible ? 1 : 0,
                  transform: `translateY(${dropIn ?? 40}px)`,
                }}
              />
            );
          })
        )}
      </div>

      {/* Steve character */}
      <div
        style={{
          position: "absolute",
          bottom: "110px",
          left: "18%",
          transform: `translateY(${bob}px)`,
        }}
      >
        <PixelCharacter pixelSize={14} />
      </div>

      {/* Caption */}
      <div
        style={{
          position: "absolute",
          bottom: "18%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: captionOpacity,
          transform: `translateY(${captionY}px)`,
        }}
      >
        <PixelText
          text="BUILD YOUR LEGACY"
          size={72}
          color={MC_COLORS.white}
          shadowColor={MC_COLORS.uiBorder}
        />
      </div>
    </div>
  );
};
