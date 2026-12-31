import Image from "next/image";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function Hero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-center overflow-hidden py-24">
      <Image
        src="/images/home/hero-family.jpg"
        alt="The Lost Acres family walking together on the vineyard lawn beside the red barn"
        fill
        priority
        quality={100}
        sizes="max(100vw, 150vh)"
        className="object-cover object-[center_45%] md:object-[center_55%]"
      />
      <div
        aria-hidden="true"
        className="from-on-surface/90 via-on-surface/60 to-on-surface/15 absolute inset-0 bg-gradient-to-r"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-2xl flex-col items-start gap-6">
          <Eyebrow size="small" className="text-primary-container inline-flex items-center gap-2">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            North Granby, Connecticut
          </Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            Lost Acres Vineyard <em className="italic">+ Mercato</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container text-pretty">
            Rooted in New England.
            <br />
            Inspired by the Mediterranean.
          </p>
          <div className="pt-2">
            <Button href="#welcome" variant="light">
              Explore Lost Acres
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
