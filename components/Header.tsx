"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/lib/site";
import Logo from "./Logo";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header data-nav className="header">
      <div className="bar">
        <Link href="/" aria-label="NovintiX home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className={`nav${open ? " open" : ""}`}>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`nav-link${pathname === n.href ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact/" data-magnetic className="label pill">Let&rsquo;s talk</Link>
        <button className="menu-toggle label" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
