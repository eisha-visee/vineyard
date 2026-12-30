import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FramedImage } from "@/components/ui/framed-image";
import { SEASONAL_OFFERINGS } from "@/components/home/content";

export function InSeason() {
  return (
    <section id="whats-in-season" className="bg-surface py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="border-outline-variant grid grid-cols-1 items-end gap-6 border-b pb-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-6">
            <Eyebrow className="text-secondary">Seasonal Happenings</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Something to <em className="italic">look forward to.</em>
            </h2>
          </div>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty lg:col-span-6">
            From the first blooms of spring to afternoons spent sipping wine,
            there&apos;s always a reason to come back to Lost Acres.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
          {SEASONAL_OFFERINGS.map((offering) => (
            <article key={offering.title} className="flex h-full flex-col">
              <FramedImage
                src={offering.image}
                alt={offering.alt}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="flex h-full flex-col justify-between gap-6 pb-6"
                caption={
                  <span className="flex flex-col gap-4">
                    <span className="flex flex-col gap-1">
                      <Eyebrow size="small" className={offering.eyebrowClass}>
                        {offering.eyebrow}
                      </Eyebrow>
                      <span className="font-display text-title-lg text-on-surface block">
                        {offering.title}
                      </span>
                    </span>
                    <span className="font-body text-body-md text-on-surface-variant block text-pretty">
                      {offering.description}
                    </span>
                    <span className="border-outline-variant block border-t pt-4">
                      <Button href={offering.href} variant="outline" compact>
                        {offering.cta}
                      </Button>
                    </span>
                  </span>
                }
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
