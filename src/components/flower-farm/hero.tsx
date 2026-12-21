import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function FlowerFarmHero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-center overflow-hidden py-24">
      <Image
        src="/images/home/hero-tulips.webp"
        alt="Rows of pink and red tulips in raised wooden beds beneath tall trees at Lost Acres Flower Farm"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_58%] md:object-[center_64%]"
      />
      <div
        aria-hidden="true"
        className="from-on-surface/90 via-on-surface/60 to-on-surface/15 absolute inset-0 bg-gradient-to-r"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <Eyebrow className="text-primary-container">The Flower Farm</Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            Life is a little more beautiful <em className="italic">in bloom.</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container max-w-2xl text-pretty">
            Locally grown, seasonally inspired blooms and unforgettable Pick-Your-Own experiences in the rolling hills of North Granby, Connecticut.
          </p>
          <div className="pt-2">
            <Button href="#pick-your-own" variant="light" withArrow>
              Explore our experiences
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
