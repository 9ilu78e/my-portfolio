import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, ImageOff } from "lucide-react";
import { profile, projects } from "../data/siteData";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI & ML" },
  { key: "web", label: "Full-stack" },
  { key: "automation", label: "Automation" },
];

const statusStyle = (status) =>
  status === "Live"
    ? "bg-live/15 text-emerald-700 dark:text-live"
    : "bg-amber-400/15 text-amber-700 dark:text-amber-300";

function Cover({ project, className = "" }) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/15 ${className}`}
    >
      {failed ? (
        <div className="absolute inset-0 grid place-items-center text-slate-400">
          <ImageOff className="h-8 w-8" />
        </div>
      ) : (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}
      <span
        className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur ${statusStyle(
          project.status
        )} bg-white/90 dark:bg-night/80`}
      >
        {project.status}
      </span>
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  const liveLabel = project.isBot ? "Open bot" : "Live site";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className={`group surface flex overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10 ${
        featured ? "flex-col md:col-span-2 md:flex-row" : "flex-col"
      }`}
    >
      <Cover
        project={project}
        className={featured ? "aspect-[16/10] md:aspect-auto md:w-[55%]" : "aspect-[16/10]"}
      />

      <div className={`flex flex-1 flex-col p-5 sm:p-6 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{project.category}</p>
        <h3 className={`mt-1 font-display font-bold text-ink dark:text-white ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <li key={tool} className="chip !text-[11px]">
              {tool}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary dark:bg-white dark:text-ink dark:hover:bg-slate-200"
            >
              {liveLabel}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-ink transition hover:border-primary hover:text-primary dark:border-white/20 dark:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function GithubCard() {
  return (
    <motion.a
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      href={profile.socials.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex min-h-[220px] flex-col justify-between rounded-2xl border border-dashed border-slate-300 p-6 transition hover:border-primary dark:border-white/20"
    >
      <Github className="h-8 w-8 text-slate-400 transition group-hover:text-primary" />
      <div>
        <h3 className="font-display text-xl font-bold text-ink dark:text-white">More on GitHub</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Browse every repository, experiment and open-source contribution.
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          Visit profile <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((p) => filter === "all" || p.area === filter);

  return (
    <div className="section-shell">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="section-title">Projects</h2>
          <p className="section-lead">
            AI-powered systems, production web apps and bots I've designed and built end to end.
          </p>
        </div>

        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-ink"
                    : "border-slate-300 text-slate-600 hover:border-primary hover:text-primary dark:border-white/15 dark:text-slate-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={filter === "all" && project.featured}
            />
          ))}
          {filter === "all" && <GithubCard key="github-card" />}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
