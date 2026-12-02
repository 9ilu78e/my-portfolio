import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { profile } from "../data/siteData";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  { name: "GitHub", icon: Github, url: profile.socials.github },
  { name: "LinkedIn", icon: Linkedin, url: profile.socials.linkedin },
  { name: "Twitter", icon: Twitter, url: profile.socials.twitter },
  { name: "Email", icon: Mail, url: `mailto:${profile.email}` },
];

const Footer = () => (
  <footer className="border-t border-slate-200/80 dark:border-white/10">
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-bold text-ink dark:text-white">{profile.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Software developer and AI engineer building full-stack web apps, machine-learning systems and automation.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-sm font-semibold text-ink dark:text-white">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Link to="/resume" className="text-slate-600 transition hover:text-primary dark:text-slate-400 dark:hover:text-white">
                Resume
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-display text-sm font-semibold text-ink dark:text-white">Connect</p>
          <div className="mt-4 flex gap-2.5">
            {socials.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                target={url.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={name}
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-300 text-slate-700 transition hover:border-primary hover:text-primary dark:border-white/15 dark:text-slate-300 dark:hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <a href={`mailto:${profile.email}`} className="mt-4 block break-all text-sm text-slate-600 hover:text-primary dark:text-slate-400 dark:hover:text-white">
            {profile.email}
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 font-semibold text-ink transition hover:border-primary hover:text-primary dark:border-white/15 dark:text-white"
        >
          Back to top
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
