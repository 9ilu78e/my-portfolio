import React from "react";
import { motion } from "framer-motion";
import { experience } from "../data/siteData";

export default function Experience() {
  return (
    <div className="section-shell">
      <h2 className="section-title">Experience</h2>
      <p className="section-lead">Where I've worked and what I've been building.</p>

      <ol className="relative mt-12 space-y-6 border-l border-slate-300/80 pl-6 dark:border-white/15 sm:pl-10">
        {experience.map((job, i) => (
          <motion.li
            key={`${job.role}-${job.org}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="relative"
          >
            <span className="absolute -left-[1.95rem] top-7 h-3 w-3 rounded-full border-2 border-mist bg-primary ring-4 ring-primary/20 dark:border-night sm:-left-[2.95rem]" />
            <div className="surface p-6 sm:p-7">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-xl font-bold text-ink dark:text-white">{job.role}</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{job.period}</p>
              </div>
              <p className="mt-1 text-sm font-semibold text-primary dark:text-accent">{job.org}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
