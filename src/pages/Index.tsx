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
import { Background, type BgStyle } from "@/components/v3/Background";
import { useState } from "react";

const DEFAULT_BG: BgStyle = "mesh";
const isPreview = ["localhost", "127.0.0.1"].includes(window.location.hostname);

/** Local-only picker to compare backgrounds; never shown on the live site. */
const ICONS = ["shield-hex", "sp-hex", "lock-hex", "mesh-node"];
const IconPicker = () => {
  const [icon, setIcon] = useState(() => new URLSearchParams(window.location.search).get("icon") || "shield-hex");
  useEffect(() => {
    const link = document.getElementById("favicon") as HTMLLinkElement | null;
    if (link) link.href = `/favicons/${icon}.svg?${Date.now()}`;
    const u = new URL(window.location.href); u.searchParams.set("icon", icon); window.history.replaceState(null, "", u);
  }, [icon]);
  return (
    <div className="fixed bottom-[4.25rem] right-4 z-[90] panel p-1.5 flex gap-1 items-center mono text-[0.72rem] shadow-2xl">
      <span className="px-2 py-1.5 text-faint">favicon:</span>
      {ICONS.map((i) => (
        <button key={i} onClick={() => setIcon(i)} title={i}
          className={`p-1 rounded-md ${icon === i ? "ring-2 ring-[var(--green)]" : "opacity-70 hover:opacity-100"}`}>
          <img src={`/favicons/${i}.svg`} alt={i} width={26} height={26} />
        </button>
      ))}
    </div>
  );
};

const BgPicker = ({ value, onChange }: { value: BgStyle; onChange: (v: BgStyle) => void }) => (
  <div className="fixed bottom-4 right-4 z-[90] panel p-1.5 flex gap-1 mono text-[0.72rem] shadow-2xl">
    <span className="px-2 py-1.5 text-faint">preview bg:</span>
    {(["plain", "mesh", "hex"] as BgStyle[]).map((s) => (
      <button key={s} onClick={() => onChange(s)}
        className={`px-3 py-1.5 rounded-md ${value === s ? "bg-[var(--green)] text-[#00140b]" : "text-muted hover:text-[var(--green)]"}`}>
        {s}
      </button>
    ))}
  </div>
);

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
  const [bg, setBg] = useState<BgStyle>(() => {
    const q = new URLSearchParams(window.location.search).get("bg") as BgStyle | null;
    return isPreview && q && ["plain", "mesh", "hex"].includes(q) ? q : DEFAULT_BG;
  });
  const pick = (v: BgStyle) => {
    setBg(v);
    const u = new URL(window.location.href); u.searchParams.set("bg", v); window.history.replaceState(null, "", u);
  };
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="v3 min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#00ff9c] focus:text-black"
        >
          Skip to content
        </a>
        <Background style={bg} />
        {isPreview && <BgPicker value={bg} onChange={pick} />}
        {isPreview && <IconPicker />}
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
