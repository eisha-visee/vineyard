import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function ShopHero() {
  return (
    <section className="bg-on-surface relative flex min-h-screen min-h-svh items-center overflow-hidden py-24">
      <Image
        src="/images/shop/hero-tulip-bouquets.webp"
        alt="Overhead view of freshly cut tulip bouquets wrapped in kraft paper"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-on-surface/90 via-on-surface/65 to-on-surface/25"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <Eyebrow className="text-primary-container">The Lost Acres Shop</Eyebrow>
          <h1 className="font-display text-display-xl-mobile text-surface text-balance md:text-display-xl">
            A little something to <em className="italic">savor, share &amp; look forward to.</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container max-w-2xl text-pretty">
            Discover seasonal blooms, memorable experiences and thoughtfully curated offerings that bring a little piece of Lost Acres home with you.
          </p>
          <Button href="#offerings" variant="light" withArrow>
            Explore the shop
          </Button>
        </div>
      </div>
    </section>
  );
}
