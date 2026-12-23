import { experiences } from "@/data/content";
import { SectionHead, Reveal } from "./SectionHead";

/** Short stable hex id per role, styled like a commit hash. */
const hash = (s: string) => {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
};

export const Experience = () => (
  <section id="experience" className="relative py-20 md:py-28 border-t border-[var(--line)]">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionHead
        n="04"
        label="experience"
        title={<>The <span className="text-green">audit log.</span></>}
        sub="Where I've worked and what I shipped there."
      />

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--green)] via-[var(--line-green)] to-transparent" aria-hidden />
        <ol className="space-y-10">
          {experiences.map((e, i) => (
            <li key={e.company} className="relative pl-10">
              <span
                className={`absolute left-0 top-2 w-[15px] h-[15px] hex-clip ${i === 0 ? "bg-[var(--green)] shadow-[0_0_14px_var(--green)]" : "bg-[var(--line-green)]"}`}
                aria-hidden
              />
              <Reveal>
                <article className="panel panel-glow p-6 md:p-8">
                  <div className="mono text-[0.75rem] text-faint flex flex-wrap gap-x-4 gap-y-1">
                    <span>commit <span className="text-[var(--amber)]">{hash(e.company + e.title)}</span></span>
                    <span>{e.period}</span>
                    <span>{e.location}</span>
                    {i === 0 && <span className="text-green">HEAD → current</span>}
                  </div>
                  <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-tight">
                    {e.title} <span className="text-muted font-normal">@ {e.company}</span>
                  </h3>
                  {"clients" in e && e.clients && <p className="mono text-[0.75rem] text-faint mt-1">client: {e.clients}</p>}
                  <ul className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-2.5">
                    {e.highlights.map((h) => (
                      <li key={h} className="text-[0.95rem] text-[#c9d1d9] leading-relaxed flex gap-3">
                        <span className="mono text-green shrink-0">[+]</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.technologies.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
