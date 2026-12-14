import Link from "next/link";
import { site } from "@/data/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-3 top-3 z-50 flex items-center justify-between border-2 border-bone bg-obsidian/85 px-4 py-2 text-bone backdrop-blur sm:inset-x-6">
      <Link href="/" className="font-display text-lg font-black italic tracking-tight">
        <span className="text-signal">&#9829;</span> {site.name}
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-5 text-xs font-bold uppercase tracking-[0.18em]">
        <ul className="hidden gap-5 md:flex">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-champagne">{l.label}</Link></li>
          ))}
        </ul>
        <Link href="/appointments" className="bg-signal px-3 py-2 text-obsidian hover:bg-champagne">Book now</Link>
      </nav>
    </header>
  );
}
