/* Modified by 334 Services: texts from content.ts instead of Prismic, no Next.js, relative file paths. */
import React from "react";
import { Bounded } from "@/components/Bounded";
import { T } from "@/content";
import { View } from "@react-three/drei";
import Scene from "./Scene";
import clsx from "clsx";

/**
 * Component for "AlternatingText" Slices.
 */
const AlternatingText = () => {
  return (
    <Bounded
      className="alternating-text-container relative bg-yellow-300 text-sky-950"
    >
      <div>
        <div className="relative z-[100] grid">
          <View className="alternating-text-view absolute left-0 top-0 h-screen w-full">
            <Scene />
          </View>

          {T.reasons.map(([heading, body], index) => (
            <div
              key={heading}
              className="alternating-section grid h-screen place-items-center gap-x-12 md:grid-cols-2"
            >
              <div
                className={clsx(
                  index % 2 === 0 ? "col-start-1" : "md:col-start-2",

                  "rounded-lg p-4 backdrop-blur-lg max-md:bg-white/30",
                )}
              >
                <h2 dir="auto" className="text-balance text-5xl md:text-6xl font-bold">
                  {heading}
                </h2>
                <div className="mt-4 text-xl">
                  <p dir="auto">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Bounded>
  );
};

export default AlternatingText;
