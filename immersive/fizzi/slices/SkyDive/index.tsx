/* Modified by 334 Services: texts from content.ts instead of Prismic, no Next.js, relative file paths. */
import React from "react";
import { Bounded } from "@/components/Bounded";
import { T } from "@/content";
import Scene from "./Scene";
import { View } from "@react-three/drei";
/**
 * Component for "SkyDive" Slices.
 */
const SkyDive = () => {
  return (
    <Bounded
      className="skydive h-screen"
    >
      <h2 className="sr-only">{T.sentence}</h2>
      <View className="h-screen w-screen">
        <Scene
          flavor="blackCherry"
          sentence={T.sentence}
        />
      </View>
    </Bounded>
  );
};

export default SkyDive;
