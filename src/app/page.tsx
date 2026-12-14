import Link from "next/link";
import Story from "@/components/sections/Story";
import { site, services } from "@/data/site";

const roman = ["I", "II", "III", "IV", "V", "VI"];
const kicker = "text-[11px] uppercase tracking-[0.4em]";

export default function Home() {
  const c = site.clinic;
  return (
    <>
      <Story />

      <p className="border-y hair bg-obsidian py-4 text-center text-[11px] uppercase tracking-[0.5em] text-champagne/80">
        Cardiology &nbsp;&#10022;&nbsp; Echocardiography &nbsp;&#10022;&nbsp; Angiography &nbsp;&#10022;&nbsp; Hypertension &nbsp;&#10022;&nbsp; Faisalabad
      </p>

      {/* Doctor */}
      <section className="on-bone relative overflow-hidden bg-bone px-6 py-28 text-obsidian sm:px-12">
        <p aria-hidden className="pointer-events-none absolute -right-10 top-4 select-none whitespace-nowrap font-display text-[28vw] italic leading-none text-cardinal/[0.06]">Shakeel</p>
        <div className="relative mx-auto grid max-w-6xl gap-16 md:grid-cols-[0.9fr_1.2fr] md:items-center">
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute -inset-4 translate-x-3 translate-y-3 rounded-t-[999px] border border-cardinal/50" />
            <div aria-hidden className="absolute -inset-8 translate-x-6 translate-y-6 rounded-t-[999px] border border-champagne/60" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-obsidian">
              {site.portrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={site.portrait} alt={`Portrait of ${site.name}`} className="h-full w-full object-cover object-top" />
              ) : null}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
            </div>
          </div>
          <div>
            <p className={`${kicker} text-cardinal`}>Your cardiologist</p>
            <h2 className="mt-4 font-display text-6xl leading-[0.95] sm:text-8xl">
              Dr. Shakeel<br /><em className="text-cardinal">Ahmad</em>
            </h2>
            <p className="mt-5 text-lg text-obsidian/80">{site.specialty}, {site.city} &nbsp;<span lang="ur" dir="rtl">{site.specialtyUrdu}</span></p>
            <p className="mt-6 max-w-prose leading-relaxed text-obsidian/85">{site.intro}</p>
            <dl className="mt-10 grid grid-cols-3 divide-x divide-obsidian/20 border-y border-obsidian/20 text-center">
              {site.qualifications.map((q) => (
                <div key={q.title} className="px-2 py-5">
                  <dt className="sr-only">Qualification</dt>
                  <dd className="font-display text-2xl">{q.title}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-obsidian/70">{site.experienceYears} years in cardiology</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/about" className="btn border border-obsidian px-6 py-3 text-[11px] uppercase tracking-[0.22em] hover:bg-obsidian hover:text-bone">Get to know your cardiologist</Link>
              <Link href="/appointments" className="btn bg-cardinal px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-bone hover:bg-obsidian">Book a consultation</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative bg-obsidian px-6 py-28 sm:px-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,#651D2A55,transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl">
          <p className={`${kicker} text-champagne`}>Care</p>
          <h2 className="mt-3 font-display text-6xl italic sm:text-8xl">Services</h2>
          <ul className="mt-14 border-b hair">
            {services.map((s, i) => (
              <li key={s.slug} className="border-t hair">
                <Link href={`/services/${s.slug}`} className="group grid items-baseline gap-x-8 gap-y-2 px-2 py-8 transition-colors hover:bg-cardinal/25 md:grid-cols-[5rem_1.2fr_1fr_2rem]">
                  <span className="font-display text-3xl italic text-champagne">{roman[i]}</span>
                  <h3 className="font-display text-3xl leading-tight sm:text-4xl">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-bone/65">{s.summary}</p>
                  <span aria-hidden className="text-2xl text-champagne transition-transform group-hover:translate-x-2">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Training */}
      <section className="on-bone bg-bone px-6 py-28 text-obsidian sm:px-12">
        <div className="mx-auto max-w-6xl">
          <p className={`${kicker} text-cardinal`}>Foundations</p>
          <h2 className="mt-3 font-display text-6xl italic sm:text-8xl">Training</h2>
          <ol className="mt-14 grid gap-0 md:grid-cols-3 md:divide-x md:divide-obsidian/20">
            {site.qualifications.map((q, i) => (
              <li key={q.title} className="py-8 md:px-8 md:first:pl-0">
                <span aria-hidden className="outline font-display text-8xl italic text-cardinal">{roman[i]}</span>
                <p className="mt-4 font-display text-4xl">{q.title}</p>
                <p className="mt-1 text-obsidian/70">{q.institution || "Institution to be confirmed"}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-obsidian/60">Hospital affiliations, memberships and awards will be added once supplied.</p>
        </div>
      </section>

      {/* Reviews */}
      <section className="relative overflow-hidden bg-cardinal px-6 py-28 sm:px-12">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 h-[42rem] w-[42rem] -translate-y-1/2 rounded-full border border-champagne/25" />
        <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-champagne/25" />
        <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className={`${kicker} text-champagne`}>Trust</p>
            <h2 className="mt-3 font-display text-6xl italic sm:text-8xl">Patient voices</h2>
            <Link href="/reviews" className="btn mt-10 inline-block border border-champagne px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-champagne hover:bg-champagne hover:text-obsidian">About our reviews</Link>
          </div>
          <div className="grid grid-cols-2 divide-x divide-champagne/30 text-center">
            <div className="px-4">
              <p className="font-display text-8xl leading-none text-champagne sm:text-9xl">{site.google.rating}</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em]">Google &middot; {site.google.count} reviews</p>
            </div>
            <div className="px-4">
              <p className="font-display text-8xl leading-none sm:text-9xl">{site.shafa.rating}</p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em]">Shafa.pk &middot; {site.shafa.count} reviews</p>
            </div>
            <p className="col-span-2 mt-8 text-xs text-bone/70">As of {site.google.asOf}. Ratings are reported by those platforms.</p>
          </div>
        </div>
      </section>

      {/* Book */}
      <section className="relative overflow-hidden bg-obsidian px-6 py-32 text-center sm:px-12">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#651D2A99,transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl">
          <p className={`${kicker} text-champagne`}>Appointments</p>
          <h2 className="mt-4 font-display text-6xl leading-[0.95] sm:text-8xl">Begin with a <em className="text-champagne">conversation.</em></h2>
          <p className="mt-8 text-bone/75">{c.name} &middot; {c.hours[0].days}, {c.hours[0].time} &middot; Fee {c.fee}</p>
          <Link href="/appointments" className="btn mt-10 inline-block bg-cardinal px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-bone hover:bg-bone hover:text-obsidian">Request through WhatsApp</Link>
        </div>
      </section>
    </>
  );
}
