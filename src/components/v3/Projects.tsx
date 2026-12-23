import { ArrowUpRight, GitBranch } from "lucide-react";
import { projects } from "@/data/content";
import { SectionHead, Reveal } from "./SectionHead";

const SECURITY = new Set(["Trivy", "SonarQube", "ESLint", "Calico", "CRI-O", "Kyverno"]);

const repoName = (link: string) => {
  const m = link.match(/github\.com\/([^/]+\/[^/]+)/);
  return m ? m[1] : "sakshampaliwal";
};

export const Projects = () => (
  <section id="projects" className="relative py-20 md:py-28 border-t border-[var(--line)]">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionHead
        n="05"
        label="projects"
        title={<>Built, scanned, <span className="text-green">shipped.</span></>}
        sub="Open-source work you can read line by line on GitHub."
      />
      <div className="grid lg:grid-cols-3 gap-5">
        {projects.map((p, i) => {
          const sec = p.technologies.filter((t) => SECURITY.has(t));
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="panel panel-glow h-full p-6 flex flex-col group">
                <div className="flex items-center justify-between mono text-[0.72rem] text-faint">
                  <span className="flex items-center gap-2 truncate"><GitBranch size={13} /> {repoName(p.link)}</span>
                  <ArrowUpRight size={16} className="text-muted group-hover:text-[var(--green)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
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
              </a>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
