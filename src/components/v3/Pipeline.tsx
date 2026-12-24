import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GitCommit, ScanSearch, KeyRound, FileCode2, Container, ShieldCheck, Rocket, Activity } from "lucide-react";
import { SectionHead } from "./SectionHead";

const stages = [
  { key: "commit", label: "Commit", icon: GitCommit, tools: ["Git", "GitHub Actions", "Jenkins"],
    what: "Every push triggers the pipeline. Branch protection and required checks mean nothing merges around it." },
  { key: "sast", label: "SAST", icon: ScanSearch, tools: ["SonarQube", "Semgrep"],
    what: "Static analysis on the source with quality gates. Failing the gate fails the build." },
  { key: "secrets", label: "Secrets", icon: KeyRound, tools: ["GitLeaks"],
    what: "Commits are scanned for leaked keys and tokens before they ever reach an artifact." },
  { key: "iac", label: "IaC", icon: FileCode2, tools: ["Checkov", "Terraform"],
    what: "Terraform and Kubernetes manifests are checked for misconfigurations: open ports, public buckets, root containers." },
  { key: "image", label: "Image", icon: Container, tools: ["Trivy", "Docker"],
    what: "Minimal multi-stage images, scanned for CVEs before push. Critical findings block the registry push." },
  { key: "policy", label: "Policy", icon: ShieldCheck, tools: ["Kyverno", "Calico"],
    what: "Admission policies and network policies decide what may run in the cluster and what it may talk to." },
  { key: "deploy", label: "Deploy", icon: Rocket, tools: ["Argo CD", "Helm"],
    what: "GitOps: the cluster pulls the desired state from Git. Every change is reviewed, versioned and reversible." },
  { key: "observe", label: "Observe", icon: Activity, tools: ["Prometheus", "Grafana", "OWASP ZAP"],
    what: "Metrics, dashboards and alerts in production, plus dynamic scans against running services." },
];

export const Pipeline = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (paused || !inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 2200);
    return () => clearInterval(id);
  }, [paused, inView]);

  const s = stages[active];
  const progress = (active / (stages.length - 1)) * 100;

  return (
    <section id="pipeline" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHead
          n="01"
          label="how i ship"
          title={<>Security is a <span className="text-green">gate</span>, not an audit.</>}
          sub="The delivery path I build: every stage between git push and production checks something, and a failed check stops the release."
        />

        <div ref={ref} className="panel p-5 md:p-8" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative">
            <div className="hidden md:block absolute left-[6%] right-[6%] top-7 h-[2px] bg-[var(--line)]" aria-hidden />
            <motion.div
              className="hidden md:block absolute left-[6%] top-7 h-[2px] bg-[var(--green)] shadow-[0_0_12px_var(--green)]"
              animate={{ width: `${progress * 0.88}%` }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              aria-hidden
            />
            <div className="relative grid grid-cols-4 md:grid-cols-8 gap-y-6" role="tablist" aria-label="Pipeline stages">
              {stages.map((st, i) => {
                const Icon = st.icon;
                const done = i <= active;
                return (
                  <div key={st.key} className="flex flex-col items-center">
                    <button
                      role="tab"
                      id={`stage-tab-${st.key}`}
                      aria-selected={i === active}
                      aria-controls="stage-panel"
                      aria-label={`${st.label} stage`}
                      onClick={() => setActive(i)}
                      onFocus={() => { setActive(i); setPaused(true); }}
                      className={`hex-clip w-14 h-14 flex items-center justify-center transition-all duration-300 ${
                        i === active
                          ? "bg-[var(--green)] text-[#00140b] scale-110"
                          : done
                          ? "bg-[rgba(0,255,156,0.14)] text-green"
                          : "bg-[var(--surface-2)] text-faint"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} aria-hidden />
                    </button>
                    <span aria-hidden className={`mono text-[0.72rem] mt-3 ${i === active ? "text-green" : "text-muted"}`}>{st.label}</span>
                    <span aria-hidden className="mono text-[0.6rem] text-faint">{done ? "✓ passed" : "pending"}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid md:grid-cols-[1fr_auto] gap-6 items-start border-t border-[var(--line)] pt-6"
            role="tabpanel"
            id="stage-panel"
            aria-labelledby={`stage-tab-${s.key}`}
          >
            <div>
              <p className="mono text-sm">
                <span className="text-green">stage {String(active + 1).padStart(2, "0")}</span>
                <span className="text-faint"> / {s.key}</span>
              </p>
              <p className="mt-2 text-[#c9d1d9] leading-relaxed max-w-2xl">{s.what}</p>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {s.tools.map((t) => (
                <span key={t} className="chip chip-green">{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
