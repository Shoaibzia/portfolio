"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#top", label: "Summary", code: "00" },
  { href: "#skills", label: "Skills", code: "01" },
  { href: "#experience", label: "Experience", code: "02" },
  { href: "#projects", label: "Projects", code: "03" },
  { href: "#education", label: "Education", code: "04" },
  { href: "#contact", label: "Contact", code: "05" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        scrolled || open
          ? "border-line bg-ink-900/90 backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-mono text-sm tracking-widest text-paper">
          <span className="text-muted"></span> Shoaib Zia
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-center gap-2 rounded-sm px-3 py-2 font-mono text-xs tracking-wider text-paper-dim transition-colors hover:text-copper"
            >
              {/* <span className="text-[10px] text-muted group-hover:text-copper">
                {link.code}
              </span> */}
              {link.label.toUpperCase()}
            </a>
          ))}
          <a
            href="/shoaibZiaFullStack.pdf"
            download="Shoaib_Zia_CV.pdf"
            className="ml-3 rounded-sm border border-copper/60 px-3 py-2 font-mono text-xs tracking-wider text-copper transition-colors hover:bg-copper hover:text-ink-900"
          >
            RESUME ↓
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 border border-line md:hidden"
        >
          <span
            className={`h-0.5 w-5 bg-paper transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-paper transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-paper transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col border-t border-line bg-ink-900 px-6 py-3 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 border-b border-line-soft py-3 font-mono text-xs tracking-wider text-paper-dim last:border-none"
            >
              {/* <span className="text-[10px] text-muted">{link.code}</span> */}
              {link.label.toUpperCase()}
            </a>
          ))}
          <a
            href="/shoaibZiaFullStack.pdf"
            download="Shoaib_Zia_CV.pdf"
            onClick={() => setOpen(false)}
            className="mt-3 border border-copper/60 px-3 py-2 text-center font-mono text-xs tracking-wider text-copper"
          >
            RESUME ↓
          </a>
        </nav>
      )}
    </header>
  );
}
