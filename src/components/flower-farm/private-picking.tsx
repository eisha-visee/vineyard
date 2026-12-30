import Image from "next/image";
import { Content } from "v0-cms/react";
import type { FlowerOffering } from "@/components/flower-farm/content";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PrivatePicking({ offering }: { offering: FlowerOffering }) {
  return (
    <section id="private-picking" className="bg-surface py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          {offering.data.image && (
            <figure className="bg-surface-mat border-outline-variant mx-auto w-full max-w-md border p-4 pb-6 lg:mx-0">
              <div className="relative aspect-[2/3] overflow-hidden bg-surface-container">
                <Image
                  src={offering.data.image}
                  alt={offering.data.imageAlt ?? "Flowers at Lost Acres Flower Farm"}
                  fill
                  sizes="(min-width: 1024px) 448px, 100vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="font-body text-label-sm text-on-surface-variant pt-4 uppercase">
                Private golden-hour gatherings · By inquiry
              </figcaption>
            </figure>
          )}
        </div>
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <Eyebrow className="text-secondary">{offering.data.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            The fields, <em className="italic">just for you.</em>
          </h2>
          <Content
            markdown={offering.body}
            className="flower-copy font-body text-body-lg text-on-surface-variant max-w-prose text-pretty [&_p+p]:mt-4"
          />
          <Button href="tel:+18603249481" withArrow>
            Inquire about private picking
          </Button>
        </div>
      </div>
    </section>
  );
}
