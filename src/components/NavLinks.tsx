"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const linkClass = "underline decoration-brown underline-offset-4";

function Links({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <Link href="/experiences" className={linkClass} onClick={onNavigate}>
        experiences
      </Link>
      <a
        href="/assets/resume/Mahajan_Muskan_Resume_Full_Stack_Website.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
        onClick={onNavigate}
      >
        resume
      </a>
      <Link href="/marginalia" className={linkClass} onClick={onNavigate}>
        marginalia
      </Link>
    </>
  );
}

export default function NavLinks() {
  const [open, setOpen] = useState(false);

  // While the full-screen menu is open: close on Escape, lock page scroll.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // Close if the screen grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="shrink-0">
      {/* Desktop: inline links */}
      <nav aria-label="Main" className="hidden gap-5 font-literata text-base text-brown md:flex">
        <Links />
      </nav>

      {/* Mobile: hamburger + dropdown */}
      <div className="md:hidden">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((o) => !o)}
          className="relative z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-brown"
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 bg-cream font-literata text-3xl text-brown"
          >
            <Links onNavigate={() => setOpen(false)} />
          </nav>
        )}
      </div>
    </div>
  );
}
