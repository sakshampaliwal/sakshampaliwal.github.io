import { motion } from "framer-motion";
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { MeshCanvas } from "./MeshCanvas";
import { profile } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease },
});

const tools = [
  "Kubernetes", "Trivy", "Terraform", "Kyverno", "Argo CD", "SonarQube", "MLflow", "Kubeflow",
  "Helm", "Semgrep", "Checkov", "GitLeaks", "OWASP ZAP", "Prometheus", "Grafana", "AWS", "GCP", "Azure",
];

export const Hero = () => (
  <section className="relative min-h-[100svh] flex flex-col pt-16 overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-70" aria-hidden />

    <div className="relative flex-1 max-w-6xl w-full mx-auto px-5 md:px-8 grid lg:grid-cols-[1.05fr_1fr] gap-10 items-center py-12">
      <div>
        <motion.p {...up(0.05)} className="label flex items-center gap-3 mb-6">
          <span className="dot-live" /> zero trust // verified
        </motion.p>

        <h1>
          <motion.span {...up(0.15)} className="block text-[clamp(2.9rem,7vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {profile.firstName}
            <br />
            <span className="text-green">{profile.lastName}</span>
          </motion.span>
          <motion.span {...up(0.3)} className="block mono font-normal mt-6 text-[0.95rem] md:text-base text-[#c9d1d9]">
            DevOps <span className="text-faint">·</span> DevSecOps <span className="text-faint">·</span> MLOps{" "}
            <span className="text-faint">·</span> Cloud Security <span className="sr-only">Engineer</span>
          </motion.span>
        </h1>

        <motion.p {...up(0.42)} className="mt-5 max-w-xl text-muted leading-relaxed text-[1.02rem]">
          I build platforms where security is part of the delivery path, not a review at the end. Hardened Kubernetes
          across AWS, GCP and Azure, pipelines that scan every commit, and MLOps that takes models from GPU training to
          production.
        </motion.p>

        <motion.div {...up(0.55)} className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            View my work <ArrowRight size={16} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
          <a href={profile.resume} download className="btn btn-ghost">
            <Download size={16} /> Resume
          </a>
        </motion.div>

        <motion.dl {...up(0.68)} className="mt-10 grid grid-cols-3 max-w-md gap-4">
          {[
            ["2+", "years in production"],
            ["3", "clouds: AWS · GCP · Azure"],
            ["7", "security tools in my stack"],
          ].map(([v, l]) => (
            <div key={l} className="border-l border-[var(--line-green)] pl-3">
              <dt className="sr-only">{l}</dt>
              <dd className="text-2xl font-semibold text-green">{v}</dd>
              <dd className="text-[0.72rem] text-muted leading-snug mt-1">{l}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2, ease }}
        className="relative aspect-square w-full max-w-[560px] mx-auto panel overflow-hidden"
      >
        <MeshCanvas className="absolute inset-0 w-full h-full" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="hex-clip w-[26%] aspect-square bg-[var(--surface)] border border-[var(--green)] flex items-center justify-center shadow-[0_0_40px_rgba(0,255,156,0.25)]">
            <ShieldCheck className="text-green w-1/2 h-1/2" strokeWidth={1.6} />
          </div>
        </div>
        <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[var(--surface-2)] to-transparent pointer-events-none" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[var(--surface)] to-transparent pointer-events-none" aria-hidden />
        <div className="absolute top-3 left-4 right-4 flex justify-between label !text-[0.62rem]">
          <span>cluster: prod</span>
          <span className="text-green">policy: enforced</span>
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex justify-between label !text-[0.62rem]">
          <span><span className="text-green">●</span> allowed</span>
          <span><span className="text-[var(--red)]">●</span> blocked at boundary</span>
        </div>
      </motion.div>
    </div>

    <div className="relative border-y border-[var(--line)] py-4 overflow-hidden" aria-label="Tools I work with">
      <div className="ticker flex w-max gap-10 mono text-sm text-faint">
        {[...tools, ...tools].map((t, i) => (
          <span key={i} aria-hidden={i >= tools.length} className="flex items-center gap-10">
            {t} <span className="text-green opacity-60">◆</span>
          </span>
        ))}
      </div>
    </div>
  </section>
);
