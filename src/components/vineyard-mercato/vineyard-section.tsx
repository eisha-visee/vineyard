import { Wine, GlassWater } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { VINEYARD_INTRO } from "@/components/vineyard-mercato/content";

const ICONS = { wine: Wine, glass: GlassWater } as const;

export function VineyardSection() {
  return (
    <section id="the-vineyard" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Eyebrow className="text-secondary">{VINEYARD_INTRO.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            {VINEYARD_INTRO.titleStart}<em className="italic">{VINEYARD_INTRO.titleEmphasis}</em>
          </h2>
          <div className="flex max-w-prose flex-col gap-4">
            {VINEYARD_INTRO.paragraphs.map((paragraph) => <p key={paragraph} className="font-body text-body-lg text-on-surface-variant text-pretty">{paragraph}</p>)}
          </div>
          <Button href={VINEYARD_INTRO.cta.href} withArrow>{VINEYARD_INTRO.cta.label}</Button>
        </div>
        <div id="wine-offerings" className="divide-outline-variant border-outline-variant divide-y border-y lg:col-span-6">
          {VINEYARD_INTRO.offerings.map((offering) => {
            const Icon = ICONS[offering.icon];
            return (
              <article key={offering.title} className="flex flex-col gap-2 py-8">
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" className="text-secondary size-5" />
                  <h3 className="font-display text-title-lg text-on-surface">{offering.title}</h3>
                </div>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">{offering.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
