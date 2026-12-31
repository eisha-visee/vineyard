import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import { VINEYARD_HERO, VISIT } from "@/components/vineyard-mercato/content";

export function VineyardHero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-center overflow-hidden py-24">
      <Image
        src={VINEYARD_HERO.image}
        alt={VINEYARD_HERO.alt}
        fill
        priority
        quality={100}
        sizes="max(100vw, 150vh)"
        className="object-cover object-[center_40%]"
      />
      <div aria-hidden="true" className="from-on-surface/90 via-on-surface/65 to-on-surface/25 absolute inset-0 bg-gradient-to-r" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <Eyebrow className="text-primary-container">{VINEYARD_HERO.eyebrow}</Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            {VINEYARD_HERO.titleStart}<em className="italic">{VINEYARD_HERO.titleEmphasis}</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container text-pretty">{VINEYARD_HERO.subtitle}</p>
          <div className="pt-2"><Button href={VISIT.cta.href} variant="light">{VISIT.cta.label}</Button></div>
        </div>
      </div>
    </section>
  );
}
