import React from "react";
import { BLOCK_FACES, MC_COLORS, shade } from "../theme";

type BlockType = "grass" | "dirt" | "stone" | "cobble" | "sand" | "diamond" | "gold" | "iron" | "emerald";

const BLOCK_PALETTE: Record<BlockType, { top: string; side: string; accent?: string }> = {
  grass: { top: MC_COLORS.grassTop, side: MC_COLORS.dirt, accent: MC_COLORS.grass },
  dirt: { top: MC_COLORS.dirt, side: MC_COLORS.dirtDark },
  stone: { top: MC_COLORS.stone, side: MC_COLORS.stoneDark },
  cobble: { top: MC_COLORS.cobble, side: MC_COLORS.stoneDark },
  sand: { top: MC_COLORS.sand, side: MC_COLORS.sandDark },
  diamond: { top: MC_COLORS.diamond, side: shade(MC_COLORS.diamond, 0.55) },
  gold: { top: MC_COLORS.gold, side: shade(MC_COLORS.gold, 0.55) },
  iron: { top: MC_COLORS.iron, side: shade(MC_COLORS.iron, 0.6) },
  emerald: { top: MC_COLORS.emerald, side: shade(MC_COLORS.emerald, 0.55) },
};

/**
 * Renders a pseudo-3D isometric Minecraft-style cube using CSS transforms.
 * Pure CSS so it renders correctly in Remotion (no WebGL needed).
 */
export const VoxelCube: React.FC<{
  type?: BlockType;
  size?: number;
  style?: React.CSSProperties;
}> = ({ type = "grass", size = 64, style }) => {
  const palette = BLOCK_PALETTE[type];
  const half = size / 2;

  const faceBase: React.CSSProperties = {
    position: "absolute",
    width: `${size}px`,
    height: `${size}px`,
    imageRendering: "pixelated",
    // Pixelated texture pattern via repeating gradient
    backgroundImage:
      "repeating-linear-gradient(0deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) 1px, transparent 1px, transparent 8px), repeating-linear-gradient(90deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 8px)",
    backgroundBlendMode: "multiply",
  };

  return (
    <div
      style={{
        position: "relative",
        width: `${size}px`,
        height: `${size}px`,
        transformStyle: "preserve-3d",
        transform: `translateZ(${0}px)`,
        ...style,
      }}
    >
      {/* Top face */}
      <div
        style={{
          ...faceBase,
          backgroundColor: palette.top,
          transform: `rotateX(90deg) translateZ(${half}px)`,
        }}
      />
      {/* Front face (camera-facing) */}
      <div
        style={{
          ...faceBase,
          backgroundColor: shade(palette.side, BLOCK_FACES.left),
          transform: `translateZ(${half}px)`,
        }}
      />
      {/* Right face */}
      <div
        style={{
          ...faceBase,
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: shade(palette.side, BLOCK_FACES.right),
          transform: `rotateY(90deg) translateZ(${half}px)`,
        }}
      />
    </div>
  );
};

/**
 * A simpler flat pixelated block (top-down view) for backgrounds and floors.
 */
export const FlatBlock: React.FC<{
  type?: BlockType;
  size?: number;
  style?: React.CSSProperties;
}> = ({ type = "grass", size = 64, style }) => {
  const palette = BLOCK_PALETTE[type];
  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: palette.top,
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 8px), repeating-linear-gradient(90deg, rgba(0,0,0,0.10) 0px, rgba(0,0,0,0.10) 2px, transparent 2px, transparent 8px)",
        imageRendering: "pixelated",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.25)",
        ...style,
      }}
    />
  );
};

export type { BlockType };
