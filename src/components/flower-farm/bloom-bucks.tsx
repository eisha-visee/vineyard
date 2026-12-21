import { Content } from "v0-cms/react";
import type { FlowerOffering } from "@/components/flower-farm/content";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function BloomBucks({ offerings }: { offerings: FlowerOffering[] }) {
  return (
    <section id="bloom-bucks" className="bg-surface-sage border-y border-outline-variant py-16 md:py-24">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-5 text-center md:px-8">
        <div className="flex max-w-3xl flex-col items-center gap-5">
          <Eyebrow className="text-secondary">Give a little Blooms Therapy</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Give something beautiful <em className="italic">to look forward to.</em>
          </h2>
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            For the person who treasures experiences over things, Bloom Bucks are an invitation to make memories among the blooms. Gift a little uninterrupted me time, a mother-daughter afternoon, a date with someone special or a beautiful day with a friend.
          </p>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Redeemable during Pick-Your-Own Tulip or Dahlia Season.
          </p>
        </div>
        <div className="grid w-full grid-cols-1 gap-6 text-left md:grid-cols-2">
          {offerings.map((offering) => (
            <article key={offering.slug} className="bg-surface-mat border border-outline-variant flex flex-col gap-4 p-6 md:p-8">
              <div className="flex items-baseline justify-between gap-4 border-b border-outline-variant pb-4">
                <h3 className="font-display text-title-lg text-on-surface">{offering.title}</h3>
                {offering.data.price !== undefined && (
                  <span className="font-display text-headline-md text-primary tabular-nums">${offering.data.price}</span>
                )}
              </div>
              <Content
                markdown={offering.body}
                className="flower-copy font-body text-body-md text-on-surface-variant"
              />
            </article>
          ))}
        </div>
        <Button href="#plan-your-visit" variant="primary" withArrow>
          Ask about Bloom Bucks
        </Button>
      </div>
    </section>
  );
}
