import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';

export const HowTheyWorkScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 15], [0, 1]);

  const steps = [
    {
      number: '1',
      title: 'Invoke a Skill',
      desc: 'Type a command or reference a file type',
      delay: 20,
      color: '#e74c3c',
    },
    {
      number: '2',
      title: 'Skill Activates',
      desc: 'Claude loads specialized capabilities',
      delay: 60,
      color: '#3498db',
    },
    {
      number: '3',
      title: 'Task Completed',
      desc: 'Results delivered with expert precision',
      delay: 100,
      color: '#2ecc71',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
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
          marginBottom: 80,
        }}
      >
        How Do Skills Work?
      </div>

      {/* Steps Container */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'flex-start',
          width: '100%',
          maxWidth: 1600,
          gap: 40,
        }}
      >
        {steps.map((step, index) => {
          const stepOpacity = interpolate(
            frame,
            [step.delay, step.delay + 15],
            [0, 1]
          );
          const stepY = interpolate(
            frame,
            [step.delay, step.delay + 20],
            [50, 0]
          );
          const stepScale = spring({
            frame: frame - step.delay,
            fps,
            config: {
              damping: 100,
              stiffness: 200,
            },
          });

          // Arrow opacity
          const arrowOpacity =
            index < steps.length - 1
              ? interpolate(frame, [step.delay + 30, step.delay + 40], [0, 1])
              : 0;

          return (
            <React.Fragment key={index}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: stepOpacity,
                  transform: `translateY(${stepY}px) scale(${stepScale})`,
                  flex: 1,
                }}
              >
                {/* Number Circle */}
                <div
                  style={{
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    backgroundColor: step.color,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    fontSize: 60,
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: 30,
                    boxShadow: `0 8px 30px ${step.color}66`,
                  }}
                >
                  {step.number}
                </div>

                {/* Title */}
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 'bold',
                    color: '#ecf0f1',
                    marginBottom: 15,
                    textAlign: 'center',
                  }}
                >
                  {step.title}
                </div>

                {/* Description */}
                <div
                  style={{
                    fontSize: 24,
                    color: '#bdc3c7',
                    textAlign: 'center',
                    maxWidth: 300,
                    lineHeight: 1.4,
                  }}
                >
                  {step.desc}
                </div>
              </div>

              {/* Arrow between steps */}
              {index < steps.length - 1 && (
                <div
                  style={{
                    fontSize: 80,
                    color: '#f39c12',
                    opacity: arrowOpacity,
                    alignSelf: 'center',
                    marginTop: -100,
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
