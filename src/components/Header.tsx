"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-medium tracking-tight" onClick={() => setOpen(false)}>
          {site.shortName}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="py-2 text-sm text-muted transition-colors hover:text-fg">
              {item.label}
            </a>
          ))}
          <a
            href={site.resume}
            className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-fg"
          >
            Résumé
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 items-center px-2 font-mono text-xs uppercase tracking-widest md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6 md:hidden"
        >
          <ul>
            {nav.map((item, index) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  className="flex items-baseline gap-4 py-5"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                  <span className="display text-4xl">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-8">
            <a
              href={site.resume}
              className="rounded-full bg-accent px-5 py-3 text-center font-medium text-accent-ink"
              onClick={() => setOpen(false)}
            >
              Download résumé
            </a>
            <a href={`mailto:${site.email}`} className="py-2 text-center text-sm text-muted">
              {site.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
