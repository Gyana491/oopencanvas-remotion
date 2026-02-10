import "./index.css";
import { Composition } from "remotion";
import { LaunchVideo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LaunchVideo"
      component={LaunchVideo}
      durationInFrames={3150} // 105s total: Audio1=66s(1980f) + Audio2=39s(1170f)
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
