/* Modified by 334 Services: the sentence exists in four languages, so each line is measured and set to the full width. */
import { useLayoutEffect, useRef } from "react";
import { LANG, T } from "@/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const BigText = () => {
  const box = useRef<HTMLHeadingElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)", true);
  const lines = isDesktop ? T.big : T.bigNarrow;

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current) return;
      const room = box.current.clientWidth * 0.95;
      for (const line of box.current.children as HTMLCollectionOf<HTMLElement>) {
        line.style.fontSize = "100px";
        line.style.fontSize = (100 * room) / line.offsetWidth + "px";
      }
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, [lines]);

  return (
    <section className="big-text overflow-hidden bg-[#FE6334] text-[#FEE832]">
      <h2
        ref={box}
        dir="auto"
        className={`flex flex-col items-center gap-[2vw] py-10 font-black uppercase ${LANG === "ar" ? "leading-[1.35]" : "leading-[.82]"}`}
      >
        {lines.map((line) => (
          <span key={line} className="whitespace-nowrap">{line}</span>
        ))}
      </h2>
    </section>
  );
};

export default BigText;
