import React from "react";
import { motion } from "framer-motion";
import { Check, GraduationCap, MapPin } from "lucide-react";
import { aboutParagraphs, education, principles, profile } from "../data/siteData";

const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
};

export default function About() {
  const degree = education[0];

  return (
    <div className="section-shell">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <motion.div {...fade}>
          <h2 className="section-title">About me</h2>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {aboutParagraphs.map((p) => (
              <p key={p} className="max-w-prose">
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.aside {...fade} transition={{ ...fade.transition, delay: 0.1 }} className="space-y-5">
          <div className="surface p-6">
            <h3 className="font-display text-lg font-semibold text-ink dark:text-white">How I work</h3>
            <ul className="mt-4 space-y-3">
              {principles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface space-y-4 p-6 text-sm">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 h-5 w-5 flex-none text-primary" />
              <div>
                <p className="font-semibold text-ink dark:text-white">{degree.title}</p>
                <p className="text-slate-500 dark:text-slate-400">
                  {degree.org}, {degree.period}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-none text-primary" />
              <p className="font-semibold text-ink dark:text-white">{profile.location}</p>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
