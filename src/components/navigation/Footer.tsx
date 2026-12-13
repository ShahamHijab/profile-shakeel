import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const c = site.clinic;
  return (
    <footer className="bg-obsidian px-5 py-14 text-sm text-bone/80 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-display text-xl text-bone">{site.name}</p>
          <p>{site.specialty}, {site.city}</p>
          <Link href="/appointments" className="mt-4 inline-block bg-cardinal px-4 py-2 text-bone">Book a consultation</Link>
        </div>
        <div>
          <p className="font-display text-bone">{c.name}</p>
          <p>{c.address}</p>
          <p>{c.hours[0].days}, {c.hours[0].time}</p>
          <a href={c.mapsUrl} className="text-champagne underline" target="_blank" rel="noopener noreferrer">Get directions on Google Maps</a>
        </div>
        <div>
          <p className="font-display text-bone">Please note</p>
          <p>
            This website is for information and does not replace medical advice. In an emergency, such as severe chest pain,
            call your local emergency service or go to the nearest hospital. Do not wait for a reply from this site.
          </p>
          <p className="mt-3">
            Appointment requests open WhatsApp with a prepared message. Nothing is stored on this website.
          </p>
        </div>
      </div>
    </footer>
  );
}
