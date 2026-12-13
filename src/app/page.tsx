import Link from "next/link";
import Story from "@/components/sections/Story";
import { site, services } from "@/data/site";

export default function Home() {
  const c = site.clinic;
  return (
    <>
      <Story />

      <section className="on-bone bg-bone px-5 py-24 text-obsidian sm:px-10">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="flex aspect-[4/5] items-center justify-center overflow-hidden border border-obsidian/20 bg-obsidian/5 text-center text-sm text-obsidian/70">
            {site.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={site.portrait} alt={`Portrait of ${site.name}`} className="h-full w-full object-cover object-top" />
            ) : (
              "Portrait to be supplied by Dr. Shakeel Ahmad"
            )}
          </div>
          <div>
            <h2 className="font-display text-4xl sm:text-5xl">{site.name}</h2>
            <p className="mt-2 text-lg text-cardinal">{site.specialty}, {site.city} &nbsp;<span lang="ur" dir="rtl">{site.specialtyUrdu}</span></p>
            <p className="mt-6 max-w-prose leading-relaxed">{site.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {site.qualifications.map((q) => <li key={q.title} className="font-display text-xl">{q.title}</li>)}
              <li className="text-obsidian/80">{site.experienceYears} years in cardiology</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="border border-obsidian px-5 py-3">Get to know your cardiologist</Link>
              <Link href="/appointments" className="bg-cardinal px-5 py-3 text-bone">Book a consultation</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-bone bg-[#e0d6c9] px-5 py-24 text-obsidian sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl">Services</h2>
          <ul className="mt-10 grid gap-px bg-obsidian/20 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.slug} className="bg-bone">
                <Link href={`/services/${s.slug}`} className="block p-6 hover:bg-white/60">
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="mt-2 text-obsidian/80">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-bone bg-bone px-5 py-24 text-obsidian sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl">Training</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {site.qualifications.map((q) => (
              <li key={q.title} className="border-t-2 border-cardinal pt-3">
                <p className="font-display text-2xl">{q.title}</p>
                <p className="text-obsidian/80">{q.institution || "Institution to be confirmed"}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-obsidian/70">Hospital affiliations, memberships and awards will be added once supplied.</p>
        </div>
      </section>

      <section className="bg-obsidian px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl">Patient experiences</h2>
          <p className="mt-4 max-w-prose text-bone/80">
            Rated {site.google.rating} out of 5 from {site.google.count} reviews on Google, and {site.shafa.rating} from {site.shafa.count} on Shafa.pk (as of {site.google.asOf}).
          </p>
          <Link href="/reviews" className="mt-6 inline-block border border-bone px-5 py-3">Read about reviews</Link>
        </div>
      </section>

      <section className="bg-cardinal px-5 py-24 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl">Request a consultation</h2>
          <p className="mt-4">{c.name}, {c.hours[0].days}, {c.hours[0].time}. Consultation fee {c.fee}.</p>
          <Link href="/appointments" className="mt-6 inline-block bg-bone px-6 py-3 text-obsidian">Request through WhatsApp</Link>
        </div>
      </section>
    </>
  );
}
