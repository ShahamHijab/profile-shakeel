"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HeartCanvas = dynamic(() => import("@/components/3d/HeartCanvas"), { ssr: false });

type Mode = "pending" | "3d" | "static";

function detectMode(): Mode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "static";
  try {
    const c = document.createElement("canvas");
    return c.getContext("webgl2") || c.getContext("webgl") ? "3d" : "static";
  } catch {
    return "static";
  }
}

const captions = [
  { max: 0.25, text: "Before the first word, there was a rhythm." },
  { max: 0.55, text: "It has never once asked for rest." },
  { max: 0.85, text: "Look closer. Nothing about it is accidental." },
  { max: 1.01, text: "And behind every heart, a person." },
];

export default function Story() {
  const [mode, setMode] = useState<Mode>("pending");
  const [p, setP] = useState(0);
  const wrap = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const active = useRef("");
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;

  useEffect(() => setMode(detectMode()), []);

  useEffect(() => {
    if (mode !== "3d" || !wrap.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          progress.current = self.progress;
          setP(Math.round(self.progress * 100) / 100);
          if (box.current) box.current.style.opacity = String(self.progress > 0.88 ? 1 - (self.progress - 0.88) / 0.12 : 1);
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, [mode]);

  const idx = captions.findIndex((c) => p < c.max);
  const caption = captions[idx === -1 ? 3 : idx];
  const intro = mode === "3d" ? Math.max(0, 1 - p * 5) : 1;

  return (
    <section ref={wrap} aria-label="Introduction" className="relative bg-obsidian text-bone" style={{ height: mode === "3d" ? "500vh" : "auto" }}>
      <div className={mode === "3d" ? "sticky top-0 h-screen overflow-hidden" : "relative min-h-screen"}>
        <div ref={box} className="absolute inset-0">
          {mode === "3d" && <HeartCanvas progress={progress} active={active} mobile={mobile} />}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_30%,#100D10_85%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_100%,#651D2A66,transparent_55%)]" />
        <div aria-hidden className="pointer-events-none absolute inset-3 border hair sm:inset-5" />

        <svg aria-hidden viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-24 h-14 w-full opacity-50">
          <path className="ecg" fill="none" stroke="#B99A68" strokeWidth="1.5" d="M0 40 H300 L320 40 L338 8 L368 72 L392 40 H620 L640 40 L660 20 L685 60 L705 40 H1200" />
        </svg>

        <div className="pointer-events-none relative z-10 flex h-full min-h-screen flex-col justify-between px-8 pb-14 pt-28 sm:px-16">
          <div style={{ opacity: intro }}>
            <p className="mb-5 text-[11px] uppercase tracking-[0.45em] text-champagne">No. 01 &nbsp;&middot;&nbsp; The human heart</p>
            <h1 className="max-w-5xl font-display text-6xl leading-[0.95] sm:text-8xl lg:text-[9rem]">
              Every <em className="text-champagne">heartbeat</em><br />tells a story.
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-bone/70">
              Dr. Shakeel Ahmad. Consultant cardiologist, Faisalabad.
            </p>
          </div>

          <div className="flex items-end justify-between gap-8">
            <p key={idx} className="fade-in max-w-xl font-display text-3xl italic leading-snug text-bone sm:text-4xl" aria-live="off">
              {mode === "3d" ? caption.text : captions[0].text}
            </p>
            <p className="hidden text-right text-[10px] uppercase leading-loose tracking-[0.35em] text-bone/50 md:block">
              31.4504&deg; N<br />73.1350&deg; E
            </p>
          </div>
        </div>

        {mode === "3d" && (
          <>
            <div aria-hidden className="absolute right-8 top-1/2 z-10 hidden h-40 w-px -translate-y-1/2 bg-champagne/20 sm:block">
              <div className="w-px bg-champagne" style={{ height: `${p * 100}%` }} />
            </div>
            {p < 0.05 && <p className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-bone/60">Scroll</p>}
          </>
        )}
        {mode === "static" && (
          <div className="pointer-events-auto absolute bottom-14 right-16 hidden md:block">
            <Link href="/appointments" className="btn border border-champagne px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-champagne hover:bg-champagne hover:text-obsidian">Book a consultation</Link>
          </div>
        )}
      </div>
    </section>
  );
}
