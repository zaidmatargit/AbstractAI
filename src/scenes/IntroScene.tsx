import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
  });

  const titleOpacity = interpolate(frame, [0, 20], [0, 1]);
  const titleScale = interpolate(titleSpring, [0, 1], [0.5, 1]);

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1]);
  const subtitleY = interpolate(frame, [20, 40], [20, 0]);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* Title */}
      <div
        style={{
          fontSize: 120,
          fontWeight: 'bold',
          color: '#f39c12',
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          textAlign: 'center',
          textShadow: '0 4px 20px rgba(243, 156, 18, 0.3)',
        }}
      >
        Claude Skills
      </div>

      {/* Subtitle */}
      <div
        style={{
          fontSize: 48,
          color: '#ecf0f1',
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          marginTop: 40,
          textAlign: 'center',
        }}
      >
        Specialized Tools for Specialized Tasks
      </div>

      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          bottom: 100,
          width: '80%',
          height: 4,
          background: 'linear-gradient(90deg, transparent, #f39c12, transparent)',
          opacity: interpolate(frame, [60, 80], [0, 0.6]),
        }}
      />
    </AbsoluteFill>
  );
};
