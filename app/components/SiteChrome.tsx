"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  ["/about", "About"], ["/teams", "Teams"], ["/projects", "Projects"], ["/media", "Media"], ["/join", "Join"], ["/contact", "Contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <>
    <header className="site-header">
      <Link className="brand navbar-wordmark" href="/"><img src="/media/endeavour-mark.png" alt="" /><span>endeavour rockets</span></Link>
      <nav className="page-nav" aria-label="Main navigation">{links.map(([href,label]) => <Link className={pathname === href ? "active" : ""} href={href} key={href}>{label}</Link>)}</nav>
      <Link className="header-cta" href="/join">JOIN THE MISSION ↗</Link>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    </header>
    {open && <nav className="mobile-menu" aria-label="Mobile navigation">{links.map(([href,label]) => <Link onClick={() => setOpen(false)} href={href} key={href}>{label}</Link>)}</nav>}
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer"><Link className="brand" href="/"><img src="/media/endeavour-mark.png" alt="" /><span>ENDEAVOUR</span></Link><p>THE UNIVERSITY OF EDINBURGH<br/>STUDENT AEROSPACE TEAM</p><div><Link href="/about">About</Link><Link href="/teams">Teams</Link><Link href="/projects">Projects</Link><Link href="/media">Media</Link><Link href="/join">Join</Link><Link href="/contact">Contact</Link></div><p className="copyright">© 2026 ENDEAVOUR ROCKETS</p></footer>;
}
