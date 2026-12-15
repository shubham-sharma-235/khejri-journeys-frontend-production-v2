"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/whatsapp/WhatsAppButton";
import { mainNav, overlayHeaderRoutes } from "@/config/site";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

function isActive(pathname: string, href: string) {
  const path = href.split("?")[0];
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const overlay = overlayHeaderRoutes.some((r) => r.test(pathname));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = overlay && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color,box-shadow] duration-500 ease-(--ease-premium) print:hidden",
        transparent
          ? "on-dark border-b border-transparent bg-gradient-to-b from-charcoal/45 to-transparent text-ivory"
          : "border-b border-line/80 bg-ivory/95 text-charcoal backdrop-blur-md",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[4.75rem] items-center justify-between gap-6 lg:h-[5.5rem]">
        <Logo tone={transparent ? "light" : "dark"} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors",
                      transparent ? "hover:text-white" : "hover:text-olive",
                      active && (transparent ? "text-white" : "text-olive"),
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
                    )}
                    {active && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-current" aria-hidden="true" />}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute top-full left-1/2 w-60 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-300 ease-(--ease-premium) group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="rounded-card border border-line bg-ivory p-2 text-charcoal shadow-soft">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-md px-3 py-2.5 text-[0.9rem] transition-colors hover:bg-sand/60 hover:text-forest focus-visible:bg-sand/60"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <WhatsAppButton
            iconOnly
            fallback="hide"
            ariaLabel="Chat on WhatsApp (opens in a new tab)"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors",
              transparent ? "border-ivory/50 hover:bg-ivory hover:text-forest" : "border-charcoal/15 text-forest hover:border-olive hover:text-olive",
            )}
          />
          <span className="hidden sm:block">
            <ButtonLink href="/plan-your-trip" size="sm" variant={transparent ? "light" : "primary"}>
              Plan Your Trip
            </ButtonLink>
          </span>
          <MobileNav transparent={transparent} pathname={pathname} />
        </div>
      </div>
    </header>
  );
}
