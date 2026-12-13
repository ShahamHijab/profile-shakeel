import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: `Clinic location and hours for ${site.name}.` };

export default function Contact() {
  const c = site.clinic;
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl">Contact</h1>
        <h2 className="mt-10 font-display text-3xl">{c.name}</h2>
        <p className="mt-2">{c.address}</p>
        <p className="mt-4">{c.hours[0].days}: {c.hours[0].time}. Closed {c.closed}.</p>
        <p className="mt-2">Consultation fee: {c.fee}</p>
        <a href={c.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block bg-cardinal px-5 py-3 text-bone">Get directions</a>
        <p className="mt-10 text-sm text-obsidian/70">Address, hours and fee come from the public Shafa.pk listing and await confirmation by the clinic. In an emergency, call your local emergency service.</p>
      </div>
    </div>
  );
}
