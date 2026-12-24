import { Mail, Linkedin, Github, GraduationCap, FileText } from "lucide-react";
import { profile, skillGroups, education, openTo } from "@/data/content";
import { SectionHead, Reveal } from "./SectionHead";

export const Stack = () => (
  <section id="stack" className="relative py-20 md:py-28 border-t border-[var(--line)]">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionHead n="06" label="tools" title={<>Tools I <span className="text-green">trust.</span></>} sub="What I use day to day, grouped by where it fits." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.06}>
            <div className="panel p-5 h-full">
              <p className="label !text-[0.68rem] text-green flex items-center gap-2">
                <span className="hex-clip w-2 h-2 bg-[var(--green)]" aria-hidden /> {g.title}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export const Contact = () => (
  <section id="contact" className="relative py-20 md:py-28 border-t border-[var(--line)] overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
    <div className="relative max-w-6xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
      <div>
        <SectionHead
          n="07"
          label="contact"
          title={<>Let's build something <span className="text-green">secure.</span></>}
          sub={`Based in ${profile.location}. Open to ${openTo.join(", ").toLowerCase()} roles.`}
        />
        <Reveal>
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 px-4 h-10 bg-[var(--surface-2)] border-b border-[var(--line)]">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" /><span className="w-3 h-3 rounded-full bg-[#febc2e]" /><span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="mono text-[0.72rem] text-faint ml-3">saksham@secops: ~</span>
            </div>
            <div className="p-5 md:p-6 mono text-[0.85rem] leading-7">
              <p><span className="text-green">❯</span> whoami</p>
              <p className="text-[#c9d1d9]">{profile.firstName} {profile.lastName} — {profile.role}</p>
              <p className="mt-2"><span className="text-green">❯</span> cat availability.txt</p>
              <p className="text-[#c9d1d9]">{openTo.join(" · ")}</p>
              <p className="mt-2"><span className="text-green">❯</span> ./contact --secure</p>
              <p className="text-green cursor">connection established</p>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="space-y-3 lg:mt-[10.5rem]">
          {[
            { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { icon: Linkedin, label: "LinkedIn", value: "in/saksham-paliwal", href: profile.linkedin },
            { icon: Github, label: "GitHub", value: "sakshampaliwal", href: profile.github },
            { icon: FileText, label: "Resume", value: "Download PDF", href: profile.resume },
          ].map(({ icon: Icon, label, value, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "me noopener noreferrer" : undefined} download={label === "Resume" || undefined}
              className="panel panel-glow flex items-center gap-4 p-4 group">
              <span className="hex-clip w-11 h-11 bg-[rgba(0,255,156,0.1)] flex items-center justify-center shrink-0">
                <Icon size={18} className="text-green" />
              </span>
              <span className="min-w-0">
                <span className="label !text-[0.62rem] block">{label}</span>
                <span className="text-[0.95rem] truncate block group-hover:text-[var(--green)] transition-colors">{value}</span>
              </span>
            </a>
          ))}
          <div className="panel flex items-center gap-4 p-4">
            <span className="hex-clip w-11 h-11 bg-[rgba(61,214,245,0.1)] flex items-center justify-center shrink-0">
              <GraduationCap size={18} className="text-cyan" />
            </span>
            <span>
              <span className="label !text-[0.62rem] block">{education.years}</span>
              <span className="text-[0.95rem] block">{education.degree}</span>
              <span className="text-[0.8rem] text-muted block">{education.focus} · {education.school}</span>
            </span>
          </div>
        </div>
      </Reveal>
    </div>

    <footer className="relative max-w-6xl mx-auto px-5 md:px-8 mt-24 pt-8 border-t border-[var(--line)] flex flex-col md:flex-row gap-3 justify-between label !text-[0.65rem]">
      <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
      <span className="text-green">secure by default · automated by design</span>
    </footer>
  </section>
);
