import React from "react";
import { MC_COLORS } from "../theme";
import { PixelText } from "./PixelText";

type McButtonProps = {
  label: string;
  size?: number;
  style?: React.CSSProperties;
};

/**
 * A Minecraft-style GUI button: beveled stone-gray panel with darker borders.
 */
export const McButton: React.FC<McButtonProps> = ({ label, size = 28, style }) => {
  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        padding: "18px 36px",
        backgroundColor: MC_COLORS.uiPanel,
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 6px)",
        border: `4px solid ${MC_COLORS.uiBorder}`,
        boxShadow: `inset 4px 4px 0 rgba(255,255,255,0.35), inset -4px -4px 0 rgba(0,0,0,0.35)`,
        imageRendering: "pixelated",
        ...style,
      }}
    >
      <PixelText text={label} size={size} color={MC_COLORS.white} shadowColor={MC_COLORS.uiBorder} />
    </div>
  );
};
