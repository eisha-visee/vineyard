import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function VisitLocation() {
  return (
    <section id="location" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 md:px-8">
        <div className="flex flex-col items-start gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <Eyebrow>Location &amp; Directions</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Find your way to <em className="italic">Lost Acres.</em>
            </h2>
          </div>
          <div className="border-outline-variant flex w-full flex-col gap-6 border-t pt-6">
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-sm text-secondary font-bold uppercase">Lost Acres Vineyard + Mercato</span>
              <address className="font-display text-headline-md text-on-surface not-italic">
                80 Lost Acres Road,<br />North Granby, CT 06060
              </address>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-sm text-secondary font-bold uppercase">Getting Here</span>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Just off Route 20 in North Granby. Follow Lost Acres Road to the property entrance, then follow on-site signs for Vineyard + Mercato parking or seasonal Flower Farm check-in.
              </p>
            </div>
          </div>
          <Button
            href="https://maps.google.com/?q=80+Lost+Acres+Road,+North+Granby,+CT+06060"
            className="mt-1"
          >
            Get Directions
          </Button>
        </div>
        <figure className="bg-surface-mat border-outline-variant border p-3 lg:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden bg-surface-container">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_0019-1600-neGQUOx5AYxRAdBJroUjCuNjARE1QY.webp"
              alt="Blooms of Lost Acres flag overlooking the flower fields at sunset"
              fill
              unoptimized
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="font-body text-label-sm text-on-surface-variant flex flex-wrap items-center justify-between gap-3 px-1 pt-4 uppercase">
            <span>North Granby, Connecticut</span>
            <span className="font-body text-body-sm normal-case italic">41.995° N, 72.838° W</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
