import React from "react";
import { Composition } from "remotion";
import { EnglishBitesVideo } from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="EnglishBites"
    component={EnglishBitesVideo}
    durationInFrames={30 * 60}
    fps={30}
    width={1080}
    height={1920}
  />
);