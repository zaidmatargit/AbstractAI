import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mainTextOpacity = interpolate(frame, [0, 20], [0, 1]);
  const mainTextScale = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });

  const ctaOpacity = interpolate(frame, [30, 50], [0, 1]);
  const ctaY = interpolate(frame, [30, 50], [30, 0]);

  const sparkleOpacity = interpolate(
    frame,
    [0, 15, 30, 45, 60, 75],
    [0, 1, 0, 1, 0, 1]
  );

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background sparkles */}
      {[...Array(20)].map((_, i) => {
        const x = (i * 87) % 100;
        const y = (i * 43) % 100;
        const delay = i * 3;
        const sparkle = interpolate(
          frame,
          [delay, delay + 10, delay + 20],
          [0, 1, 0]
        );

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: '#f39c12',
              opacity: sparkle * 0.6,
              boxShadow: '0 0 10px #f39c12',
            }}
          />
        );
      })}

      {/* Main Text */}
      <div
        style={{
          fontSize: 90,
          fontWeight: 'bold',
          color: '#f39c12',
          opacity: mainTextOpacity,
          transform: `scale(${mainTextScale})`,
          textAlign: 'center',
          marginBottom: 40,
          textShadow: '0 4px 30px rgba(243, 156, 18, 0.4)',
        }}
      >
        Unlock Claude's Full Potential
      </div>

      {/* CTA */}
      <div
        style={{
          fontSize: 48,
          color: '#ecf0f1',
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
          textAlign: 'center',
          backgroundColor: 'rgba(243, 156, 18, 0.2)',
          padding: '30px 60px',
          borderRadius: 15,
          border: '3px solid #f39c12',
        }}
      >
        Try Claude Skills Today
      </div>

      {/* Bottom decoration */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: 200,
          background: 'linear-gradient(to top, rgba(243, 156, 18, 0.2), transparent)',
          opacity: interpolate(frame, [40, 60], [0, 1]),
        }}
      />
    </AbsoluteFill>
  );
};
