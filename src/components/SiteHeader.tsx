"use client";

import { useState } from "react";
import { InaviatorLogo } from "@/components/InaviatorLogo";

const LINKS = [
  { href: "#pillars", label: "Part 5" },
  { href: "#founder", label: "Founder's Note" },
  { href: "#readiness", label: "Readiness" },
  { href: "#pricing", label: "Pricing" },
  { href: "#audit", label: "Gap Audit" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top" aria-label="Inaviator Compliance home">
          <InaviatorLogo variant="light" />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="button button-small" href="#audit" onClick={() => setOpen(false)}>
            Request Free SMS Gap Audit
          </a>
        </nav>
      </div>
    </header>
  );
}
