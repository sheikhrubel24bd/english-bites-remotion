import React from "react";
import {Composition} from "remotion";
import {EnglishBitesVideo} from "./Video";
import timing from "./voiceTiming.json";

export const RemotionRoot: React.FC = () => (
  <Composition id="EnglishBites" component={EnglishBitesVideo}
    durationInFrames={Math.ceil(timing.durationSeconds*30)} fps={30} width={1080} height={1920}/>
);