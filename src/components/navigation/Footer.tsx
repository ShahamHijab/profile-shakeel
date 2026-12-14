import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  const c = site.clinic;
  return (
    <footer className="relative overflow-hidden bg-obsidian text-sm text-bone/75">
      <svg aria-hidden viewBox="0 0 1200 80" preserveAspectRatio="none" className="h-14 w-full opacity-40">
        <path fill="none" stroke="#B99A68" strokeWidth="1" d="M0 40 H420 L440 40 L455 12 L480 68 L500 40 H760 L775 40 L790 24 L810 52 L825 40 H1200" />
      </svg>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-10 sm:px-10 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl italic text-bone">{site.name}</p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.3em] text-champagne">{site.specialty} &middot; {site.city}</p>
          <Link href="/appointments" className="btn mt-6 inline-block border border-champagne px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-champagne hover:bg-champagne hover:text-obsidian">Book a consultation</Link>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Clinic</p>
          <p className="mt-3 font-display text-xl text-bone">{c.name}</p>
          <p>{c.address}</p>
          <p>{c.hours[0].days}, {c.hours[0].time}</p>
          <a href={c.mapsUrl} className="mt-2 inline-block text-champagne underline underline-offset-4" target="_blank" rel="noopener noreferrer">Directions on Google Maps</a>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-champagne">Please note</p>
          <p className="mt-3">This website is for information and does not replace medical advice. In an emergency, such as severe chest pain, call your local emergency service or go to the nearest hospital. Do not wait for a reply from this site.</p>
          <p className="mt-3">Appointment requests open WhatsApp with a prepared message. Nothing is stored on this website.</p>
        </div>
      </div>
    </footer>
  );
}
