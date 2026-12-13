import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/site";

export const metadata: Metadata = { title: "Services", description: "Cardiology services offered at Happy Heart Clinic, Faisalabad." };

export default function Services() {
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-5xl">Services</h1>
        <ul className="mt-10 divide-y divide-obsidian/20 border-y border-obsidian/20">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="block py-6 hover:bg-white/50">
                <h2 className="font-display text-2xl">{s.title}</h2>
                <p className="mt-1 text-obsidian/80">{s.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-obsidian/70">Service descriptions are drafts awaiting the doctor&apos;s approval.</p>
      </div>
    </div>
  );
}
