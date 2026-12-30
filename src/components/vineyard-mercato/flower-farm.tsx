import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { FLOWER_FARM } from "@/components/vineyard-mercato/content";

export function FlowerFarm() {
  return (
    <section id="beyond-the-vines" className="bg-surface-container border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <Eyebrow>{FLOWER_FARM.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">{FLOWER_FARM.titleStart}<em className="italic">{FLOWER_FARM.titleEmphasis}</em>{FLOWER_FARM.titleEnd}</h2>
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">{FLOWER_FARM.description}</p>
          <p className="font-display text-headline-md text-on-surface italic">{FLOWER_FARM.signoff}</p>
          <div className="pt-2.5">
            <Button href={FLOWER_FARM.cta.href} variant="secondary" withArrow>{FLOWER_FARM.cta.label}</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {FLOWER_FARM.images.map((image) => <div key={image.src} className="bg-surface-mat border-outline-variant border p-4"><div className="relative aspect-[4/5] overflow-hidden"><Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" style={{ objectPosition: image.objectPosition }} /></div></div>)}
        </div>
      </div>
    </section>
  );
}
