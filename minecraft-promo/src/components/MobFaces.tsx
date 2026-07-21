import React from "react";
import { MC_COLORS } from "../theme";

type CreeperProps = {
  pixelSize?: number;
  style?: React.CSSProperties;
};

/**
 * Iconic Creeper face rendered as a 8x8 pixel grid.
 * Pure CSS, no image assets needed.
 */
export const CreeperFace: React.FC<CreeperProps> = ({ pixelSize = 24, style }) => {
  const COLORS: Record<string, string> = {
    ".": MC_COLORS.grassTop, // green base
    "#": MC_COLORS.uiBorder, // dark face features
  };

  // 8x8 creeper face pattern
  const GRID = [
    "........",
    "........",
    "..#..#..",
    "..#..#..",
    "...##...",
    "..####..",
    "..#..#..",
    "..#..#..",
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(8, ${pixelSize}px)`,
        gridTemplateRows: `repeat(8, ${pixelSize}px)`,
        width: 8 * pixelSize,
        height: 8 * pixelSize,
        imageRendering: "pixelated",
        boxShadow: "0 0 0 4px rgba(0,0,0,0.4)",
        ...style,
      }}
    >
      {GRID.flatMap((row, ry) =>
        row.split("").map((cell, cx) => (
          <div
            key={`${ry}-${cx}`}
            style={{
              width: `${pixelSize}px`,
              height: `${pixelSize}px`,
              backgroundColor: COLORS[cell] ?? "transparent",
            }}
          />
        ))
      )}
    </div>
  );
};

/**
 * A simplified Enderman-style face: black with purple eyes.
 */
export const EndermanFace: React.FC<CreeperProps> = ({ pixelSize = 24, style }) => {
  const COLORS: Record<string, string> = {
    ".": "#0a0a0a", // black body
    "#": "#d966ff", // purple eyes
  };

  const GRID = [
    "........",
    "........",
    "........",
    "..#..#..",
    "..#..#..",
    "........",
    "........",
    "........",
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(8, ${pixelSize}px)`,
        gridTemplateRows: `repeat(8, ${pixelSize}px)`,
        width: 8 * pixelSize,
        height: 8 * pixelSize,
        imageRendering: "pixelated",
        boxShadow: "0 0 0 4px rgba(0,0,0,0.6), 0 0 40px rgba(217,102,255,0.4)",
        ...style,
      }}
    >
      {GRID.flatMap((row, ry) =>
        row.split("").map((cell, cx) => (
          <div
            key={`${ry}-${cx}`}
            style={{
              width: `${pixelSize}px`,
              height: `${pixelSize}px`,
              backgroundColor: COLORS[cell] ?? "transparent",
            }}
          />
        ))
      )}
    </div>
  );
};
