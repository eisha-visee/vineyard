import { Eyebrow } from "@/components/ui/eyebrow";

export function FlowerFarmWelcome() {
  return (
    <section className="bg-surface-sage border-outline-variant border-b py-16 md:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-5 text-center md:px-8">
        <Eyebrow className="text-secondary">A Little Blooms Therapy</Eyebrow>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
          Beauty in <em className="italic">every season.</em>
        </h2>
        <div className="flex max-w-prose flex-col gap-4">
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            There’s a certain kind of joy that comes from wandering through a field of blooms, filling a basket with your favorites and bringing a little piece of the season home with you.
          </p>
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            What began as a little flower farm has become a place to slow down, reconnect with nature and create beautiful memories.
          </p>
          <p className="font-body text-body-lg text-on-surface-sage text-pretty">
            From locally grown tulips in the middle of a Connecticut winter to fields filled with colorful dahlias in late summer, we invite you to experience the beauty of each season.
          </p>
        </div>
      </div>
    </section>
  );
}
