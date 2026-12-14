import Link from "next/link";
import Story from "@/components/sections/Story";
import { site, services } from "@/data/site";

const ticker = ["Cardiology", "Echocardiography", "Angiography", "Hypertension", "Holter monitoring", "Heart failure", "Faisalabad"];
const tones = ["bg-cardinal text-bone", "bg-champagne text-obsidian", "bg-jade text-bone", "bg-blush text-obsidian", "bg-signal text-obsidian"];

function Marquee({ className }: { className: string }) {
  const row = ticker.map((t) => (
    <span key={t} className="flex items-center gap-6 px-3 font-display text-3xl font-black uppercase italic sm:text-5xl">
      {t} <span aria-hidden className="not-italic">&#10022;</span>
    </span>
  ));
  return (
    <div aria-hidden className={`overflow-hidden border-y-4 border-obsidian py-3 ${className}`}>
      <div className="marquee">{row}{row}</div>
    </div>
  );
}

export default function Home() {
  const c = site.clinic;
  return (
    <>
      <Story />
      <Marquee className="bg-signal text-obsidian" />

      <section className="on-bone relative overflow-hidden bg-bone px-5 py-24 text-obsidian sm:px-10">
        <p aria-hidden className="outline pointer-events-none absolute -top-6 left-0 select-none whitespace-nowrap font-display text-[26vw] font-black italic leading-none text-cardinal/20">Meet</p>
        <div className="relative mx-auto grid max-w-6xl gap-14 md:grid-cols-[1fr_1.2fr]">
          <div className="relative">
            <div aria-hidden className="absolute -bottom-4 -right-4 h-full w-full bg-cardinal" />
            <div aria-hidden className="absolute -left-3 -top-3 h-24 w-24 bg-champagne" />
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border-4 border-obsidian bg-blush">
              {site.portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.portrait} alt={`Portrait of ${site.name}`} className="h-full w-full object-cover object-top" />
              ) : "Portrait to be supplied"}
            </div>
            <div aria-hidden className="spin-slow absolute -right-6 top-10 flex h-28 w-28 items-center justify-center rounded-full border-4 border-obsidian bg-signal text-center text-xs font-black uppercase leading-tight">
              {site.experienceYears}+<br />years
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-cardinal">Meet your cardiologist</p>
            <h2 className="mt-2 font-display text-6xl uppercase leading-[0.9] sm:text-8xl">{site.name}</h2>
            <p className="mt-3 text-xl font-bold text-cardinal">{site.specialty}, {site.city} &nbsp;<span lang="ur" dir="rtl">{site.specialtyUrdu}</span></p>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">{site.intro}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {site.qualifications.map((q, i) => (
                <li key={q.title} className={`border-2 border-obsidian px-4 py-2 font-display text-xl font-black ${tones[i % tones.length]}`}>{q.title}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/about" className="pop border-2 border-obsidian bg-bone px-6 py-3 font-bold uppercase tracking-widest">Get to know your cardiologist</Link>
              <Link href="/appointments" className="pop border-2 border-obsidian bg-signal px-6 py-3 font-bold uppercase tracking-widest">Book a consultation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-bone bg-blush px-5 py-24 text-obsidian sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-6xl uppercase italic sm:text-8xl">Services<span className="text-cardinal">.</span></h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={`pop block h-full border-4 border-obsidian p-6 ${tones[i % tones.length]}`}>
                  <span aria-hidden className="font-display text-7xl font-black italic opacity-40">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-3xl font-black leading-tight">{s.title}</h3>
                  <p className="mt-2 opacity-90">{s.summary}</p>
                  <span className="mt-4 inline-block text-sm font-bold uppercase tracking-widest">Read more &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-jade px-5 py-24 text-bone sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-6xl uppercase sm:text-8xl">Training</h2>
          <ol className="mt-10 divide-y-4 divide-bone/30 border-y-4 border-bone/30">
            {site.qualifications.map((q, i) => (
              <li key={q.title} className="flex flex-wrap items-baseline gap-x-8 py-6">
                <span aria-hidden className="outline font-display text-7xl font-black italic text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-5xl font-black">{q.title}</span>
                <span className="text-lg text-bone/80">{q.institution || "Institution to be confirmed"}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-bone/70">Hospital affiliations, memberships and awards will be added once supplied.</p>
        </div>
      </section>

      <section className="bg-obsidian px-5 py-24 sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-6xl uppercase italic sm:text-8xl">Patients <span className="text-signal">say</span></h2>
            <Link href="/reviews" className="pop mt-8 inline-block border-2 border-bone bg-champagne px-6 py-3 font-bold uppercase tracking-widest text-obsidian">About our reviews</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="border-4 border-champagne p-4">
              <p className="font-display text-7xl font-black text-champagne sm:text-8xl">{site.google.rating}</p>
              <p className="text-sm uppercase tracking-widest">{site.google.count} Google reviews</p>
            </div>
            <div className="border-4 border-signal p-4">
              <p className="font-display text-7xl font-black text-signal sm:text-8xl">{site.shafa.rating}</p>
              <p className="text-sm uppercase tracking-widest">{site.shafa.count} on Shafa.pk</p>
            </div>
            <p className="col-span-2 text-xs text-bone/60">As of {site.google.asOf}. Ratings are reported by those platforms.</p>
          </div>
        </div>
      </section>

      <Marquee className="bg-champagne text-obsidian" />
      <section className="overflow-hidden bg-cardinal px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-[22vw] font-black uppercase italic leading-[0.8] text-bone sm:text-[16vw]">Book<span className="text-signal">.</span></h2>
          <p className="mt-6 text-lg">{c.name} &middot; {c.hours[0].days}, {c.hours[0].time} &middot; Fee {c.fee}</p>
          <Link href="/appointments" className="pop mt-6 inline-block border-2 border-obsidian bg-bone px-8 py-4 font-bold uppercase tracking-widest text-obsidian">Request through WhatsApp</Link>
        </div>
      </section>
    </>
  );
}
