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
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b hair bg-obsidian/70 px-5 py-4 text-bone backdrop-blur-md sm:px-10">
      <Link href="/" className="font-display text-xl italic tracking-tight">{site.name}</Link>
      <nav aria-label="Primary" className="flex items-center gap-8 text-[11px] font-medium uppercase tracking-[0.28em]">
        <ul className="hidden gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="text-bone/80 hover:text-champagne">{l.label}</Link></li>
          ))}
        </ul>
        <Link href="/appointments" className="btn border border-champagne px-4 py-2 text-champagne hover:bg-champagne hover:text-obsidian">Book</Link>
      </nav>
    </header>
  );
}
