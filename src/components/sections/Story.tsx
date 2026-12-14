"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hotspots } from "@/data/site";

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

function Anatomy({ onSelect }: { onSelect: (id: string) => void }) {
  const [active, setActive] = useState(hotspots[0].id);
  const current = hotspots.find((h) => h.id === active)!;
  return (
    <div className="pointer-events-auto w-full max-w-sm bg-obsidian/80 p-5 backdrop-blur" role="region" aria-label="Heart anatomy guide">
      <ul className="flex flex-wrap gap-2">
        {hotspots.map((h) => (
          <li key={h.id}>
            <button type="button" aria-pressed={h.id === active} onClick={() => { setActive(h.id); onSelect(h.id); }}
              className={`px-3 py-1.5 text-sm ${h.id === active ? "bg-cardinal text-bone" : "border border-bone/30 text-bone/80 hover:border-champagne"}`}>
              {h.label}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm leading-relaxed" aria-live="polite"><span className="font-display text-base text-champagne">{current.label}. </span>{current.text}</p>
    </div>
  );
}

const captions = [
  { max: 0.25, text: "A heart beats about once a second, every day of your life." },
  { max: 0.55, text: "Four chambers, four valves, and a set of vessels that keep blood moving." },
  { max: 0.85, text: "Open it up and the structure becomes clear." },
  { max: 1.01, text: "Behind every heart is a person." },
];

export default function Story() {
  const [mode, setMode] = useState<Mode>("pending");
  const [p, setP] = useState(0);
  const wrap = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const active = useRef<string>(hotspots[0].id);
  const onSelect = useCallback((id: string) => { active.current = id; }, []);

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

  const caption = captions.find((c) => p < c.max)!;
  const showAnatomy = mode === "static" || (p > 0.5 && p < 0.88);

  return (
    <section ref={wrap} aria-label="Heart introduction" className="relative bg-obsidian text-bone" style={{ height: mode === "3d" ? "500vh" : "auto" }}>
      <div className={mode === "3d" ? "sticky top-0 h-screen overflow-hidden" : "relative min-h-screen"}>
        <div ref={box} className="absolute inset-0">
          {mode === "3d" && <HeartCanvas progress={progress} active={active} mobile={mobile} />}
          {mode === "static" && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#651D2A55,transparent_60%)]" />}
        </div>

        <div className="pointer-events-none relative z-10 flex h-full min-h-screen flex-col justify-between px-5 pb-10 pt-28 sm:px-10">
          <div style={{ opacity: mode === "3d" ? Math.max(0, 1 - p * 5) : 1 }}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-champagne">Fig. 01 &middot; The human heart &middot; Faisalabad</p>
            <h1 className="max-w-5xl font-display text-6xl font-black uppercase leading-[0.88] sm:text-8xl lg:text-9xl">
              Every <em className="text-signal">heartbeat</em> tells a <span className="outline text-bone">story.</span>
            </h1>
            <p className="mt-5 max-w-md text-bone/85">Dr. Shakeel Ahmad, consultant cardiologist in Faisalabad.</p>
          </div>

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-sm border-l-4 border-signal pl-4 font-display text-2xl font-bold italic text-bone" aria-live="off">{mode === "3d" ? caption.text : captions[1].text}</p>
            {showAnatomy && <Anatomy onSelect={onSelect} />}
          </div>
        </div>

        <svg aria-hidden viewBox="0 0 1200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-28 z-0 h-16 w-full opacity-60">
          <path className="ecg" fill="none" stroke="#E8404F" strokeWidth="3" d="M0 40 H300 L330 40 L350 8 L380 72 L405 40 H620 L640 40 L660 20 L685 60 L705 40 H1200" />
        </svg>
        {mode === "3d" && p < 0.05 && (
          <p className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-sm text-bone/70">Scroll to open the heart</p>
        )}
        {mode === "static" && (
          <div className="pointer-events-auto absolute bottom-10 right-10 hidden md:block">
            <Link href="/appointments" className="bg-cardinal px-5 py-3">Book a consultation</Link>
          </div>
        )}
      </div>
    </section>
  );
}
