import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "@/components/v3/v3.css";
import { Nav } from "@/components/v3/Nav";
import { Hero } from "@/components/v3/Hero";
import { Pipeline } from "@/components/v3/Pipeline";
import { Capabilities } from "@/components/v3/Capabilities";
import { MlopsLoop } from "@/components/v3/MlopsLoop";
import { Experience } from "@/components/v3/Experience";
import { Projects } from "@/components/v3/Projects";
import { Stack, Contact } from "@/components/v3/Contact";
import { Background } from "@/components/v3/Background";


/** Weighted smooth scrolling; in-page links glide instead of jumping. Off for reduced motion. */
const useSmoothScroll = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link || link.getAttribute("href") === "#main") return;
      const hash = link.getAttribute("href")!;
      e.preventDefault();
      if (hash === "#top" || hash === "#") lenis.scrollTo(0);
      else lenis.scrollTo(hash, { offset: -64 });
    };
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
};

const Index = () => {
  useSmoothScroll();
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="v3 min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#00ff9c] focus:text-black"
        >
          Skip to content
        </a>
        <Background style="mesh" />
        <Nav />
        <main id="main" className="relative z-10">
          <Hero />
          <Pipeline />
          <Capabilities />
          <MlopsLoop />
          <Experience />
          <Projects />
          <Stack />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
};

export default Index;
