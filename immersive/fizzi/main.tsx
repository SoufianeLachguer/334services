/* Entry of the demonstration site. Based on fizzi-soda-brand (Apache 2.0, see LICENSE and NOTICE), without Next.js nor Prismic.
   The page that shows it (immersive/src/sims/soda.js) reads window.chapters and calls window.goTo(k). */
import { createRoot } from "react-dom/client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ViewCanvas from "@/components/ViewCanvas";
import Hero from "@/slices/Hero";
import SkyDive from "@/slices/SkyDive";
import Carousel from "@/slices/Carousel";
import AlternatingText from "@/slices/AlternatingText";
import BigText from "@/slices/BigText";
import { LANG } from "@/content";
import { CALM } from "@/hooks/calm";

document.documentElement.lang = LANG;

createRoot(document.getElementById("root")!).render(
  <>
    <Header />
    <main>
      <Hero />
      <SkyDive />
      <Carousel />
      <AlternatingText />
      <BigText />
      <ViewCanvas />
    </main>
    <Footer />
  </>,
);
document.fonts.ready.then(() => ScrollTrigger.refresh());

// where each chapter starts, measured on the wrapper that ScrollTrigger adds around a pinned section
const top = (selector: string) => {
  const e = document.querySelector(selector);
  const box = e?.closest(".pin-spacer") ?? e;
  return box ? box.getBoundingClientRect().top + scrollY : 0;
};
const chapters = () => [0, top(".skydive"), top(".carousel"), top(".alternating-text-container")];
const goTo = (k: number) => scrollTo({ top: chapters()[k] + (k === 1 ? 700 : 0), behavior: CALM ? "auto" : "smooth" });
Object.assign(window, { chapters, goTo });
