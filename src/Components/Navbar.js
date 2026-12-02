import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, FileText, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../data/siteData";

const toId = (label) => label.toLowerCase().replace(/\s+/g, "-");

const Navbar = ({ sections = [], scrollToSection = () => {} }) => {
  const [active, setActive] = useState(sections[0] || "Home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Track which section is under the top third of the viewport
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = sections[0];
      sections.forEach((label) => {
        const el = document.getElementById(toId(label));
        if (el && window.scrollY >= el.offsetTop - window.innerHeight / 3) current = label;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  // Lock page scroll behind the mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (label) => {
    setOpen(false);
    // let the menu close before scrolling so the target isn't mis-measured
    setTimeout(() => scrollToSection(label), open ? 120 : 0);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 py-2 sm:px-4 transition-all duration-300 ${
            scrolled
              ? "border-slate-200/80 bg-white/80 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-night/70"
              : "border-transparent bg-transparent"
          }`}
        >
          <button
            type="button"
            onClick={() => go(sections[0])}
            className="flex items-center gap-2.5 rounded-full pr-2"
            aria-label="Back to top"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary font-display text-sm font-bold text-white">
              <Code2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="hidden font-display text-base font-semibold text-ink dark:text-white sm:block">
              {profile.name}
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {sections.map((label) => {
              const isActive = active === label;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => go(label)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-ink dark:text-white"
                        : "text-slate-500 hover:text-ink dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-slate-900/[0.06] dark:bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to="/resume"
              className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary dark:bg-white dark:text-ink dark:hover:bg-slate-200 sm:inline-flex"
            >
              <FileText className="h-4 w-4" />
              Resume
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/70 text-ink dark:border-white/15 dark:bg-white/5 dark:text-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col bg-mist/95 px-6 pb-8 pt-5 backdrop-blur-xl dark:bg-night/95 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-semibold text-ink dark:text-white">{profile.name}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-ink dark:border-white/15 dark:text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-8 flex-1 space-y-1 overflow-y-auto">
              {sections.map((label, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.25 }}
                >
                  <button
                    type="button"
                    onClick={() => go(label)}
                    className={`w-full rounded-2xl px-4 py-3.5 text-left font-display text-2xl font-semibold transition-colors ${
                      active === label
                        ? "bg-slate-900/[0.06] text-primary dark:bg-white/10 dark:text-white"
                        : "text-ink dark:text-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-4">
              <Link to="/resume" onClick={() => setOpen(false)} className="btn-solid w-full">
                <FileText className="h-4 w-4" />
                View resume
              </Link>
              <div className="flex items-center justify-center gap-3">
                {[
                  { href: profile.socials.github, icon: Github, label: "GitHub" },
                  { href: profile.socials.linkedin, icon: Linkedin, label: "LinkedIn" },
                  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 text-ink dark:border-white/15 dark:text-white"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
