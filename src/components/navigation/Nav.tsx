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
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 text-bone mix-blend-normal sm:px-10">
      <Link href="/" className="font-display text-lg tracking-wide">{site.name}</Link>
      <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
        <ul className="hidden gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-champagne">{l.label}</Link></li>
          ))}
        </ul>
        <Link href="/appointments" className="bg-cardinal px-4 py-2 text-bone hover:bg-[#7a2434]">Book a consultation</Link>
      </nav>
    </header>
  );
}
