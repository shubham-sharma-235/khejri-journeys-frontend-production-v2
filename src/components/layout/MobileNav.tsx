"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileNav({ transparent, pathname }: { transparent: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      // simple focus trap
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    panelRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
          transparent ? "border-ivory/50" : "border-charcoal/15 text-forest",
        )}
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Open menu</span>
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ivory text-charcoal"
          >
            <div className="container-site flex h-[4.75rem] items-center justify-between">
              <Logo onClick={() => setOpen(false)} />
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-forest"
              >
                <X className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <m.nav
              aria-label="Mobile"
              className="container-site flex-1 overflow-y-auto pt-6 pb-10"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="divide-y divide-line border-y border-line">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <div className="flex items-center justify-between">
                      <Link href={item.href} onClick={() => setOpen(false)} className="flex-1 py-4 font-display text-[1.75rem] text-forest">
                        {item.label}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          onClick={() => setExpanded((e) => (e === item.href ? null : item.href))}
                          aria-expanded={expanded === item.href}
                          aria-controls={`sub-${item.label}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-olive"
                        >
                          <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", expanded === item.href && "rotate-180")} aria-hidden="true" />
                          <span className="sr-only">{expanded === item.href ? "Hide" : "Show"} {item.label} links</span>
                        </button>
                      )}
                    </div>
                    {item.children && (
                      <div
                        id={`sub-${item.label}`}
                        className={cn(
                          "grid transition-[grid-template-rows] duration-300 ease-(--ease-premium) motion-reduce:transition-none",
                          expanded === item.href ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                      >
                        <ul className="overflow-hidden" hidden={expanded !== item.href}>
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} onClick={() => setOpen(false)} className="block py-2.5 pl-1 text-stone hover:text-olive">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                          <li className="h-3" aria-hidden="true" />
                        </ul>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <ButtonLink href="/plan-your-trip" onClick={() => setOpen(false)} size="lg">
                  Plan Your Trip
                </ButtonLink>
                <WhatsAppButton size="lg" variant="secondary" />
              </div>
            </m.nav>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
