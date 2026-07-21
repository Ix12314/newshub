import { Composition } from "remotion";
import { MinecraftPromo } from "./MinecraftPromo";

const FPS = 30;
const WIDTH = 1920;
const HEIGHT = 1080;

// Scene durations (in frames @ 30fps)
export const SCENE_DURATIONS = {
  intro: 90, // 3s
  worldReveal: 120, // 4s
  features: 150, // 5s
  mobs: 120, // 4s
  buildShowcase: 120, // 4s
  cta: 90, // 3s
} as const;

// Transition overlaps between scenes (frames). Must match MinecraftPromo.tsx.
export const TRANSITION_DURATION = 15;
export const TRANSITIONS_COUNT = 5;

const TOTAL_DURATION =
  SCENE_DURATIONS.intro +
  SCENE_DURATIONS.worldReveal +
  SCENE_DURATIONS.features +
  SCENE_DURATIONS.mobs +
  SCENE_DURATIONS.buildShowcase +
  SCENE_DURATIONS.cta -
  TRANSITIONS_COUNT * TRANSITION_DURATION;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MinecraftPromo"
      component={MinecraftPromo}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
