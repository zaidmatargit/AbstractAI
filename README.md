# Claude Skills Explainer Video

A 20-second animated explainer video created with Remotion that demonstrates how Claude Skills work.

## 📹 Video Structure

The video is divided into 4 scenes:

1. **Intro Scene** (0-5s): Eye-catching introduction to Claude Skills
2. **What Are Skills Scene** (5-10s): Explanation of what Claude Skills are with examples
3. **How They Work Scene** (10-17s): Step-by-step breakdown of the skill workflow
4. **Outro Scene** (17-20s): Call to action

## 🎨 Features

- **1920x1080 Full HD** resolution
- **30 FPS** for smooth animations
- **Gradient backgrounds** with modern color scheme
- **Spring animations** for smooth transitions
- **Animated text** with opacity and scale effects
- **Icon-based examples** showing different skill types

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

Start the Remotion Studio to preview and edit your video:

```bash
npm start
```

This will open the Remotion Studio in your browser where you can:
- Preview the video
- Scrub through the timeline
- Edit timing and animations in real-time

### Rendering

To render the final video:

```bash
npm run build -- ClaudeSkillsExplainer --output=output.mp4
```

Or with custom settings:

```bash
npx remotion render ClaudeSkillsExplainer output.mp4 --codec=h264
```

## 📁 Project Structure

```
src/
├── index.ts                    # Entry point
├── Root.tsx                    # Composition registration
├── ClaudeSkillsExplainer.tsx   # Main video component
└── scenes/
    ├── IntroScene.tsx          # Scene 1: Introduction
    ├── WhatAreSkillsScene.tsx  # Scene 2: What are skills
    ├── HowTheyWorkScene.tsx    # Scene 3: How they work
    └── OutroScene.tsx          # Scene 4: Call to action
```

## 🎬 Customization

### Changing Scene Duration

Edit the timing in `src/ClaudeSkillsExplainer.tsx`:

```typescript
const scenes = {
  intro: { start: 0, duration: 150 },        // frames
  whatAreSkills: { start: 150, duration: 150 },
  howTheyWork: { start: 300, duration: 210 },
  outro: { start: 510, duration: 90 },
};
```

### Changing Colors

The video uses a cohesive color scheme:
- Primary: `#f39c12` (Orange)
- Background: `#1a1a2e`, `#16213e`, `#0f3460` (Dark blue gradients)
- Text: `#ecf0f1`, `#bdc3c7` (Light gray)

Update these colors in individual scene files.

### Changing Text Content

Edit the text content in each scene file:
- `IntroScene.tsx` - Title and subtitle
- `WhatAreSkillsScene.tsx` - Definition and examples
- `HowTheyWorkScene.tsx` - Step descriptions
- `OutroScene.tsx` - Call to action

## 📊 Animation Timeline

| Time | Scene | Key Elements |
|------|-------|--------------|
| 0-5s | Intro | Title animation, subtitle fade-in |
| 5-10s | What Are Skills | Definition box, skill examples |
| 10-17s | How They Work | 3-step process with arrows |
| 17-20s | Outro | CTA with sparkle effects |

## 🎥 Export Options

### High Quality (YouTube/Vimeo)
```bash
npx remotion render ClaudeSkillsExplainer output.mp4 --codec=h264 --quality=95
```

### Web Optimized
```bash
npx remotion render ClaudeSkillsExplainer output.mp4 --codec=h264 --quality=75
```

### GIF (for previews)
```bash
npx remotion render ClaudeSkillsExplainer output.gif --codec=gif
```

## 🛠️ Technologies Used

- **Remotion** - Video creation framework
- **React** - Component framework
- **TypeScript** - Type safety
- **Spring animations** - Smooth, natural motion

## 📝 License

This project is open source and available for educational purposes.
