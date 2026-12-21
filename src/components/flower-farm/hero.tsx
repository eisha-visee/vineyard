import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function FlowerFarmHero() {
  return (
    <section className="relative flex min-h-[640px] items-center overflow-hidden bg-secondary md:min-h-[740px]">
      <Image
        src="/images/flower-farm/flower-field-hero.png"
        alt="A late-summer field of colorful dahlias at Lost Acres Flower Farm"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-on-surface-sage/90 via-on-surface-sage/60 to-on-surface-sage/10" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 md:px-8">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <Eyebrow className="text-surface-sage">The Flower Farm</Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            Life is a little more beautiful <em className="italic">in bloom.</em>
          </h1>
          <p className="font-display text-headline-md text-surface-sage max-w-2xl text-pretty md:text-[30px] md:leading-[1.4]">
            Locally grown, seasonally inspired blooms and unforgettable Pick-Your-Own experiences in the rolling hills of North Granby, Connecticut.
          </p>
          <Button href="#pick-your-own" variant="light" withArrow>
            Explore our experiences
          </Button>
        </div>
      </div>
    </section>
  );
}
