"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { NAV_LINKS } from "@/components/home/content";

const SCROLL_THRESHOLD = 24;

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300 ${
        solid
          ? "bg-surface border-outline-variant"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Logo light={!solid} />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`font-body text-label-sm border-b-2 py-1 font-bold uppercase transition-colors duration-200 ${
                  active
                    ? solid
                      ? "border-tertiary text-on-surface"
                      : "border-on-primary text-on-primary"
                    : solid
                      ? "text-on-surface hover:text-tertiary border-transparent"
                      : "text-on-primary hover:text-on-primary/70 border-transparent"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden ${
              solid
                ? "border-outline-variant text-on-surface hover:border-primary hover:text-primary"
                : "border-on-primary/50 text-on-primary hover:border-on-primary"
            }`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-outline-variant bg-surface border-t px-5 py-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col items-start gap-4">
            {NAV_LINKS.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`font-body text-label-lg text-on-surface border-b-2 py-1 font-bold uppercase ${
                    active ? "border-tertiary" : "border-transparent"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
