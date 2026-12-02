import React from "react";
import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/siteData";

export default function Education() {
  const items = [
    ...education.map((e) => ({ ...e, icon: GraduationCap, kind: "Education" })),
    ...certifications.map((c) => ({ ...c, icon: Award, kind: "Certification" })),
  ];

  return (
    <div className="section-shell">
      <h2 className="section-title">Education</h2>
      <p className="section-lead">Formal study and certifications behind the practical work.</p>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="surface flex flex-col p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {item.kind} · {item.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink dark:text-white">{item.title}</h3>
              <p className="text-sm font-semibold text-primary dark:text-accent">{item.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.note}</p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
