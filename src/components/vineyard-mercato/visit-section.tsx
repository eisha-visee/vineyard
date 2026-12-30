import { Button } from "@/components/ui/button";
import { VISIT } from "@/components/vineyard-mercato/content";

export function VisitSection() {
  return (
    <section id="plan-your-visit" className="bg-secondary text-on-secondary py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">{VISIT.titleStart}<em className="italic">{VISIT.titleEmphasis}</em></h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">{VISIT.description}</p>
          </div>
          <Button href={VISIT.cta.href} variant="light">{VISIT.cta.label}</Button>
        </div>
        <div className="border-primary-container/30 grid grid-cols-1 gap-8 border-t pt-8 md:grid-cols-3 md:divide-x md:divide-primary-container/30">
          <div className="flex flex-col gap-2 md:pr-8">
            <span className="font-body text-label-sm text-primary-container font-bold uppercase">{VISIT.hoursLabel}</span>
            {VISIT.hours.map((hour) => <p key={hour} className="font-body text-body-md text-on-primary tabular-nums">{hour}</p>)}
          </div>
          <div className="flex flex-col gap-2 md:px-8">
            <span className="font-body text-label-sm text-primary-container font-bold uppercase">{VISIT.locationLabel}</span>
            <p className="font-body text-body-md text-on-primary">{VISIT.address}</p>
            <p className="font-body text-body-sm text-primary-container">{VISIT.contact}</p>
          </div>
          <div className="flex flex-col gap-2 md:pl-8">
            <span className="font-body text-label-sm text-primary-container font-bold uppercase">{VISIT.reservationsLabel}</span>
            <p className="font-body text-body-md text-on-primary">{VISIT.reservations}</p>
            <p className="font-body text-body-sm text-primary-container">{VISIT.reservationsDetails}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
