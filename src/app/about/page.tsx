import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About", description: `About ${site.name}, cardiologist in ${site.city}.` };

export default function About() {
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl">{site.name}</h1>
        <p className="mt-2 text-lg text-cardinal">{site.specialty}, {site.city}</p>
        <p className="mt-8 leading-relaxed">{site.intro}</p>
        <h2 className="mt-12 font-display text-3xl">Qualifications</h2>
        <ul className="mt-4 space-y-2">
          {site.qualifications.map((q) => <li key={q.title}><strong>{q.title}</strong>{q.institution && `, ${q.institution}`}</li>)}
        </ul>
        <h2 className="mt-12 font-display text-3xl">Experience</h2>
        <p className="mt-4">{site.experienceYears} years of experience in cardiology.</p>
        <p className="mt-12 border-l-2 border-cardinal pl-3 text-sm">Draft content based on the public Shafa.pk listing. To be reviewed and approved by the doctor.</p>
      </article>
    </div>
  );
}
