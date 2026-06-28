"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", href: "#cur-top" },
  { label: "Work", href: "#cur-work" },
  { label: "Process", href: "#cur-process" },
  { label: "About", href: "#cur-contact" },
];

export default function CuriousNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const expanded = !scrolled || open;

  return (
    <div className="fixed left-1/2 top-5 z-50 -translate-x-1/2">
      {expanded ? (
        <nav
          className={`flex items-center gap-1 rounded-full px-2 py-1.5 text-sm font-medium transition-all duration-300 ${
            scrolled
              ? "bg-cred text-white shadow-lg shadow-black/10"
              : "cur-glass text-white"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="cur-mono rounded-full px-3.5 py-1.5 text-xs uppercase tracking-wider text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      ) : (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-9 w-12 items-center justify-center rounded-full bg-cred text-white shadow-lg shadow-black/10 transition-transform hover:scale-105"
        >
          <span className="-mt-1 text-lg leading-none">•••</span>
        </button>
      )}
    </div>
  );
}
