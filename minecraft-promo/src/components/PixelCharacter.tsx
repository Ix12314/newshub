import React from "react";

/**
 * A pixel-art character (Steve-style) rendered with a CSS grid of colored cells.
 * Pure CSS — no image assets required.
 *
 * The grid is 16x16. Each cell is one "pixel".
 */
export const PixelCharacter: React.FC<{
  pixelSize?: number;
  style?: React.CSSProperties;
}> = ({ pixelSize = 12, style }) => {
  // 16x16 grid - a simplified Steve-style face/upper-body
  // . = transparent, _ = skin, S = hair, E = eyes, M = mouth, B = shirt, P = pants
  const COLORS: Record<string, string> = {
    ".": "transparent",
    S: "#2a1f17", // hair
    _: "#c99b6e", // skin
    E: "#ffffff", // eye white
    P: "#5a3d2a", // pupil / mouth shadow
    M: "#7a4a35", // mouth
    B: "#3aa3d9", // shirt (cyan)
    H: "#2d7fae", // shirt shadow
    N: "#a07a52", // nose / skin shadow
  };

  const GRID = [
    "................",
    "................",
    "....SSSSSSSS....",
    "...SSSSSSSSSS...",
    "..SSSSSSSSSSSS..",
    "..SS__SSSS__SS..",
    "..S____SS____S..",
    "..S__E_E_E__S...",
    "..S__N___N__S...",
    "..S___PPP___S...",
    "..S___MMM___S...",
    "...SS______SS...",
    "....BBBBBBBB....",
    "...BBHHHHHHBB...",
    "..BBHHHHHHHHBB..",
    "..BBBBBBBBBBBB..",
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(16, ${pixelSize}px)`,
        gridTemplateRows: `repeat(16, ${pixelSize}px)`,
        width: 16 * pixelSize,
        height: 16 * pixelSize,
        imageRendering: "pixelated",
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
