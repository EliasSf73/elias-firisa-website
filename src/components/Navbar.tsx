"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cvHref } from "@/data/site";

export default function Navbar() {
  const path = usePathname();
  return (
    <nav className="mast" aria-label="Main">
      <Link href="/" className="signature" aria-label="Elias Firisa, home">
        <svg width="50" height="34" viewBox="0 0 50 34" fill="none" stroke="currentColor" aria-hidden="true">
          {[0,1,2,3,4].map(i => <path key={i} d={`M1 ${24-i*4} C17 33 17 ${-15+i*6} 25 17 S36 ${29-i*7} 49 ${9+i*4}`} />)}
        </svg>
      </Link>
      {Object.entries({"/":"Home", "/projects":"Projects", "/blog":"Writing"}).map(([href,title]) =>
        <Link key={href} href={href} aria-current={(href === "/" ? path === href : path.startsWith(href)) ? "page" : undefined}>{title}</Link>
      )}
      <Link href={cvHref}>CV</Link>
    </nav>
  );
}
