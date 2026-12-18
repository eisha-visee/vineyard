import { FOOTER_LINKS } from "@/components/home/content";

export function SiteFooter() {
  return (
    <footer className="bg-on-surface text-surface border-primary border-t py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center md:px-8">
        <div className="flex flex-col gap-1">
          <span className="font-display text-title-lg">
            Lost Acres Vineyard + Mercato
          </span>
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
