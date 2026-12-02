import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { heroFacts, profile } from "../data/siteData";

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero({ onGetInTouch = () => {}, onSeeProjects = () => {} }) {
  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-5 pb-16 pt-32 text-center sm:px-8 lg:pt-28">
      <motion.div initial="hidden" animate="show" className="flex w-full flex-col items-center">
        <motion.p
          variants={rise}
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
        >
          <MapPin className="h-3.5 w-3.5 text-primary" />
          {profile.location}
        </motion.p>

        <motion.h1
          variants={rise}
          custom={1}
          className="mt-6 font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-tight text-ink dark:text-white sm:text-7xl xl:text-[5.4rem]"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          variants={rise}
          custom={2}
          className="mt-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl"
        >
          Software developer &amp; AI engineer
        </motion.p>

        <motion.p
          variants={rise}
          custom={3}
          className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
        >
          I build full-stack web apps and machine-learning systems, from a face-recognition attendance
          platform to Telegram and WhatsApp bots that run on their own.
        </motion.p>

        <motion.div variants={rise} custom={4} className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={onSeeProjects} className="btn-solid">
            See my work
            <ArrowDown className="h-4 w-4" />
          </button>
          <button type="button" onClick={onGetInTouch} className="btn-ghost">
            Get in touch
          </button>
        </motion.div>

        <motion.div variants={rise} custom={5} className="mt-10 flex flex-col items-center gap-7">
          <dl className="flex flex-wrap justify-center gap-x-8 gap-y-5">
            {heroFacts.map((f) => (
              <div key={f.label} className="min-w-[7rem]">
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-3xl font-bold text-ink dark:text-white">{f.value}</dd>
                <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {f.label}
                </p>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-center gap-2">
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
                className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white/60 text-slate-700 transition hover:border-primary hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
