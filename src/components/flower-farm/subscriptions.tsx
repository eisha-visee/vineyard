import { Content } from "v0-cms/react";
import type { FlowerOffering } from "@/components/flower-farm/content";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function BloomSubscriptions({ offerings }: { offerings: FlowerOffering[] }) {
  return (
    <section id="bloom-subscriptions" className="bg-surface-container border-y border-outline-variant py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <Eyebrow className="text-secondary">Blooms to look forward to</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            A little joy, <em className="italic">week after week.</em>
          </h2>
          <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
            Our seasonal bloom subscriptions bring the beauty of the farm into your home through freshly harvested tulips. Treat yourself to a little recurring Blooms Therapy or give someone you love a gift that keeps giving.
          </p>
          <Button href="#plan-your-visit" variant="outline" withArrow>
            See seasonal details
          </Button>
        </div>
        <div className="border-y border-outline-variant divide-y divide-outline-variant lg:col-span-7">
          {offerings.map((offering) => (
            <article key={offering.slug} className="flex flex-col gap-2 py-7">
              <Eyebrow size="small" className="text-secondary">{offering.data.eyebrow}</Eyebrow>
              <h3 className="font-display text-headline-md text-on-surface">{offering.title}</h3>
              <Content
                markdown={offering.body}
                className="flower-copy font-body text-body-md text-on-surface max-w-prose [&_p+p]:mt-3"
              />
            </article>
          ))}
          <p className="font-body text-body-sm text-on-surface-variant py-5">
            2027 subscription lengths, pricing, anticipated start dates and North Granby pickup details are confirmed ahead of each release.
          </p>
        </div>
      </div>
    </section>
  );
}
