import Image from "next/image";
import { FOOTER_LINKS } from "@/components/home/content";

export function SiteFooter() {
  return (
    <footer className="bg-on-surface text-surface border-tertiary border-t py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
        <div className="flex flex-col gap-4">
          <Image
            src="/images/brand/logo-light.png"
            alt="Lost Acres Vineyard + Mercato"
            width={5597}
            height={2102}
            sizes="160px"
            className="h-16 w-auto max-w-none self-start object-contain"
          />
          <span className="font-body text-body-sm text-outline">
            80 Lost Acres Road, North Granby, CT 06060 · 860.324.9481
          </span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-label-sm hover:text-primary-container font-bold uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
