import { Leaf, Utensils, Wheat, Store, Gift, ShoppingBasket } from "lucide-react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FramedImage } from "@/components/ui/framed-image";
import { MERCATO } from "@/components/vineyard-mercato/content";

const ICONS = { olive: Leaf, provisions: ShoppingBasket, cheese: Utensils, bread: Wheat, market: Store, gift: Gift } as const;

export function MercatoSection() {
  return (
    <section id="the-mercato" className="bg-surface-sage border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FramedImage src={MERCATO.image} alt={MERCATO.imageAlt} aspect="3/4" sizes="(min-width: 1024px) 40vw, 100vw" caption={<span className="font-body text-label-sm text-on-surface-variant font-bold uppercase">The Mercato Pantry · Provisions &amp; Goods</span>} />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-7">
          <Eyebrow className="text-secondary">{MERCATO.eyebrow}</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">{MERCATO.titleStart}<em className="italic">{MERCATO.titleEmphasis}</em></h2>
          <div className="flex max-w-prose flex-col gap-4">
            {MERCATO.paragraphs.map((paragraph) => <p key={paragraph} className="font-body text-body-lg text-on-surface-sage text-pretty">{paragraph}</p>)}
          </div>
          <div className="flex flex-col gap-4 pt-4">
            <span className="font-body text-label-sm text-on-surface font-bold uppercase">Explore the Mercato</span>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 border-outline-variant border-t pt-4 sm:grid-cols-2">
              {MERCATO.categories.map((category) => {
                const Icon = ICONS[category.icon];
                return <li key={category.label} className="flex items-start gap-2 border-outline-variant border-b pb-2 font-body text-body-md text-on-surface-sage"><Icon aria-hidden="true" className="text-secondary mt-1 size-4 shrink-0" /><span>{category.label}</span></li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
