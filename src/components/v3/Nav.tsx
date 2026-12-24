import { useEffect, useState } from "react";
import { Menu, X, ShieldCheck, Download } from "lucide-react";
import { profile } from "@/data/content";

const links = [
  { id: "pipeline", label: "Pipeline" },
  { id: "capabilities", label: "Capabilities" },
  { id: "mlops", label: "MLOps" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl bg-[rgba(6,8,11,0.78)] border-b border-[var(--line)]" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Saksham Paliwal, back to top">
          <span className="hex-clip w-8 h-8 bg-[rgba(0,255,156,0.12)] flex items-center justify-center">
            <ShieldCheck size={16} className="text-green" strokeWidth={2} />
          </span>
          <span className="font-semibold tracking-tight whitespace-nowrap">Saksham Paliwal</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="mono text-[0.8rem] text-muted hover:text-[var(--green)] transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <span className="flex items-center gap-2 chip chip-green">
              <span className="dot-live" /> open to work
            </span>
          </div>
          <a
            href={profile.resume}
            download
            className="flex items-center gap-1.5 mono text-[0.78rem] font-medium px-3 py-1.5 rounded-full bg-[var(--green)] text-[#00140b] hover:shadow-[0_0_18px_rgba(0,255,156,0.45)] transition-shadow"
          >
            <Download size={14} strokeWidth={2.2} /> Resume
          </a>
          <button className="md:hidden p-2" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-[var(--line)] bg-[rgba(6,8,11,0.96)] backdrop-blur-xl">
          <ul className="px-5 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={() => setOpen(false)} className="mono text-sm text-muted hover:text-[var(--green)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
