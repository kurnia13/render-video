import React from "react";
import { Composition } from "remotion";
import { HannahMontanaVideo } from "./HannahMontanaVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HannahMontanaTerminal"
        component={HannahMontanaVideo}
        durationInFrames={1290} // 43 seconds @ 30fps (01:02.0 -> 01:45.0)
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
