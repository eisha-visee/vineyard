import { Flower2, MapPin, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { VISIT_DETAILS } from "@/components/home/content";

const ICONS = {
  location: { Icon: MapPin, className: "text-primary" },
  wine: { Icon: Wine, className: "text-primary" },
  flower: { Icon: Flower2, className: "text-secondary" },
} as const;

export function PlanYourVisit() {
  return (
    <section
      id="plan-your-visit"
      className="bg-surface-sage border-outline-variant border-t py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-6 lg:col-span-5">
          <Eyebrow>Come Spend a Little Time With Us</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            We&apos;ll meet you at <em className="italic">Lost Acres.</em>
          </h2>
          <p className="font-body text-body-lg text-on-surface-sage max-w-prose text-pretty">
            Located in the beautiful hills of North Granby, Connecticut, Lost
            Acres Vineyard + Mercato is a destination for good wine, beautiful
            blooms, specialty foods and time well spent.
          </p>
          <div className="pt-2">
            <Button href="#visit-page">Plan Your Visit</Button>
          </div>
        </div>

        <dl className="bg-surface-mat border-outline-variant divide-outline-variant flex flex-col divide-y border p-6 md:p-8 lg:col-span-7">
          {VISIT_DETAILS.map((item, index) => {
            const { Icon, className } = ICONS[item.icon];
            return (
              <div
                key={item.label}
                className={`flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline ${
                  index === 0 ? "pb-6" : index === VISIT_DETAILS.length - 1 ? "pt-6" : "py-6"
                }`}
              >
                <dt className="flex items-center gap-2">
                  <Icon className={`size-5 ${className}`} aria-hidden="true" />
                  <span className="font-body text-label-sm text-on-surface font-bold uppercase">
                    {item.label}
                  </span>
                </dt>
                <dd className="flex flex-col gap-1 sm:text-right">
                  <span className="font-body text-body-lg text-on-surface">
                    {item.primary}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {item.secondary}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
