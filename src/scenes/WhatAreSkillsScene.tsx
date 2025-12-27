import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export const WhatAreSkillsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1]);
  const titleY = interpolate(frame, [0, 15], [-30, 0]);

  const definitionOpacity = interpolate(frame, [15, 35], [0, 1]);
  const definitionScale = spring({
    frame: frame - 15,
    fps,
    config: {
      damping: 100,
      stiffness: 150,
    },
  });

  const bulletPoints = [
    { text: '📄 PDF Processing', delay: 40 },
    { text: '📊 Excel Analysis', delay: 50 },
    { text: '🎨 Image Generation', delay: 60 },
    { text: '🔍 Web Search', delay: 70 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #16213e 0%, #0f3460 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: 80,
      }}
    >
      {/* Title */}
      <div
        style={{
          fontSize: 80,
          fontWeight: 'bold',
          color: '#f39c12',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 60,
        }}
      >
        What Are Claude Skills?
      </div>

      {/* Definition Box */}
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          border: '2px solid #f39c12',
          borderRadius: 20,
          padding: 40,
          maxWidth: 1200,
          opacity: definitionOpacity,
          transform: `scale(${definitionScale})`,
          marginBottom: 60,
        }}
      >
        <div
          style={{
            fontSize: 40,
            color: '#ecf0f1',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          Skills are specialized capabilities that let Claude handle specific file
          types and perform advanced tasks
        </div>
      </div>

      {/* Bullet Points */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 30,
          width: '100%',
          maxWidth: 900,
        }}
      >
        {bulletPoints.map((bullet, index) => {
          const bulletOpacity = interpolate(
            frame,
            [bullet.delay, bullet.delay + 10],
            [0, 1]
          );
          const bulletX = interpolate(
            frame,
            [bullet.delay, bullet.delay + 15],
            [-50, 0]
          );

          return (
            <div
              key={index}
              style={{
                fontSize: 36,
                color: '#ecf0f1',
                backgroundColor: 'rgba(243, 156, 18, 0.2)',
                padding: 20,
                borderRadius: 10,
                opacity: bulletOpacity,
                transform: `translateX(${bulletX}px)`,
                border: '2px solid rgba(243, 156, 18, 0.3)',
              }}
            >
              {bullet.text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
