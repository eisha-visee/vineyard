import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

const categories = [
  {
    id: "subscriptions",
    eyebrow: "Seasonal bloom subscriptions",
    title: <>The gift that <em className="italic">keeps blooming.</em></>,
    description:
      "Bring a little beauty into your everyday with seasonal blooms, thoughtfully harvested and arranged to celebrate the beauty of each season.",
    items: ["Winter Tulip CSA", "Spring Tulip CSA", "Fall Dahlia CSA"],
    action: "Shop subscriptions",
  },
  {
    id: "bloom-bucks",
    eyebrow: "Bloom Bucks",
    title: <>Give memories, <em className="italic">not things.</em></>,
    description:
      "Gift someone you love an afternoon among the blooms. Bloom Bucks make a beautiful reason to spend a little time together in the fields.",
    items: ["Bloom Bucks for one", "Bloom Bucks for two"],
    action: "Shop Bloom Bucks",
  },
  {
    id: "bunches",
    eyebrow: "Seasonal bunches",
    title: <>A little beauty <em className="italic">to bring home.</em></>,
    description:
      "Discover a seasonal collection of fresh, locally grown blooms. Each bunch celebrates what is growing and beautiful right now.",
    items: ["Seasonal tulip bunches", "Valentine’s Day bunches", "Additional seasonal offerings"],
    action: "Shop seasonal blooms",
  },
];

export function ShopOfferings() {
  return (
    <section id="offerings" className="bg-surface-container border-outline-variant border-y py-16 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:gap-16 md:px-8">
        <div className="flex max-w-2xl flex-col items-start gap-4">
          <Eyebrow className="text-secondary">Shop our offerings</Eyebrow>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            From our fields <em className="italic">to your home.</em>
          </h2>
        </div>
        <div className="border-outline-variant divide-outline-variant border-t divide-y">
          {categories.map((category) => (
            <article key={category.id} className="grid grid-cols-1 items-start gap-6 py-10 lg:grid-cols-12 lg:gap-8">
              <div className="flex flex-col gap-3 lg:col-span-5">
                <Eyebrow className="text-secondary">{category.eyebrow}</Eyebrow>
                <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                  {category.title}
                </h3>
              </div>
              <div className="flex flex-col gap-5 lg:col-span-4">
                <p className="font-body text-body-md text-on-surface-sage text-pretty">
                  {category.description}
                </p>
                <ul className="border-outline-variant flex flex-col gap-2 border-t pt-4">
                  {category.items.map((item) => (
                    <li key={item} className="font-body text-body-sm text-on-surface">{item}</li>
                  ))}
                </ul>
              </div>
              <div className="flex lg:col-span-3 lg:justify-end">
                <Button href={`#featured-products`} variant="outline" withArrow>
                  {category.action}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
