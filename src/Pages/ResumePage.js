import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import ThemeToggle from "../Components/ThemeToggle";
import ResumePreview from "../resume/ResumePreview";
import { profile } from "../data/siteData";

const PAPER_PX = (595.28 * 96) / 72; // A4 width in CSS px

export default function ResumePage() {
  const wrapRef = useRef(null);
  const paperRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(1123);
  const [state, setState] = useState("idle"); // idle | working | error

  // Scale the A4 sheet to fit any screen width (phones included) without reflowing it
  useLayoutEffect(() => {
    const fit = () => {
      if (!wrapRef.current) return;
      const avail = wrapRef.current.clientWidth;
      setScale(Math.min(1, avail / PAPER_PX));
      if (paperRef.current) setHeight(paperRef.current.offsetHeight);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrapRef.current);
    if (document.fonts?.ready) document.fonts.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.title = `${profile.name} | Resume`;
  }, []);

  const download = async () => {
    setState("working");
    try {
      // The PDF engine is large, so it only loads when someone actually downloads
      const [{ pdf }, { default: ResumeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("../resume/ResumeDocument"),
      ]);
      const blob = await pdf(<ResumeDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${profile.name.replace(/\s+/g, "-")}-Resume.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setState("idle");
    } catch (err) {
      console.error("Resume PDF failed:", err);
      setState("error");
    }
  };

  return (
    <div className="page-bg relative min-h-screen overflow-x-clip">
      <div className="aurora" aria-hidden="true" />
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-mist/80 backdrop-blur-xl dark:border-white/10 dark:bg-black/80">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-primary dark:text-white">
            <ArrowLeft className="h-4 w-4" />
            Portfolio
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={download}
              disabled={state === "working"}
              className="btn-solid disabled:cursor-wait disabled:opacity-70"
            >
              {state === "working" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {state === "working" ? "Preparing PDF…" : "Download PDF"}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-3 py-8 sm:px-6 sm:py-12">
        {state === "error" && (
          <p role="alert" className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
            Couldn't create the PDF. Please try again, or use your browser's Print → Save as PDF.
          </p>
        )}
        <div ref={wrapRef} className="mx-auto w-full" style={{ maxWidth: PAPER_PX }}>
          <div style={{ height: height * scale }}>
            <div ref={paperRef} style={{ width: PAPER_PX, transform: `scale(${scale})`, transformOrigin: "top left" }}>
              <ResumePreview />
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
          Preview shows the full content; the PDF paginates it onto A4 pages.
        </p>
      </main>
    </div>
  );
}
