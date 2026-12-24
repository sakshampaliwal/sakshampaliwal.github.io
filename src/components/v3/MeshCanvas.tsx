import { useEffect, useRef } from "react";
import { afterLoadIdle } from "./idle";

/**
 * Zero-trust mesh: hexagon nodes linked by edges. Green packets travel between nodes;
 * red packets fly toward the protected core and are stopped at its boundary.
 * Nodes near the pointer light up. Pauses when off screen; static frame for reduced motion.
 */
type Node = { x: number; y: number; r: number; phase: number };
type Packet = { a: number; b: number; t: number; speed: number };
type Threat = { x: number; y: number; vx: number; vy: number; dead: number };

const GREEN = "0,255,156";
const RED = "255,95,87";

export const MeshCanvas = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true, running = false;
    let nodes: Node[] = [];
    let edges: [number, number][] = [];
    let packets: Packet[] = [];
    let threats: Threat[] = [];
    const bursts: { x: number; y: number; life: number }[] = [];
    const pointer = { x: -9999, y: -9999 };
    let core = { x: 0, y: 0, r: 0 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      core = { x: w * 0.5, y: h * 0.5, r: Math.min(w, h) * 0.17 };

      // Jittered grid of nodes, keeping the core clear
      nodes = [];
      const step = Math.max(70, Math.min(w, h) / 6);
      let seed = 11;
      const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
      for (let y = step * 0.5; y < h; y += step * 0.86) {
        for (let x = step * 0.5; x < w; x += step) {
          const nx = x + (rnd() - 0.5) * step * 0.6;
          const ny = y + (rnd() - 0.5) * step * 0.5;
          if (Math.hypot(nx - core.x, ny - core.y) < core.r * 1.55) continue;
          nodes.push({ x: nx, y: ny, r: 5 + rnd() * 4, phase: rnd() * Math.PI * 2 });
        }
      }
      // Connect each node to its 2 nearest neighbours
      const set = new Set<string>();
      edges = [];
      nodes.forEach((n, i) => {
        nodes
          .map((m, j) => ({ j, d: Math.hypot(m.x - n.x, m.y - n.y) }))
          .filter((o) => o.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, 2)
          .forEach(({ j }) => {
            const k = i < j ? `${i}-${j}` : `${j}-${i}`;
            if (!set.has(k)) { set.add(k); edges.push([i, j]); }
          });
      });
      packets = Array.from({ length: Math.min(14, edges.length) }, (_, i) => {
        const [a, b] = edges[(i * 7) % edges.length];
        return { a, b, t: Math.random(), speed: 0.004 + Math.random() * 0.006 };
      });
      threats = [];
    };

    const spawnThreat = () => {
      const side = Math.floor(Math.random() * 4);
      const x = side === 0 ? -10 : side === 1 ? w + 10 : Math.random() * w;
      const y = side === 2 ? -10 : side === 3 ? h + 10 : Math.random() * h;
      const ang = Math.atan2(core.y - y, core.x - x);
      const sp = 1.1 + Math.random() * 0.8;
      threats.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, dead: 0 });
    };

    const hex = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k - Math.PI / 6;
        const px = x + r * Math.cos(a), py = y + r * Math.sin(a);
        k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath();
    };

    let last = 0, spawnAcc = 0, time = 0;
    const frame = (now: number) => {
      const dt = Math.min(50, now - (last || now)); last = now; time += dt;
      ctx.clearRect(0, 0, w, h);

      // edges
      ctx.lineWidth = 1;
      for (const [a, b] of edges) {
        const A = nodes[a], B = nodes[b];
        const near = Math.min(Math.hypot(A.x - pointer.x, A.y - pointer.y), Math.hypot(B.x - pointer.x, B.y - pointer.y));
        const o = near < 160 ? 0.45 : 0.16;
        ctx.strokeStyle = `rgba(${GREEN},${o})`;
        ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      }

      // packets
      for (const p of packets) {
        p.t += p.speed * (dt / 16);
        if (p.t >= 1) {
          p.t = 0;
          const nextEdges = edges.filter(([x, y]) => x === p.b || y === p.b);
          const [x, y] = nextEdges[Math.floor(Math.random() * nextEdges.length)] || edges[0];
          p.a = p.b; p.b = x === p.b ? y : x;
        }
        const A = nodes[p.a], B = nodes[p.b];
        const px = A.x + (B.x - A.x) * p.t, py = A.y + (B.y - A.y) * p.t;
        ctx.fillStyle = `rgba(${GREEN},1)`;
        ctx.shadowColor = `rgba(${GREEN},.9)`; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }

      // nodes
      for (const n of nodes) {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        const lit = d < 120;
        const pulse = 0.5 + 0.5 * Math.sin(time / 900 + n.phase);
        hex(n.x, n.y, n.r + (lit ? 2 : 0));
        ctx.fillStyle = "#0c1015"; ctx.fill();
        ctx.lineWidth = lit ? 2 : 1.4;
        ctx.strokeStyle = `rgba(${GREEN},${lit ? 1 : 0.35 + pulse * 0.35})`;
        ctx.stroke();
      }

      // core boundary (rotating dashed ring)
      ctx.save();
      ctx.translate(core.x, core.y); ctx.rotate(time / 6000);
      ctx.setLineDash([10, 8]); ctx.lineWidth = 2;
      ctx.strokeStyle = `rgba(${GREEN},.75)`;
      ctx.beginPath(); ctx.arc(0, 0, core.r * 1.3, 0, Math.PI * 2); ctx.stroke();
      ctx.restore(); ctx.setLineDash([]);
      const glow = ctx.createRadialGradient(core.x, core.y, 0, core.x, core.y, core.r * 1.6);
      glow.addColorStop(0, "rgba(0,255,156,0.16)"); glow.addColorStop(1, "rgba(0,255,156,0)");
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(core.x, core.y, core.r * 1.6, 0, Math.PI * 2); ctx.fill();

      // threats
      spawnAcc += dt;
      if (spawnAcc > 1400 && threats.length < 4) { spawnAcc = 0; spawnThreat(); }
      for (const t of threats) {
        if (t.dead) continue;
        t.x += t.vx * (dt / 16); t.y += t.vy * (dt / 16);
        if (Math.hypot(t.x - core.x, t.y - core.y) <= core.r * 1.3) {
          t.dead = 1; bursts.push({ x: t.x, y: t.y, life: 1 });
          continue;
        }
        ctx.fillStyle = `rgba(${RED},1)`;
        ctx.shadowColor = `rgba(${RED},.9)`; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(t.x, t.y, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }
      threats = threats.filter((t) => !t.dead);
      for (const b of bursts) {
        b.life -= dt / 600;
        if (b.life <= 0) continue;
        ctx.strokeStyle = `rgba(${RED},${b.life})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(b.x, b.y, (1 - b.life) * 22 + 3, 0, Math.PI * 2); ctx.stroke();
      }
      for (let i = bursts.length - 1; i >= 0; i--) if (bursts[i].life <= 0) bursts.splice(i, 1);

      if (!reduce && visible && running) raf = requestAnimationFrame(frame);
    };

    build();
    frame(performance.now());
    const stopIdle = afterLoadIdle(() => { running = true; last = 0; if (!reduce && visible) raf = requestAnimationFrame(frame); });

    const onResize = () => { build(); if (reduce) frame(performance.now()); };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    };
    const onLeave = () => { pointer.x = pointer.y = -9999; };
    const io = new IntersectionObserver(([entry]) => {
      const was = visible; visible = entry.isIntersecting;
      if (visible && !was && !reduce && running) { last = 0; raf = requestAnimationFrame(frame); }
    });
    io.observe(canvas);
    window.addEventListener("resize", onResize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      stopIdle(); cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
};
