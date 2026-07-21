import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";
import { MC_COLORS } from "../theme";
import { PixelText } from "../components/PixelText";
import { CreeperFace, EndermanFace } from "../components/MobFaces";

/**
 * Scene 4 — Mobs / "Survive the Night"
 * Dark night sky, three mob faces fade in, with a flickering warning title.
 */
export const MobsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Title with flicker
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 90 },
    durationInFrames: 25,
  });
  const flicker =
    Math.floor(frame / 6) % 7 === 0 ? 0.4 : 1; // occasional flicker
  const titleOpacity =
    interpolate(titleSpring, [0, 1], [0, 1]) *
    (frame > 25 ? flicker : 1);

  // Mob faces staggered
  const mobs = [
    { Comp: CreeperFace, name: "CREEPER", color: MC_COLORS.grassTop, delay: 20 },
    { Comp: EndermanFace, name: "ENDERMAN", color: "#d966ff", delay: 35 },
    { Comp: CreeperFace, name: "ZOMBIE", color: MC_COLORS.heartRed, delay: 50 },
  ];

  // Subtitle
  const subOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Twinkling stars
  const stars = React.useMemo(
    () =>
      new Array(40).fill(0).map((_, i) => ({
        x: (i * 137) % width,
        y: (i * 71) % (height * 0.6),
        s: 2 + ((i * 13) % 4),
        phase: (i * 17) % 30,
      })),
    [width, height]
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${MC_COLORS.skyNight} 0%, #1a2a55 70%, #3d2a4d 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Stars */}
      {stars.map((s, i) => {
        const tw = interpolate(
          (frame + s.phase) % 60,
          [0, 30, 60],
          [0.2, 1, 0.2]
        );
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.s,
              height: s.s,
              background: MC_COLORS.white,
              opacity: tw,
            }}
          />
        );
      })}

      {/* Moon */}
      <div
        style={{
          position: "absolute",
          top: "12%",
          right: "10%",
          width: "120px",
          height: "120px",
          background: "#e8e8e8",
          boxShadow:
            "0 0 0 6px rgba(232,232,232,0.3), 0 0 80px rgba(255,255,255,0.4)",
        }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <PixelText
          text="SURVIVE THE NIGHT"
          size={80}
          color={MC_COLORS.heartRed}
          shadowColor={MC_COLORS.uiBorder}
        />
      </div>

      {/* Mobs */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: "120px",
        }}
      >
        {mobs.map((m, i) => {
          const s = spring({
            frame: frame - m.delay,
            fps,
            config: { damping: 11, stiffness: 90 },
            durationInFrames: 25,
          });
          const scale = interpolate(s, [0, 1], [0.3, 1]);
          const opacity = interpolate(frame, [m.delay, m.delay + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const float = Math.sin((frame - m.delay) * 0.05 + i) * 8;
          const Comp = m.Comp;
          return (
            <div
              key={m.name}
              style={{
                textAlign: "center",
                transform: `scale(${scale}) translateY(${float}px)`,
                opacity,
              }}
            >
              <Comp pixelSize={18} style={{ margin: "0 auto" }} />
              <PixelText
                text={m.name}
                size={24}
                color={m.color}
                shadowColor={MC_COLORS.uiBorder}
                style={{ marginTop: "20px" }}
              />
            </div>
          );
        })}
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: "12%",
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: subOpacity,
        }}
      >
        <PixelText
          text="When the sun sets... they come."
          size={28}
          color={MC_COLORS.white}
          shadowColor={MC_COLORS.uiBorder}
        />
      </div>
    </div>
  );
};
