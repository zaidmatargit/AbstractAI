import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { IntroScene } from './scenes/IntroScene';
import { WhatAreSkillsScene } from './scenes/WhatAreSkillsScene';
import { HowTheyWorkScene } from './scenes/HowTheyWorkScene';
import { OutroScene } from './scenes/OutroScene';

export const ClaudeSkillsExplainer: React.FC = () => {
  const { fps } = useVideoConfig();

  // Scene timing (in frames at 30fps)
  const scenes = {
    intro: { start: 0, duration: 150 },        // 0-5 seconds
    whatAreSkills: { start: 150, duration: 150 }, // 5-10 seconds
    howTheyWork: { start: 300, duration: 210 },   // 10-17 seconds
    outro: { start: 510, duration: 90 },         // 17-20 seconds
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#1a1a2e' }}>
      {/* Intro Scene */}
      <Sequence from={scenes.intro.start} durationInFrames={scenes.intro.duration}>
        <IntroScene />
      </Sequence>

      {/* What Are Skills Scene */}
      <Sequence
        from={scenes.whatAreSkills.start}
        durationInFrames={scenes.whatAreSkills.duration}
      >
        <WhatAreSkillsScene />
      </Sequence>

      {/* How They Work Scene */}
      <Sequence
        from={scenes.howTheyWork.start}
        durationInFrames={scenes.howTheyWork.duration}
      >
        <HowTheyWorkScene />
      </Sequence>

      {/* Outro Scene */}
      <Sequence from={scenes.outro.start} durationInFrames={scenes.outro.duration}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
