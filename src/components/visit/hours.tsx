import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function VisitHours() {
  return (
    <section id="hours" className="bg-surface-container border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <Eyebrow>Hours of Operation</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            When to <em className="italic">visit.</em>
          </h2>
        </div>
        <div className="border-outline-variant grid grid-cols-1 items-start gap-10 border-t pt-8 lg:grid-cols-2 lg:gap-12 lg:divide-x lg:divide-outline-variant">
          <article className="flex flex-col items-start gap-6 lg:pr-12">
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-sm text-secondary font-bold uppercase">Sip &amp; Shop</span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Vineyard + Mercato</h3>
            </div>
            <dl className="border-outline-variant flex w-full flex-col gap-3 border-t pt-4">
              <div className="border-outline-variant/60 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
                <dt className="font-body text-body-lg text-on-surface">Friday &amp; Saturday</dt>
                <dd className="font-body text-body-lg text-on-surface-variant tabular-nums">12:00 PM – 6:00 PM</dd>
              </div>
              <div className="border-outline-variant/60 flex flex-wrap items-baseline justify-between gap-2 border-b pb-3">
                <dt className="font-body text-body-lg text-on-surface">Sunday</dt>
                <dd className="font-body text-body-lg text-on-surface-variant tabular-nums">12:00 PM – 5:00 PM</dd>
              </div>
              <dd className="font-body text-body-sm text-on-surface-variant pt-1 text-pretty">
                Seasonal hours and holiday openings may vary. Check back ahead of special events or winter weekends.
              </dd>
            </dl>
            <Button href="/vineyard-mercato" variant="outline">Explore Vineyard + Mercato</Button>
          </article>
          <article className="flex flex-col items-start gap-6 lg:pl-12">
            <div className="flex flex-col gap-2">
              <span className="font-body text-label-sm text-secondary font-bold uppercase">Pick-Your-Own &amp; CSA</span>
              <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">Flower Farm</h3>
            </div>
            <div className="font-body text-body-lg text-on-surface-variant flex flex-col gap-4 text-pretty">
              <p>Our flower farm operates seasonally, with Pick-Your-Own experiences during spring tulip and late-summer dahlia seasons.</p>
              <p className="font-body text-body-md">Opening dates and hours depend on weather and growing conditions.</p>
            </div>
            <div className="border-outline-variant flex w-full flex-col gap-2 border-t pt-4">
              <span className="font-body text-label-sm text-secondary font-bold uppercase">Current Hours &amp; Availability</span>
              <p className="font-body text-body-md text-on-surface text-pretty">Seasonal Pick-Your-Own opening dates and ticketed hours are announced ahead of each Spring Tulip and Late-Summer Dahlia bloom.</p>
            </div>
            <Button href="/flower-farm" variant="secondary">Explore the Flower Farm</Button>
          </article>
        </div>
      </div>
    </section>
  );
}
