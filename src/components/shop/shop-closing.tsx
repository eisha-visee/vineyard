import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export function ShopClosing() {
  return (
    <section className="bg-secondary text-on-secondary py-16 md:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <Eyebrow className="text-primary-container">Stay in the know</Eyebrow>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
          Good things are <em className="italic">always growing.</em>
        </h2>
        <p className="font-body text-body-lg text-primary-container text-pretty">
          From seasonal bloom releases to new discoveries from the Mercato, there is always a little something to look forward to at Lost Acres.
        </p>
        <Button href="/flower-farm" variant="light" withArrow>
          Discover what is in season
        </Button>
      </div>
    </section>
  );
}
