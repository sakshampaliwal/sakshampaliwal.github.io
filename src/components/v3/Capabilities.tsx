import { ShieldCheck, Lock, BrainCircuit, Layers } from "lucide-react";
import { SectionHead, Reveal } from "./SectionHead";

const pillars = [
  {
    icon: ShieldCheck,
    tag: "devsecops",
    title: "DevSecOps",
    body: "Security gates built into CI/CD: SAST, secret scanning, IaC checks and image scanning, with quality gates that fail the build instead of filing a ticket.",
    tools: ["SonarQube", "Semgrep", "GitLeaks", "Checkov", "Trivy", "OWASP ZAP"],
  },
  {
    icon: Lock,
    tag: "cloud security",
    title: "Cloud & Kubernetes Security",
    body: "Hardened clusters on EKS, AKS and GKE. Policy-as-code admission control, network policies, least-privilege access and minimal container images.",
    tools: ["Kyverno", "Calico", "CRI-O", "EKS", "AKS", "GKE"],
  },
  {
    icon: BrainCircuit,
    tag: "mlops",
    title: "MLOps",
    body: "End-to-end pipelines for GPU-accelerated model training and production deployment, with experiment tracking, data versioning and orchestration.",
    tools: ["MLflow", "Kubeflow", "DVC", "Dagster", "SageMaker"],
  },
  {
    icon: Layers,
    tag: "platform",
    title: "Platform & Reliability",
    body: "Multi-cloud infrastructure as code, reusable Helm templates, GitOps delivery and an observability stack that alerts before users notice.",
    tools: ["Terraform", "Helm", "Argo CD", "Prometheus", "Grafana", "Loki"],
  },
];

export const Capabilities = () => (
  <section id="capabilities" className="relative py-20 md:py-28 border-t border-[var(--line)]">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionHead
        n="02"
        label="capabilities"
        title={<>Four disciplines, <span className="text-green">one platform.</span></>}
        sub="What I own end to end, and the tools I use to do it."
      />
      <div className="grid md:grid-cols-2 gap-5">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="panel panel-glow h-full p-7 md:p-8 relative overflow-hidden group">
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[rgba(0,255,156,0.06)] blur-2xl group-hover:bg-[rgba(0,255,156,0.12)] transition-colors" aria-hidden />
                <div className="flex items-center justify-between">
                  <div className="hex-clip w-12 h-12 bg-[rgba(0,255,156,0.1)] flex items-center justify-center">
                    <Icon className="text-green" size={22} strokeWidth={1.7} />
                  </div>
                  <span className="label !text-[0.62rem]">{p.tag}</span>
                </div>
                <h3 className="mt-6 text-xl md:text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{p.body}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tools.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
