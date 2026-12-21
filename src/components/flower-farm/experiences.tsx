import Image from "next/image";
import { Content } from "v0-cms/react";
import { ArrowRight } from "lucide-react";
import type { FlowerOffering } from "@/components/flower-farm/content";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";

export function PickYourOwn({ offerings }: { offerings: FlowerOffering[] }) {
  return (
    <section id="pick-your-own" className="bg-surface py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-outline-variant pb-6 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-6">
            <Eyebrow className="text-secondary">From our fields to your home</Eyebrow>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Some of the sweetest memories are <em className="italic">handpicked.</em>
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-6">
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Bring someone you love or take a little time just for yourself. Wander through our fields, discover your favorite varieties and fill your basket with beautiful, locally grown blooms.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Our Pick-Your-Own experiences follow the growing season, offering something uniquely beautiful with each visit.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {offerings.map((offering, index) => (
            <article
              key={offering.slug}
              className="grid grid-cols-1 items-center gap-8 border-b border-outline-variant pb-12 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
            >
              <div className={`lg:col-span-6 ${index % 2 ? "lg:order-2" : ""}`}>
                {offering.data.image && (
                  <figure className="bg-surface-mat border border-outline-variant p-4">
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
                      <Image
                        src={offering.data.image}
                        alt={offering.data.imageAlt ?? "Seasonal flowers at Lost Acres Flower Farm"}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </div>
                  </figure>
                )}
              </div>
              <div className={`flex flex-col items-start gap-4 lg:col-span-6 ${index % 2 ? "lg:order-1" : ""}`}>
                <Eyebrow className={index % 2 ? "text-secondary" : "text-tertiary"}>
                  {offering.data.eyebrow}
                </Eyebrow>
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {offering.title}
                </h3>
                <Content
                  markdown={offering.body}
                  className="flower-copy font-body text-body-lg text-on-surface-variant max-w-prose text-pretty [&_p+p]:mt-4"
                />
                {offering.data.note && (
                  <p className="font-body text-body-sm text-on-surface-variant border-outline max-w-prose border-l-2 pl-4">
                    {offering.data.note}
                  </p>
                )}
                <Button href="#plan-your-visit" variant={index % 2 ? "secondary" : "primary"} withArrow>
                  Explore {offering.title}
                </Button>
              </div>
            </article>
          ))}
        </div>
        <div className="flex max-w-3xl items-start gap-4 border-t border-outline-variant pt-6">
          <span className="mt-1 text-secondary" aria-hidden="true"><ArrowRight className="size-4" /></span>
          <p className="font-body text-body-sm text-on-surface-variant text-pretty">
            <strong className="text-on-surface">A seasonal note:</strong> Our blooms grow on nature’s schedule. Opening dates, hours and availability depend on weather and growing conditions. Check our latest updates before planning your visit.
          </p>
        </div>
      </div>
    </section>
  );
}
