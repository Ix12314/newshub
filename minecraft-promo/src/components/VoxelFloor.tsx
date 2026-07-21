import React from "react";
import { MC_COLORS } from "../theme";

type VoxelFloorProps = {
  rows?: number;
  cols?: number;
  blockSize?: number;
  /** 0 = full brightness, higher = darker (depth) */
  darken?: number;
  style?: React.CSSProperties;
};

/**
 * A tiled pixel-art floor (top-down) made of grass/dirt blocks.
 * Used as a background texture for scenes.
 */
export const VoxelFloor: React.FC<VoxelFloorProps> = ({
  rows = 12,
  cols = 24,
  blockSize = 80,
  darken = 0,
  style,
}) => {
  const cells = React.useMemo(() => {
    const out: React.ReactNode[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // checkerboard between grass and dirt
        const isGrass = (r + c) % 2 === 0;
        const base = isGrass ? MC_COLORS.grassTop : MC_COLORS.grass;
        const side = isGrass ? MC_COLORS.dirt : MC_COLORS.dirtDark;
        // top row of grass shows the grass top color, others show dirt sides
        const color = r === 0 ? base : side;
        out.push(
          <div
            key={`${r}-${c}`}
            style={{
              gridColumn: c + 1,
              gridRow: r + 1,
              backgroundColor: color,
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, transparent 2px, transparent 10px), repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 10px)",
              boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.25)",
            }}
          />
        );
      }
    }
    return out;
  }, [rows, cols]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${blockSize}px)`,
        gridTemplateRows: `repeat(${rows}, ${blockSize}px)`,
        width: cols * blockSize,
        height: rows * blockSize,
        imageRendering: "pixelated",
        filter: darken > 0 ? `brightness(${1 - darken})` : undefined,
        ...style,
      }}
    >
      {cells}
    </div>
  );
};
