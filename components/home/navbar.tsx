"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-6">
        <nav
          aria-label="Main"
          className="glass mx-auto max-w-7xl rounded-[2rem] py-2 pr-2 pl-6"
        >
          <div className="flex min-h-12 items-center justify-between gap-6">
            <Link
              href="/"
              className="rounded-md font-display italic text-xl"
              onClick={() => setOpen(false)}
            >
              {site.name}
            </Link>

            <ul className="hidden gap-1 sm:flex">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-full px-5 py-2.5 text-lg font-semibold transition-colors hover:bg-foam/15"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="min-h-12 rounded-full bg-foam/15 px-5 text-lg font-semibold sm:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>

          <div id="mobile-menu" className="sm:hidden">
            <AnimatePresence initial={false}>
              {open && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="-ml-4 overflow-hidden"
                >
                  {site.nav.map((item) => (
                    <li key={item.href} className="first:pt-2 last:pb-2">
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-xl font-semibold -outline-offset-3 hover:bg-foam/15"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </header>
    </MotionConfig>
  );
}
