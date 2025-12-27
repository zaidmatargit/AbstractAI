import { Composition } from 'remotion';
import { ClaudeSkillsExplainer } from './ClaudeSkillsExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeSkillsExplainer"
        component={ClaudeSkillsExplainer}
        durationInFrames={600} // 20 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
