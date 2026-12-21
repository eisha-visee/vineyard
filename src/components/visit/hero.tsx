import Image from "next/image";
import { Eyebrow } from "@/components/ui/eyebrow";

export function VisitHero() {
  return (
    <section className="bg-on-surface relative flex min-h-[72vh] items-center overflow-hidden py-24">
      <Image
        src="/images/vineyard-mercato/vineyard-hero.png"
        alt="The Lost Acres vineyard patio and tasting barn in the North Granby hills"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="from-on-surface/90 via-on-surface/65 to-on-surface/25 absolute inset-0 bg-gradient-to-r"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <Eyebrow className="text-primary-container">Plan Your Visit</Eyebrow>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-surface text-balance">
            A little escape, <em className="italic">closer than you think.</em>
          </h1>
          <p className="font-display text-headline-md text-primary-container text-pretty">
            Find us tucked into the rolling hills of North Granby, where the beauty of New England meets the warmth of the Mediterranean.
          </p>
        </div>
      </div>
    </section>
  );
}
