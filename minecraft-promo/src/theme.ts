// Minecraft-themed color palette and shared constants

export const MC_COLORS = {
  // Terrain
  grass: "#5d9c3c",
  grassDark: "#3e6b22",
  grassTop: "#7cb342",
  dirt: "#8b5a2b",
  dirtDark: "#5e3d1c",
  stone: "#7f7f7f",
  stoneDark: "#555555",
  cobble: "#9a9a9a",
  sand: "#dbd3a0",
  sandDark: "#b8aa72",

  // Ores
  coal: "#1a1a1a",
  iron: "#d8af8a",
  gold: "#fcee4b",
  diamond: "#4eeee0",
  redstone: "#ff0000",
  emerald: "#17c92a",

  // Sky / atmosphere
  skyDay: "#79b7ff",
  skyNight: "#0b1d3a",
  cloud: "#ffffff",

  // UI / accents
  uiBg: "#1d1d1d",
  uiPanel: "#c6c6c6",
  uiPanelDark: "#8b8b8b",
  uiBorder: "#373737",
  xpGreen: "#7dfc00",
  heartRed: "#ff5454",
  goldText: "#fdd835",

  // Text
  white: "#ffffff",
  black: "#000000",
  shadow: "rgba(0,0,0,0.55)",
} as const;

// Block face shading (top / left / right) for an isometric-ish cube
export const BLOCK_FACES = {
  top: 1.0, // brightest
  left: 0.78, // mid
  right: 0.62, // darkest
} as const;

// Standard Minecraft block size in px (used as base unit)
export const BLOCK_SIZE = 64;

// Helper: shade a hex color by a multiplier (1.0 = no change)
export const shade = (hex: string, factor: number): string => {
  const h = hex.replace("#", "");
  const r = Math.min(255, Math.round(parseInt(h.slice(0, 2), 16) * factor));
  const g = Math.min(255, Math.round(parseInt(h.slice(2, 4), 16) * factor));
  const b = Math.min(255, Math.round(parseInt(h.slice(4, 6), 16) * factor));
  return `rgb(${r}, ${g}, ${b})`;
};
