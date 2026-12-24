import { useEffect, useRef } from "react";
import { afterLoadIdle } from "./idle";

export type BgStyle = "plain" | "mesh" | "hex";

/**
 * Page-wide background behind all sections.
 * mesh: faint hexagon nodes and links with slow packets, drifting with scroll.
 * hex:  static honeycomb pattern with a soft green glow that follows the pointer.
 */
export const Background = ({ style }: { style: BgStyle }) => {
  if (style === "plain") return null;
  return style === "mesh" ? <MeshBg /> : <HexBg />;
};

const MeshBg = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, last = 0, time = 0, running = false;
    type N = { x: number; y: number; r: number; ph: number };
    let nodes: N[] = [];
    let edges: [number, number][] = [];
    let packets: { a: number; b: number; t: number; s: number }[] = [];
    // The field is 2 screens tall and scrolls at a slower rate than the page for depth.
    const FIELD = 2;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      let seed = 3;
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      const step = Math.max(110, Math.min(170, w / 9));
      nodes = [];
      for (let y = 0; y < h * FIELD; y += step * 0.85)
        for (let x = 0; x < w + step; x += step)
          if (rnd() > 0.28) nodes.push({ x: x + (rnd() - 0.5) * step * 0.7, y: y + (rnd() - 0.5) * step * 0.6, r: 4 + rnd() * 3, ph: rnd() * 6.28 });
      const seen = new Set<string>();
      edges = [];
      nodes.forEach((n, i) => {
        nodes.map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
          .filter((o) => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2)
          .forEach(({ j, d }) => {
            if (d > (step * 1.6) ** 2) return;
            const k = i < j ? `${i}-${j}` : `${j}-${i}`;
            if (!seen.has(k)) { seen.add(k); edges.push([i, j]); }
          });
      });
      packets = Array.from({ length: Math.min(26, edges.length) }, (_, i) => {
        const [a, b] = edges[(i * 13) % edges.length];
        return { a, b, t: rnd(), s: 0.0016 + rnd() * 0.002 };
      });
    };

    const hex = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k - Math.PI / 6;
        k ? ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    };

    const draw = (now: number) => {
      const dt = Math.min(64, now - (last || now)); last = now; time += dt;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const off = (window.scrollY / maxScroll) * h * (FIELD - 1);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(0,255,156,0.07)";
      ctx.beginPath();
      for (const [a, b] of edges) {
        const A = nodes[a], B = nodes[b];
        if ((A.y - off < -50 && B.y - off < -50) || (A.y - off > h + 50 && B.y - off > h + 50)) continue;
        ctx.moveTo(A.x, A.y - off); ctx.lineTo(B.x, B.y - off);
      }
      ctx.stroke();
      for (const n of nodes) {
        const y = n.y - off;
        if (y < -20 || y > h + 20) continue;
        const p = 0.5 + 0.5 * Math.sin(time / 1400 + n.ph);
        hex(n.x, y, n.r);
        ctx.strokeStyle = `rgba(0,255,156,${0.1 + p * 0.14})`;
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,255,156,0.55)";
      for (const pk of packets) {
        pk.t += pk.s * (dt / 16);
        if (pk.t >= 1) {
          pk.t = 0;
          const next = edges.filter(([x, y]) => x === pk.b || y === pk.b);
          const [x, y] = next[Math.floor(Math.random() * next.length)] || edges[0];
          pk.a = pk.b; pk.b = x === pk.b ? y : x;
        }
        const A = nodes[pk.a], B = nodes[pk.b];
        const y = A.y + (B.y - A.y) * pk.t - off;
        if (y < -10 || y > h + 10) continue;
        ctx.beginPath(); ctx.arc(A.x + (B.x - A.x) * pk.t, y, 1.8, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce && running) raf = requestAnimationFrame(draw);
    };

    build();
    draw(performance.now());
    const stopIdle = afterLoadIdle(() => { running = true; last = 0; if (!reduce && !document.hidden) raf = requestAnimationFrame(draw); });
    const onResize = () => { build(); if (reduce) draw(performance.now()); };
    const onScroll = () => { if (reduce) draw(performance.now()); };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce && running) { last = 0; raf = requestAnimationFrame(draw); }
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    return () => {
      stopIdle();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden>
      <canvas ref={ref} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,8,11,0.85)_100%)]" />
    </div>
  );
};

const HEX_TILE =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='97' viewBox='0 0 56 97'><path d='M28 66L0 50V17L28 1l28 16v33L28 66zm0 31L0 81M28 97l28-16M28 66v31' fill='none' stroke='%2300ff9c' stroke-opacity='1' stroke-width='1'/></svg>`
  ).replace(/%2523/g, "%23");

const HexBg = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const on = (e: PointerEvent) => {
      el.style.setProperty("--mx", e.clientX + "px");
      el.style.setProperty("--my", e.clientY + "px");
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  return (
    <div ref={ref} className="fixed inset-0 z-0 pointer-events-none" aria-hidden style={{ ["--mx" as string]: "50vw", ["--my" as string]: "30vh" }}>
      <div className="absolute inset-0" style={{ backgroundImage: `url("${HEX_TILE}")`, backgroundSize: "56px 97px", opacity: 0.05 }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${HEX_TILE}")`,
          backgroundSize: "56px 97px",
          opacity: 0.35,
          WebkitMaskImage: "radial-gradient(260px circle at var(--mx) var(--my), #000 0%, transparent 70%)",
          maskImage: "radial-gradient(260px circle at var(--mx) var(--my), #000 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(6,8,11,0.8)_100%)]" />
    </div>
  );
};
