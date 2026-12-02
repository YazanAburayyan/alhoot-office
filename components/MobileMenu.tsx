"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { nav } from "@/lib/site";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-lg text-ink transition-colors hover:bg-tint lg:hidden"
      >
        <FontAwesomeIcon icon={open ? faXmark : faBars} aria-hidden="true" />
      </button>
      <nav
        id="mobile-nav"
        aria-label="القائمة الرئيسية"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b border-divider bg-white px-6 pb-3 shadow-[0_12px_24px_-16px_rgba(0,0,0,0.25)] md:px-10 lg:hidden"
      >
        <ul className="flex flex-col pt-1">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[44px] items-center px-1 text-base font-semibold no-underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
