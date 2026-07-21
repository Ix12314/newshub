import React from "react";
import { MC_COLORS } from "../theme";

// Offline-safe font stack: bold monospace reads as "blocky" and is available
// without network access. The pixel aesthetic comes from the hard offset shadow.
export const pixelFontFamily =
  '"Courier New", "Lucida Console", Monaco, monospace';

type PixelTextProps = {
  text: string;
  size?: number;
  color?: string;
  shadowColor?: string;
  style?: React.CSSProperties;
  className?: string;
};

/**
 * Minecraft-style blocky text. Uses a bold monospace fallback (no network
 * required) with a hard pixel-style shadow offset like the in-game UI.
 */
export const PixelText: React.FC<PixelTextProps> = ({
  text,
  size = 32,
  color = MC_COLORS.white,
  shadowColor = MC_COLORS.uiBorder,
  style,
}) => {
  return (
    <div
      style={{
        position: "relative",
        fontFamily: pixelFontFamily,
        fontWeight: 900,
        fontSize: `${size}px`,
        color,
        lineHeight: 1.2,
        letterSpacing: "2px",
        textTransform: "uppercase",
        textShadow: `${Math.max(2, size / 14)}px ${Math.max(2, size / 14)}px 0 ${shadowColor}, ${Math.max(4, size / 7)}px ${Math.max(4, size / 7)}px 0 rgba(0,0,0,0.35)`,
        imageRendering: "pixelated",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
