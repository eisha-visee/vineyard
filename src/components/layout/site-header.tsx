"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { NAV_LINKS } from "@/components/home/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-surface border-outline-variant sticky top-0 z-30 border-b">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-sm text-on-surface hover:text-tertiary font-bold uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex">
            <Button
              href="/#plan-your-visit"
              variant="outline"
              compact
              className="whitespace-nowrap"
            >
              Plan Your Visit
            </Button>
          </div>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="border-outline-variant text-on-surface hover:border-primary hover:text-primary inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden"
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
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {[...NAV_LINKS, { label: "Plan Your Visit", href: "/#plan-your-visit" }].map(
              (link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-label-lg text-on-surface py-1 font-bold uppercase"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
