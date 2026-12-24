import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import { SectionHead, Reveal } from "./SectionHead";

const SECURITY = new Set(["Trivy", "SonarQube", "ESLint", "Calico", "CRI-O", "Kyverno"]);

export const Projects = () => (
  <section id="projects" className="relative py-20 md:py-28 border-t border-[var(--line)]">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionHead
        n="05"
        label="projects"
        title={<>Built, scanned, <span className="text-green">shipped.</span></>}
        sub="Hands-on builds, scanned and shipped like production."
      />
      <div className="grid lg:grid-cols-3 gap-5">
        {projects.map((p, i) => {
          const sec = p.technologies.filter((t) => SECURITY.has(t));
          const link = "link" in p ? p.link : undefined;
          const Card = link ? "a" : "div";
          const cardProps = link ? { href: link, target: "_blank", rel: "noopener noreferrer" } : {};
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <Card {...cardProps} className={`panel h-full p-6 flex flex-col group ${link ? "panel-glow" : ""}`}>
                <div className="flex items-center justify-between mono text-[0.72rem] text-faint">
                  <span className="label !text-[0.62rem]">project {String(i + 1).padStart(2, "0")}</span>
                  {link && <ArrowUpRight size={16} className="text-muted group-hover:text-[var(--green)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />}
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.description}</p>
                <ul className="mt-4 space-y-1.5 flex-1">
                  {p.highlights.map((h) => (
                    <li key={h} className="text-[0.85rem] text-[#c9d1d9] flex gap-2">
                      <span className="text-green mono">›</span> {h}
                    </li>
                  ))}
                </ul>
                {sec.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {sec.map((t) => (
                      <span key={t} className="chip chip-green">✓ {t}</span>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.technologies.filter((t) => !SECURITY.has(t)).map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
                {link ? (
                  <span className="mt-5 mono text-[0.78rem] text-muted group-hover:text-[var(--green)] transition-colors">View on GitHub →</span>
                ) : (
                  <span className="mt-5 mono text-[0.78rem] text-faint">No public repo · walkthrough on request</span>
                )}
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
