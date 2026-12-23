import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { SectionHead, Reveal } from "./SectionHead";

const steps = [
  { k: "data", label: "Data", note: "Versioned datasets", tool: "DVC" },
  { k: "train", label: "Train", note: "GPU-accelerated jobs", tool: "Kubeflow" },
  { k: "track", label: "Track", note: "Experiments & metrics", tool: "MLflow" },
  { k: "register", label: "Register", note: "Approved model versions", tool: "MLflow Registry" },
  { k: "deploy", label: "Deploy", note: "Containerised serving on K8s", tool: "Helm · Argo CD" },
  { k: "monitor", label: "Monitor", note: "Latency, drift, GPU usage", tool: "Prometheus" },
];

const R = 145, C = 200;

export const MlopsLoop = () => {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 1800);
    return () => clearInterval(id);
  }, [inView]);

  const pos = (i: number) => {
    const a = (Math.PI * 2 * i) / steps.length - Math.PI / 2;
    return { x: C + R * Math.cos(a), y: C + R * Math.sin(a) };
  };
  const arc = (active / steps.length) * 2 * Math.PI * R;

  return (
    <section id="mlops" className="relative py-20 md:py-28 border-t border-[var(--line)] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="relative max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHead
            n="03"
            label="mlops"
            title={<>Models are software. <span className="text-cyan">Ship them like it.</span></>}
            sub="I built an end-to-end MLOps pipeline for GPU-accelerated AI model training and production deployment. Same rules as any service: versioned, reviewed, observable and reversible."
          />
          <Reveal>
            <ul className="space-y-3">
              {steps.map((s, i) => (
                <li
                  key={s.k}
                  className={`flex items-center justify-between gap-4 border-b border-[var(--line)] pb-3 transition-colors ${
                    i === active ? "text-[var(--text)]" : "text-muted"
                  }`}
                >
                  <span className="mono text-sm">
                    <span className={i === active ? "text-cyan" : "text-faint"}>{String(i + 1).padStart(2, "0")}</span>{" "}
                    {s.label} <span className="text-faint">— {s.note}</span>
                  </span>
                  <span className="mono text-[0.72rem] text-faint">{s.tool}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal>
          <div ref={ref} className="relative w-full max-w-[460px] mx-auto aspect-square">
            <svg viewBox="0 0 400 400" className="w-full h-full" role="img" aria-label="MLOps lifecycle: data, train, track, register, deploy, monitor">
              <defs>
                <filter id="glowc"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              </defs>
              <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
              <circle
                cx={C} cy={C} r={R} fill="none" stroke="#3dd6f5" strokeWidth="2.5"
                strokeDasharray={`${arc} ${2 * Math.PI * R}`}
                transform={`rotate(-90 ${C} ${C})`}
                style={{ transition: "stroke-dasharray .8s ease" }}
                filter="url(#glowc)"
              />
              {steps.map((s, i) => {
                const p = pos(i);
                const on = i === active;
                const done = i < active;
                return (
                  <g key={s.k} onMouseEnter={() => setActive(i)} style={{ cursor: "pointer" }}>
                    <circle cx={p.x} cy={p.y} r={on ? 37 : 34} fill="#0c1015"
                      stroke={on ? "#3dd6f5" : done ? "rgba(61,214,245,.5)" : "rgba(255,255,255,.15)"} strokeWidth="2"
                      style={{ transition: "all .3s" }} />
                    <text x={p.x} y={p.y + 4} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10.5"
                      fill={on ? "#3dd6f5" : "#8b949e"}>{s.label}</text>
                  </g>
                );
              })}
              <text x={C} y={C - 8} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="11" fill="#5b6470" letterSpacing="3">MODEL</text>
              <text x={C} y={C + 14} textAnchor="middle" fontFamily="Geist, sans-serif" fontSize="20" fontWeight="600" fill="#e6edf3">{steps[active].label}</text>
              <text x={C} y={C + 34} textAnchor="middle" fontFamily="Geist Mono, monospace" fontSize="10" fill="#3dd6f5">{steps[active].tool}</text>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
