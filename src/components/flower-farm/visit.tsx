import { Button } from "@/components/ui/button";

export function FlowerFarmVisit() {
  return (
    <section id="plan-your-visit" className="bg-primary text-on-primary py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Meet us <em className="italic">among the blooms.</em>
            </h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              Flower farm experiences change with the seasons. Check current opening hours, availability and bloom updates before heading to Lost Acres.
            </p>
          </div>
          <Button href="/#plan-your-visit" variant="light">
            Plan your visit
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-6 border-t border-primary-container/30 pt-8 md:grid-cols-2 md:divide-x md:divide-primary-container/30">
          <div className="flex flex-col gap-2 md:pr-8">
            <span className="font-body text-label-sm text-primary-container uppercase">Flower Farm Hours</span>
            <p className="font-body text-body-lg text-on-primary">Seasonal Pick-Your-Own &amp; CSA openings</p>
            <p className="font-body text-body-sm text-primary-container">Spring tulip and late-summer dahlia hours are posted ahead of each season.</p>
          </div>
          <div className="flex flex-col gap-2 md:pl-8">
            <span className="font-body text-label-sm text-primary-container uppercase">Location</span>
            <a className="font-body text-body-lg text-on-primary underline decoration-primary-container/50 underline-offset-4 hover:decoration-on-primary" href="https://maps.google.com/?q=80+Lost+Acres+Road,+North+Granby,+CT+06060">
              80 Lost Acres Road, North Granby, CT 06060
            </a>
            <a className="font-body text-body-sm text-primary-container hover:text-on-primary" href="tel:+18603249481">860.324.9481 · Flower Farm check-in &amp; parking</a>
          </div>
        </div>
      </div>
    </section>
  );
}
