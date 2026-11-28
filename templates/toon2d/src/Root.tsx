import { Composition } from "remotion";
import { TimbanganKhamr } from "./Video";
import cues from "../public/cues.json";

export const RemotionRoot: React.FC = () => (
  <Composition id="TimbanganKhamr" component={TimbanganKhamr} durationInFrames={Math.ceil(cues.duration * 30)} fps={30} width={1080} height={1920} />
);
