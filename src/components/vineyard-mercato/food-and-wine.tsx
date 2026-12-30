import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { FOOD_AND_WINE } from "@/components/vineyard-mercato/content";

export function FoodAndWine() {
  return (
    <section id="food-and-wine" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <Eyebrow className="text-secondary">{FOOD_AND_WINE.eyebrow}</Eyebrow>
          <h2 id="food-menu" className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">{FOOD_AND_WINE.titleStart}<em className="italic">{FOOD_AND_WINE.titleEmphasis}</em></h2>
          <div className="flex max-w-prose flex-col gap-4">
            {FOOD_AND_WINE.paragraphs.map((paragraph) => <p key={paragraph} className="font-body text-body-lg text-on-surface-variant text-pretty">{paragraph}</p>)}
          </div>
          <div className="border-outline-variant flex w-full flex-col gap-2 border-t pt-4">
            <span className="font-body text-label-sm text-on-surface font-bold uppercase">{FOOD_AND_WINE.label}</span>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{FOOD_AND_WINE.offering}</p>
          </div>
          <Button href={FOOD_AND_WINE.cta.href} variant="outline">{FOOD_AND_WINE.cta.label}</Button>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
          <Image src={FOOD_AND_WINE.image} alt={FOOD_AND_WINE.imageAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
