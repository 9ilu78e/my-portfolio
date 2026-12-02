import React from "react";
import { motion } from "framer-motion";
import { Bot, Brain, Database, LayoutDashboard, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data/siteData";

const icons = {
  "AI & Machine Learning": Brain,
  Frontend: LayoutDashboard,
  Backend: Server,
  Databases: Database,
  "Automation & Bots": Bot,
  "Tools & Deployment": Wrench,
};

export default function Skills() {
  return (
    <div className="section-shell">
      <h2 className="section-title">Skills</h2>
      <p className="section-lead">
        The tools I reach for across machine learning, full-stack development and automation.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.title] || Wrench;
          const isAI = i === 0;
          return (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.07, duration: 0.5 }}
              className={`surface p-6 ${
                isAI ? "border-primary/40 bg-gradient-to-br from-primary/[0.08] via-transparent to-secondary/[0.08] dark:border-primary/40 sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl ${
                    isAI
                      ? "bg-gradient-to-br from-primary to-secondary text-white"
                      : "bg-slate-900/5 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink dark:text-white">{group.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
