import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "@/data/site";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.summary } : {};
}

export default async function ServicePage({ params }: { params: Params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <div className="on-bone min-h-screen bg-bone px-5 pb-24 pt-32 text-obsidian sm:px-10">
      <article className="mx-auto max-w-3xl">
        <h1 className="font-display text-5xl">{s.title}</h1>
        <p className="mt-6 leading-relaxed">{s.body}</p>
        <h2 className="mt-10 font-display text-2xl">What this includes</h2>
        <ul className="mt-3 list-disc pl-5">{s.includes.map((i) => <li key={i}>{i}</li>)}</ul>
        <p className="mt-10 border-l-2 border-cardinal pl-3 text-sm">General information only. It does not replace medical advice. Draft text awaiting the doctor&apos;s review.</p>
        <Link href="/appointments" className="mt-8 inline-block bg-cardinal px-6 py-3 text-bone">Book a consultation</Link>
      </article>
    </div>
  );
}
