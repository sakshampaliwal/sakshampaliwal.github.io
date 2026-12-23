import { motion } from "framer-motion";
import type { ReactNode } from "react";

export const SectionHead = ({ n, label, title, sub }: { n: string; label: string; title: ReactNode; sub?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="mb-12 md:mb-16 max-w-3xl"
  >
    <p className="label mb-4">
      <span className="text-green">{n}</span> <span className="text-faint">//</span> {label}
    </p>
    <h2 className="section-title">{title}</h2>
    {sub && <p className="mt-5 text-muted text-[1.02rem] leading-relaxed">{sub}</p>}
  </motion.div>
);

export const Reveal = ({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
