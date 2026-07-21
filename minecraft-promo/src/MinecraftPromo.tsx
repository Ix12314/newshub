import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { SCENE_DURATIONS, TRANSITION_DURATION } from "./Root";
import { MC_COLORS } from "./theme";

import { IntroScene } from "./scenes/IntroScene";
import { WorldRevealScene } from "./scenes/WorldRevealScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { MobsScene } from "./scenes/MobsScene";
import { BuildShowcaseScene } from "./scenes/BuildShowcaseScene";
import { CTAScene } from "./scenes/CTAScene";

/**
 * Main composition: stitches 6 scenes together with fade / slide / wipe transitions.
 * Background fill ensures letterbox-free frames during crossfades.
 */
export const MinecraftPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: MC_COLORS.uiBg }}>
      <TransitionSeries>
        {/* 1. Intro */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.intro}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* 2. World Reveal */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.worldReveal}>
          <WorldRevealScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* 3. Features */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.features}>
          <FeaturesScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* 4. Mobs */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.mobs}>
          <MobsScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* 5. Build Showcase */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.buildShowcase}>
          <BuildShowcaseScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* 6. CTA */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.cta}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
