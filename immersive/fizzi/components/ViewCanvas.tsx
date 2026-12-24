/* Modified by 334 Services: texts from content.ts instead of Prismic, no Next.js, relative file paths. */
import { Canvas } from "@react-three/fiber";
import { Loader, View } from "@react-three/drei";
import { Suspense, useEffect, useState } from "react";

type Props = object;

export default function ViewCanvas({}: Props) {
  // nothing is drawn while the page showing this site has scrolled it off the screen
  const [seen, setSeen] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver((e) => setSeen(e[e.length - 1].isIntersecting));
    io.observe(document.querySelector("#seen")!);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div id="seen" className="pointer-events-none fixed inset-0" />
      <Canvas
        frameloop={seen ? "always" : "never"}
        style={{
          position: "fixed",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 30,
        }}
        shadows
        dpr={[1, 1.5]}
        gl={{ antialias: true }}
        camera={{
          fov: 30,
        }}
      >
        <Suspense fallback={null}>
          <View.Port />
        </Suspense>
      </Canvas>
      <Loader />
    </>
  );
}
